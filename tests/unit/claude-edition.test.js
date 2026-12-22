import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { describe, expect, test, vi } from "vitest";
import { readZip } from "../../scripts/build-claude.mjs";
import { createAssistant, openAccount } from "../../src/host/claude.js";
import {
  createCourseStorage,
  joinSave,
  splitSave,
  SYNC_STORAGE_KEY,
} from "../../src/host/course-sync.js";
import { createDefaultState } from "../../src/persistence/defaults.js";
import {
  loadProgress,
  PROGRESS_STORAGE_KEY,
  saveProgress,
} from "../../src/persistence/progress-store.js";
import { packZip } from "../../src/runtime/standard-library.js";

const FIRST = "mission:variables-input:profit";
const at = (minute) => `2026-12-22T10:${String(minute).padStart(2, "0")}:00Z`;

function browser() {
  const values = new Map();
  return {
    values,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

// Stands in for the account. Keys come back in another order on purpose.
function account() {
  const docs = new Map();
  const shuffled = (value) =>
    value && typeof value === "object" && !Array.isArray(value)
      ? Object.fromEntries(
          Object.entries(value)
            .reverse()
            .map(([key, item]) => [key, shuffled(item)]),
        )
      : value;
  const self = {
    docs,
    problem: null,
    writes: 0,
    open: () => new Map([...docs].map(([id, value]) => [id, shuffled(value)])),
    async readDoc(id) {
      if (self.problem) throw { code: self.problem };
      return { value: shuffled(docs.get(id)), confirmed: true };
    },
    async writeDoc(id, value) {
      if (self.problem) throw { code: self.problem };
      self.writes += 1;
      docs.set(id, JSON.parse(JSON.stringify(value)));
    },
  };
  return self;
}

const connect = (cloud, local = browser(), options = {}) =>
  createCourseStorage({
    local,
    owner: "u_1",
    remote: cloud.open(),
    readDoc: cloud.readDoc,
    writeDoc: cloud.writeDoc,
    delay: 1e6,
    ...options,
  });

const draft = (code, minute) => ({
  code,
  updatedAt: at(minute),
  baseSnapshot: null,
});
const pass = (code, minute) => ({
  passedAt: at(minute),
  attemptsAtPass: 1,
  hintsUsed: 0,
  xpAwarded: 10,
  passingCode: code,
  projectRevision: null,
});
function change(storage, edit) {
  const state = { ...createDefaultState(), ...loadProgress(storage) };
  state.onboardingComplete = true;
  edit(state);
  expect(saveProgress(storage, state).ok).toBe(true);
}

describe("progress in the learner's account", () => {
  test("a save survives being split up and put back together", () => {
    const local = browser();
    change(local, (state) => {
      state.completed[1] = pass("print(53456)", 1);
      state.notes[2] = { text: "Remember", updatedAt: at(2) };
      state.settings.theme = "light";
    });
    const text = local.getItem(PROGRESS_STORAGE_KEY);
    expect(splitSave(text).get(FIRST).completed.passingCode).toBe(
      "print(53456)",
    );
    expect(JSON.parse(joinSave(splitSave(text)))).toEqual(JSON.parse(text));
  });

  test("work done on one device opens on another", async () => {
    const cloud = account();
    const phone = connect(cloud);
    expect(phone.getItem(PROGRESS_STORAGE_KEY)).toBeNull();
    change(phone, (state) => (state.completed[1] = pass("print(53456)", 1)));
    expect(phone.describe()).toBe("Saving…");
    await phone.flush();
    expect(phone.describe()).toBe("Saved to your account");
    expect(loadProgress(connect(cloud)).completed[1].passingCode).toBe(
      "print(53456)",
    );
  });

  test("nothing is written when nothing changed", async () => {
    const cloud = account();
    const phone = connect(cloud);
    change(phone, (state) => (state.completed[1] = pass("print(53456)", 1)));
    await phone.flush();
    const { writes } = cloud;
    const again = connect(cloud);
    change(again, () => {});
    await again.flush();
    expect(cloud.writes).toBe(writes);
  });

  test("two open devices do not erase each other's work", async () => {
    const cloud = account();
    const phone = connect(cloud);
    const laptop = connect(cloud);
    change(phone, (state) => {
      state.completed[1] = pass("print(53456)", 1);
      state.drafts[2] = draft("old", 1);
    });
    change(laptop, (state) => {
      state.drafts[2] = draft("new", 5);
      state.notes[1] = { text: "From the laptop", updatedAt: at(5) };
    });
    await laptop.flush();
    await phone.flush();
    // A later change on the phone keeps what the laptop added.
    change(phone, (state) => (state.attempts[1] = 7));
    await phone.flush();
    const result = loadProgress(connect(cloud));
    expect(result.completed[1].passingCode).toBe("print(53456)");
    expect(result.drafts[2].code).toBe("new");
    expect(result.notes[1].text).toBe("From the laptop");
    expect(result.attempts[1]).toBe(7);
  });

  test("clearing work clears it in the account too", async () => {
    const cloud = account();
    const local = browser();
    const phone = connect(cloud, local);
    change(phone, (state) => (state.drafts[1] = draft("print(1)", 1)));
    await phone.flush();
    change(phone, (state) => (state.drafts = {}));
    // Closed before it was sent: the next visit finishes the job.
    const next = connect(cloud, local);
    expect(loadProgress(next).drafts).toEqual({});
    await next.flush();
    expect(loadProgress(connect(cloud)).drafts).toEqual({});
  });

  test("work done without the account is sent on the next visit", async () => {
    const cloud = account();
    const local = browser();
    const offline = connect(cloud, local, { remote: null });
    expect(offline.warning()).toMatch(/this device only/);
    change(offline, (state) => (state.drafts[1] = draft("offline", 3)));
    await offline.flush();
    expect(cloud.docs.size).toBe(0);
    const online = connect(cloud, local);
    await online.flush();
    expect(online.warning()).toBeNull();
    expect(loadProgress(connect(cloud)).drafts[1].code).toBe("offline");
  });

  test("a first upload that was cut short keeps its missions", () => {
    const cloud = account();
    cloud.docs.set(FIRST, {
      key: "variables-input/profit",
      completed: pass("print(53456)", 1),
    });
    expect(loadProgress(connect(cloud)).completed[1].passingCode).toBe(
      "print(53456)",
    );
  });

  test("another person's work in the same browser is left out", () => {
    const cloud = account();
    const local = browser();
    change(connect(cloud, local), (state) => {
      state.drafts[1] = draft("theirs", 1);
    });
    const other = connect(account(), local, { owner: "u_2" });
    expect(other.getItem(PROGRESS_STORAGE_KEY)).toBeNull();
  });

  test("a short failure is retried, a refusal is shown", async () => {
    vi.useFakeTimers();
    try {
      const cloud = account();
      const phone = connect(cloud, browser(), { timers: globalThis });
      cloud.problem = "unavailable";
      change(phone, (state) => (state.drafts[1] = draft("kept", 1)));
      await phone.flush();
      cloud.problem = null;
      await vi.advanceTimersByTimeAsync(3000);
      expect(phone.describe()).toBe("Saved to your account");
      expect(cloud.docs.get(FIRST).drafts.code).toBe("kept");
      cloud.problem = "quota_exceeded";
      change(phone, (state) => (state.drafts[1] = draft("too much", 2)));
      await phone.flush();
      expect(phone.warning()).toMatch(/Export a backup/);
    } finally {
      vi.useRealTimers();
    }
  });

  test("without any storage the learner is told", () => {
    const blocked = {
      getItem: () => null,
      setItem() {
        throw new Error("blocked");
      },
    };
    const storage = connect(account(), blocked, { remote: null });
    const state = createDefaultState();
    expect(saveProgress(storage, state).ok).toBe(false);
    expect(storage.getItem(SYNC_STORAGE_KEY)).toBeTruthy();
  });

  test("an unconfirmed empty answer is not taken as an empty account", async () => {
    const use = (metadata) => async (name) =>
      name === "user"
        ? { id: async () => "u_1" }
        : {
            collection: () => ({
              limit: () => ({ get: async () => ({ docs: [], metadata }) }),
            }),
          };
    expect(
      (await openAccount({ use: use({ fromCache: true }) })).remote,
    ).toBeNull();
    expect(
      (await openAccount({ use: use({ fromCache: false }) })).remote.size,
    ).toBe(0);
    expect((await openAccount(undefined)).remote).toBeNull();
  });
});

describe("the chat on claude.ai", () => {
  const messages = [
    { role: "system", content: "Rules" },
    { role: "user", content: "Help" },
  ];
  test("sends the rules as a first message and streams the answer", async () => {
    const sample = vi.fn(async (_, { onText }) => {
      onText({ text: "Try", delta: "Try" });
      return { text: "Try print()", truncated: false };
    });
    const onText = vi.fn();
    const answer = await createAssistant(Promise.resolve(sample)).ask({
      messages,
      onText,
    });
    expect(answer).toBe("Try print()");
    expect(onText).toHaveBeenCalledWith("Try");
    expect(sample.mock.calls[0][0].map(({ role }) => role)).toEqual([
      "user",
      "user",
    ]);
  });
  test("explains a refusal, and treats Stop as a stop", async () => {
    const failing = (code) =>
      createAssistant(Promise.resolve(() => Promise.reject({ code }))).ask({
        messages,
        onText() {},
      });
    await expect(failing("not_granted")).rejects.toThrow(/not allowed/);
    await expect(failing("cancelled")).rejects.toMatchObject({
      name: "AbortError",
    });
    await expect(
      createAssistant(Promise.resolve(null)).ask({ messages }),
    ).rejects.toThrow(/not available/);
  });
});

test("Python's library is the same after it is unpacked and packed again", async () => {
  const pyodide = dirname(
    createRequire(import.meta.url).resolve("pyodide/package.json"),
  );
  const files = readZip(readFileSync(join(pyodide, "python_stdlib.zip")));
  expect(files["json/__init__.py"]).toContain("def loads");
  const packed = Buffer.from(await packZip(files).arrayBuffer());
  expect(readZip(packed)).toEqual(files);
});
