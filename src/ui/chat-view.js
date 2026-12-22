import {
  AssistantError,
  MODEL_APPS,
  listModels,
  normalizeAddress,
  streamChat,
} from "../assistant/client.js";
import { buildMessages } from "../assistant/prompt.js";
import {
  loadAssistantSettings,
  saveAssistantSettings,
} from "../assistant/settings.js";
import { el, button, icon, iconButton, richText } from "./dom.js";

const QUICK_QUESTIONS = {
  learn: ["Explain this example line by line", "When would I use this?"],
  exercise: [
    "Explain this task in simpler words",
    "Give me a small hint",
    "Why did my code not pass?",
  ],
};

// Replies are plain text with optional code fences; nothing is parsed as HTML.
export function renderReply(d, text) {
  const node = el(d, "div", "", "chat-text");
  text.split(/```[^\n`]*\n?([\s\S]*?)(?:```|$)/).forEach((part, index) => {
    if (index % 2) {
      const code = el(d, "pre", part.replace(/\n$/, ""));
      code.tabIndex = 0;
      node.append(code);
      return;
    }
    for (const paragraph of part.split(/\n{2,}/))
      if (paragraph.trim())
        node.append(
          richText(d, "p", paragraph.trim().replace(/\*\*(.+?)\*\*/g, "$1")),
        );
  });
  return node;
}

export function createChat({
  host,
  storage,
  getContext,
  // A model that is already connected, so there is nothing to set up.
  assistant = null,
  onChange = () => {},
  onClose = () => {},
  fetch: fetchImpl = (...args) => globalThis.fetch(...args),
}) {
  const d = host.ownerDocument;
  let settings = loadAssistantSettings(storage);
  const isReady = () => Boolean(assistant || settings.model);
  let configuring = !isReady();
  let missionKey = null;
  let messages = [];
  let reply = null;
  let setup = { status: "idle", models: [], error: "" };

  const title = el(d, "h2", "Chat", "panel-title");
  const modelButton = button(d, "", () => {
    configuring = !configuring || !settings.model;
    render();
  });
  modelButton.className = "chat-model";
  const clearButton = iconButton(d, "reset", "Start a new chat", () => {
    stop();
    messages = [];
    render();
    input.focus();
  });
  const closeButton = iconButton(d, "close", "Hide the chat", onClose);
  closeButton.classList.add("chat-close");
  const header = el(d, "header", "", "chat-header");
  header.append(title, modelButton, clearButton, closeButton);

  const body = el(d, "div", "", "chat-body");
  body.tabIndex = 0;
  const input = el(d, "textarea");
  input.rows = 2;
  input.placeholder = "Ask about this mission";
  input.setAttribute("aria-label", "Your question");
  input.maxLength = 4000;
  input.onkeydown = (event) => {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    composer.requestSubmit();
  };
  const sendButton = iconButton(d, "send", "Send", null, "chat-send");
  sendButton.type = "submit";
  const stopButton = iconButton(
    d,
    "stop",
    "Stop the answer",
    stop,
    "chat-send",
  );
  const composer = el(d, "form", "", "chat-composer");
  composer.append(input, sendButton, stopButton);
  composer.onsubmit = (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || reply) return;
    input.value = "";
    void ask(question);
  };
  host.replaceChildren(header, body, composer);

  function save(changes) {
    settings = { ...settings, ...changes };
    saveAssistantSettings(storage, settings);
  }

  function stop() {
    reply?.abort.abort();
  }

  async function findModels() {
    setup = { status: "loading", models: [], error: "" };
    render();
    try {
      const address = normalizeAddress(settings.address);
      save({ address });
      const models = await listModels({ address, fetch: fetchImpl });
      setup = {
        status: "found",
        models,
        error: models.length
          ? ""
          : "The app is running, but it has no models yet. Download one first.",
      };
    } catch (error) {
      const app = MODEL_APPS.find(({ id }) => id === settings.app);
      setup = {
        status: "idle",
        models: [],
        error: `${error.message} ${app.help}`,
      };
    }
    render();
  }

  async function ask(question) {
    if (!isReady()) {
      configuring = true;
      render();
      return;
    }
    if (reply) return;
    configuring = false;
    const history = messages.filter(({ failed }) => !failed);
    const current = { role: "assistant", text: "" };
    const turn = { abort: new AbortController(), node: null };
    messages = [...messages, { role: "user", text: question }, current];
    reply = turn;
    render();
    try {
      const answer = assistant
        ? assistant.ask
        : (request) =>
            streamChat({
              address: settings.address,
              model: settings.model,
              fetch: fetchImpl,
              ...request,
            });
      current.text = await answer({
        messages: buildMessages({ context: getContext(), history, question }),
        signal: turn.abort.signal,
        onText: (text) => {
          current.text = text;
          if (reply !== turn || !turn.node) return;
          const next = renderReply(d, text);
          turn.node.replaceWith(next);
          turn.node = next;
          body.scrollTop = body.scrollHeight;
        },
      });
    } catch (error) {
      if (error?.name === "AbortError") current.text ||= "Stopped.";
      else {
        current.failed = true;
        current.text =
          error instanceof AssistantError
            ? error.message
            : "The answer was cut off. Try again.";
      }
    }
    if (reply === turn) {
      reply = null;
      render();
    }
  }

  function renderSetup() {
    const app = MODEL_APPS.find(({ id }) => id === settings.app);
    const form = el(d, "form", "", "chat-setup");
    form.append(
      el(d, "h3", "Connect a model"),
      el(
        d,
        "p",
        "Use a small AI model that runs on your own computer. Your code stays on this device.",
      ),
    );
    const appLabel = el(d, "label", "App");
    const appSelect = el(d, "select");
    for (const option of MODEL_APPS) {
      const node = el(d, "option", option.name);
      node.value = option.id;
      appSelect.append(node);
    }
    appSelect.value = app.id;
    appSelect.onchange = () => {
      const next = MODEL_APPS.find(({ id }) => id === appSelect.value);
      save({ app: next.id, address: next.address });
      setup = { status: "idle", models: [], error: "" };
      render();
      body.querySelector("select")?.focus();
    };
    appLabel.append(appSelect);
    const guide = el(d, "div", "", "chat-guide");
    guide.append(el(d, "p", app.setup));
    if (app.command) guide.append(el(d, "code", app.command));
    const addressLabel = el(d, "label", "Address");
    const address = el(d, "input");
    address.value = settings.address;
    address.spellcheck = false;
    address.oninput = () => save({ address: address.value });
    addressLabel.append(address);
    form.append(appLabel, guide, addressLabel);
    if (setup.error) {
      const problem = el(d, "p", setup.error, "chat-problem");
      problem.setAttribute("role", "alert");
      form.append(problem);
    }
    const actions = el(d, "div", "", "chat-setup-actions");
    if (setup.models.length) {
      const modelLabel = el(d, "label", "Model");
      const modelSelect = el(d, "select");
      modelSelect.name = "model";
      for (const id of setup.models) modelSelect.append(el(d, "option", id));
      if (setup.models.includes(settings.model))
        modelSelect.value = settings.model;
      modelLabel.append(modelSelect);
      form.append(modelLabel);
      const connect = button(d, "Connect", null, "primary-button");
      connect.type = "submit";
      actions.append(connect);
      form.onsubmit = (event) => {
        event.preventDefault();
        save({ model: modelSelect.value });
        configuring = false;
        render();
        onChange();
        input.focus();
      };
    } else {
      form.onsubmit = (event) => {
        event.preventDefault();
        if (setup.status !== "loading") void findModels();
      };
    }
    const find = button(
      d,
      setup.status === "loading" ? "Looking…" : "Find models",
      null,
      setup.models.length ? "secondary-button" : "primary-button",
    );
    if (setup.models.length) find.onclick = findModels;
    else find.type = "submit";
    find.disabled = setup.status === "loading";
    actions.append(find);
    if (settings.model)
      actions.append(
        button(d, "Cancel", () => {
          configuring = false;
          render();
        }),
      );
    form.append(actions);
    return form;
  }

  function renderMessages() {
    const log = el(d, "div", "", "chat-log");
    log.setAttribute("role", "log");
    if (!messages.length) {
      const empty = el(d, "div", "", "chat-empty");
      empty.append(
        el(
          d,
          "p",
          `${assistant?.name ?? "The chat"} can see this mission, your code and your last run. It can be wrong, so use Run to check.`,
        ),
      );
      log.append(empty);
    }
    for (const message of messages) {
      const node = el(
        d,
        "div",
        "",
        `chat-message is-${message.role}${message.failed ? " is-failed" : ""}`,
      );
      node.append(
        el(
          d,
          "p",
          message.role === "user" ? "You" : (assistant?.name ?? "Model"),
          "chat-author",
        ),
      );
      const text = message.text
        ? renderReply(d, message.text)
        : el(d, "p", "Thinking…", "chat-text chat-waiting");
      node.append(text);
      if (reply && message === messages.at(-1)) reply.node = text;
      log.append(node);
    }
    const quick = el(d, "div", "", "chat-quick");
    if (!reply) {
      const stage = getContext()?.stage;
      for (const question of QUICK_QUESTIONS[
        stage === "learn" ? "learn" : "exercise"
      ])
        quick.append(button(d, question, () => void ask(question)));
      log.append(quick);
    }
    return log;
  }

  function render() {
    modelButton.replaceChildren(
      el(
        d,
        "span",
        configuring || !settings.model ? "Not connected" : settings.model,
      ),
      icon(d, "settings"),
    );
    modelButton.hidden = Boolean(assistant) || !settings.model;
    modelButton.setAttribute("aria-label", "Change the model");
    modelButton.title = settings.model
      ? `${settings.model}. Select to change it.`
      : "";
    clearButton.hidden = configuring || !messages.length;
    composer.hidden = configuring;
    sendButton.hidden = Boolean(reply);
    stopButton.hidden = !reply;
    body.replaceChildren(configuring ? renderSetup() : renderMessages());
    if (!configuring) body.scrollTop = body.scrollHeight;
  }

  return {
    ask,
    isConnected: isReady,
    isOpen: (defaultOpen) => settings.open ?? defaultOpen,
    setOpen(open) {
      save({ open });
      onChange();
    },
    // Each mission starts with a clean conversation.
    setMission(key) {
      if (key === missionKey) return;
      const sameMission = key.split("|")[0] === missionKey?.split("|")[0];
      missionKey = key;
      if (!sameMission) {
        stop();
        reply = null;
        messages = [];
      }
      if (!reply) render();
    },
    destroy: stop,
  };
}
