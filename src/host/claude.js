import { AssistantError } from "../assistant/client.js";
import { createCourseStorage } from "./course-sync.js";

// Everything the course needs from claude.ai: a place to keep progress, a
// model for the chat, and a way to save a backup file.
const WAIT_MS = 10_000;

const CHAT_PROBLEMS = {
  not_granted:
    "Claude is not allowed to answer here. Reload the page to be asked again.",
  rate_limited:
    "You have reached a usage limit for now. Try again a little later.",
  session_expired: "Sign in to Claude again, then try once more.",
  prompt_too_large: "This was too long to send. Start a new chat.",
  refused: "Claude could not answer that. Try asking in another way.",
};

function within(promise, wait = WAIT_MS) {
  let timer;
  return Promise.race([
    Promise.resolve(promise).catch(() => null),
    new Promise((resolve) => {
      timer = setTimeout(() => resolve(null), wait);
    }),
  ]).finally(() => clearTimeout(timer));
}

export async function openAccount(claude) {
  const [db, user] = await Promise.all([
    within(claude?.use("db")),
    within(claude?.use("user")),
  ]);
  const owner = await within(user?.id());
  if (!db || !owner) return { owner, remote: null };
  const docs = db.collection(`data/users/${owner}`);
  const found = await within(docs.limit(1000).get());
  // An unconfirmed empty answer does not mean that nothing is saved.
  const remote =
    !found || (found.metadata.fromCache && !found.docs.length)
      ? null
      : new Map(found.docs.map((doc) => [doc.id, doc.data().value]));
  return {
    owner,
    remote,
    async readDoc(id) {
      const doc = await docs.doc(id).get();
      return {
        value: doc.exists ? doc.data().value : undefined,
        confirmed: !doc.metadata.fromCache,
      };
    },
    writeDoc: (id, value) => docs.doc(id).set({ value }),
  };
}

export function createAssistant(ready) {
  return {
    name: "Claude",
    async ask({ messages, signal, onText }) {
      const sample = await ready;
      if (!sample)
        throw new AssistantError("The chat is not available here right now.");
      try {
        const { text } = await sample(
          messages.map(({ role, content }) => ({
            role: role === "system" ? "user" : role,
            content,
          })),
          { signal, cache: false, onText: ({ text }) => onText(text) },
        );
        return text;
      } catch (error) {
        if (error?.code === "cancelled")
          throw new DOMException("Stopped", "AbortError");
        throw new AssistantError(
          CHAT_PROBLEMS[error?.code] ?? "Claude did not answer. Try again.",
        );
      }
    },
  };
}

// Resolves true when the file was handed over, false when it was declined.
export function createFileSaver(ready) {
  return async (filename, data) => {
    const downloads = await ready;
    if (!downloads) throw new Error("This app cannot save files.");
    try {
      await downloads.save({ filename, data });
      return true;
    } catch (error) {
      if (error?.code === "declined") return false;
      throw error;
    }
  };
}

export async function connectClaude(window) {
  const { claude, document } = window;
  const sample = Promise.resolve(claude?.use("sample")).catch(() => null);
  const downloads = Promise.resolve(claude?.use("downloads")).catch(() => null);
  let local = null;
  try {
    local = window.localStorage;
  } catch {
    // Progress still goes to the account.
  }
  const storage = createCourseStorage({
    local,
    ...(await openAccount(claude)),
  });
  // claude.ai marks the page with its own theme. The course has a setting.
  const page = document.documentElement;
  new window.MutationObserver(() => {
    const theme = document.querySelector("#app").dataset.theme;
    if (theme && page.dataset.theme !== theme) page.dataset.theme = theme;
  }).observe(page, { attributeFilter: ["data-theme"] });
  // Phones close pages without warning, so save when this one is hidden.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void storage.flush();
  });
  return {
    storage,
    assistant: createAssistant(sample),
    saveFile: createFileSaver(downloads),
  };
}
