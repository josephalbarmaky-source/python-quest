/* @vitest-environment jsdom */
import { expect, test, vi } from "vitest";
import {
  listModels,
  normalizeAddress,
  streamChat,
  withoutReasoning,
} from "../../src/assistant/client.js";
import { buildMessages } from "../../src/assistant/prompt.js";
import {
  ASSISTANT_STORAGE_KEY,
  loadAssistantSettings,
} from "../../src/assistant/settings.js";
import { createChat } from "../../src/ui/chat-view.js";
import { getLevel } from "../../src/curriculum/index.js";

const ADDRESS = "http://127.0.0.1:11434";
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
// Sends the bytes in small pieces, so events are split in awkward places.
function events(pieces, size = 7) {
  const text = `${pieces
    .map(
      (content) =>
        `data: ${JSON.stringify({ choices: [{ delta: { content } }] })}\n\n`,
    )
    .join("")}data: [DONE]\n\n`;
  const bytes = new TextEncoder().encode(text);
  return new Response(
    new ReadableStream({
      start(controller) {
        for (let i = 0; i < bytes.length; i += size)
          controller.enqueue(bytes.slice(i, i + size));
        controller.close();
      },
    }),
    { headers: { "content-type": "text/event-stream" } },
  );
}
function memory(saved = {}) {
  const data = new Map(Object.entries(saved));
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };
}
const context = (changes = {}) => ({
  level: getLevel(1),
  stage: "task",
  code: "print(1)",
  run: null,
  ...changes,
});

test("only accepts a model server on this computer", () => {
  expect(normalizeAddress("127.0.0.1:1234/v1/")).toBe("http://127.0.0.1:1234");
  expect(normalizeAddress("http://localhost:8080")).toBe(
    "http://localhost:8080",
  );
  for (const address of [
    "https://example.com",
    "http://192.168.1.5:11434",
    "http://127.0.0.1.example.com",
    "http://127.0.0.1@example.com",
    "file:///etc/passwd",
    "",
  ])
    expect(() => normalizeAddress(address), address).toThrow();
});

test("lists chat models and explains a server that does not answer", async () => {
  const fetch = vi.fn(async () =>
    json({ data: [{ id: "qwen2.5-coder:3b" }, { id: "nomic-embed-text" }] }),
  );
  expect(await listModels({ address: ADDRESS, fetch })).toEqual([
    "qwen2.5-coder:3b",
  ]);
  expect(fetch.mock.calls[0][0]).toBe(`${ADDRESS}/v1/models`);
  const offline = async () => {
    throw new TypeError("Failed to fetch");
  };
  await expect(
    listModels({ address: ADDRESS, fetch: offline }),
  ).rejects.toThrow("Nothing answered");
  await expect(
    listModels({
      address: ADDRESS,
      fetch: async () => json({ error: { message: "model not found" } }, 404),
    }),
  ).rejects.toThrow("model not found");
});

test("streams an answer that arrives in pieces and hides the model's reasoning", async () => {
  const seen = [];
  const answer = await streamChat({
    address: ADDRESS,
    model: "small",
    messages: [],
    fetch: async () => events(["<think>hmm</think>", "Use “-” ", "here ✓"]),
    onText: (text) => seen.push(text),
  });
  expect(answer).toBe("Use “-” here ✓");
  expect(seen.join("")).not.toContain("hmm");
  expect(withoutReasoning("<think>still going")).toBe("");
  await expect(
    streamChat({
      address: ADDRESS,
      model: "small",
      messages: [],
      fetch: async () => events([]),
    }),
  ).rejects.toThrow("empty answer");
});

test("tells the model about the mission, the code and the last run", () => {
  const [system, ...rest] = buildMessages({
    context: context({
      run: {
        passed: false,
        message: "Not right yet.",
        expected: "53456",
        output: "143456",
      },
    }),
    history: Array.from({ length: 20 }, (_, i) => ({
      role: "user",
      text: `old ${i}`,
    })),
    question: "Why?",
  });
  for (const text of [getLevel(1).challenge.goal, "print(1)", "143456"])
    expect(system.content).toContain(text);
  expect(rest).toHaveLength(7);
  expect(rest.at(-1)).toEqual({ role: "user", content: "Why?" });
});

test("connects to a model, answers as plain text, and remembers the choice", async () => {
  const host = document.createElement("section");
  document.body.append(host);
  const storage = memory();
  const onChange = vi.fn();
  const fetch = vi.fn(async (url) =>
    url.endsWith("/models")
      ? json({ data: [{ id: "small" }] })
      : events(["Try `-`.\n```python\nprint(2 - 1)\n```\n<img src=x>"]),
  );
  const chat = createChat({
    host,
    storage,
    getContext: () => context(),
    onChange,
    fetch,
  });
  chat.setMission("one|task");
  expect(chat.isConnected()).toBe(false);
  const press = (label) =>
    [...host.querySelectorAll("button")]
      .find((node) => node.textContent === label)
      .click();
  press("Find models");
  await vi.waitFor(() =>
    expect(
      [...host.querySelectorAll("option")].map((node) => node.textContent),
    ).toContain("small"),
  );
  press("Connect");
  expect(chat.isConnected()).toBe(true);
  expect(onChange).toHaveBeenCalled();
  expect(loadAssistantSettings(storage).model).toBe("small");
  expect([...storage.data.keys()]).toEqual([ASSISTANT_STORAGE_KEY]);

  await chat.ask("Help");
  expect(host.querySelector(".chat-text pre").textContent).toContain(
    "print(2 - 1)",
  );
  expect(host.querySelector("img")).toBeNull();
  expect(host.textContent).toContain("<img src=x>");
  chat.setMission("two|task");
  expect(host.textContent).not.toContain("print(2 - 1)");
  chat.destroy();
});

test("shows what to do when the model stops answering", async () => {
  const host = document.createElement("section");
  const chat = createChat({
    host,
    storage: memory({
      [ASSISTANT_STORAGE_KEY]: JSON.stringify({
        app: "ollama",
        address: ADDRESS,
        model: "small",
      }),
    }),
    getContext: () => context(),
    fetch: async () => {
      throw new TypeError("Failed to fetch");
    },
  });
  await chat.ask("Help");
  expect(host.querySelector(".is-failed").textContent).toContain(
    "Nothing answered",
  );
});

test("ignores broken or unsafe saved settings", () => {
  for (const saved of ["not json", "null", '{"address":"https://evil.test"}']) {
    const settings = loadAssistantSettings(
      memory({ [ASSISTANT_STORAGE_KEY]: saved }),
    );
    expect(settings.address).toMatch(/^http:\/\/127\.0\.0\.1/);
  }
});
