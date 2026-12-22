// Talks to a model server running on the learner's own computer. Ollama,
// LM Studio and llama.cpp all offer the same two endpoints used here.
export const MODEL_APPS = Object.freeze([
  {
    id: "ollama",
    name: "Ollama",
    address: "http://127.0.0.1:11434",
    setup: "Install Ollama from ollama.com, then run this in a terminal:",
    command: "ollama pull qwen2.5-coder:3b",
    help: "Check that Ollama is open, then try again.",
  },
  {
    id: "lmstudio",
    name: "LM Studio",
    address: "http://127.0.0.1:1234",
    setup:
      "In LM Studio, download a small model, open Developer, start the server and turn on “Enable CORS”.",
    help: "Check that the LM Studio server is running and “Enable CORS” is on.",
  },
  {
    id: "llamacpp",
    name: "llama.cpp",
    address: "http://127.0.0.1:8080",
    setup: "Start llama-server with a model file:",
    command: "llama-server -m model.gguf --port 8080",
    help: "Check that llama-server is running, then try again.",
  },
  {
    id: "other",
    name: "Other",
    address: "http://127.0.0.1:8000",
    setup:
      "Any server with an OpenAI-style /v1 address on this computer works.",
    help: "Check the address, and that the server allows requests from this page.",
  },
]);

const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost"]);

export class AssistantError extends Error {}

// Lesson code only ever goes to this computer, so other hosts are refused.
export function normalizeAddress(value) {
  let url;
  try {
    const text = String(value ?? "").trim();
    url = new URL(/^[a-z]+:\/\//i.test(text) ? text : `http://${text}`);
  } catch {
    throw new AssistantError("This address is not valid.");
  }
  if (url.protocol !== "http:" || !LOCAL_HOSTS.has(url.hostname))
    throw new AssistantError(
      "Use an address on this computer, such as http://127.0.0.1:11434.",
    );
  return `${url.origin}${url.pathname.replace(/\/+$/, "").replace(/\/v1$/, "")}`;
}

async function request(fetchImpl, address, path, options) {
  let response;
  try {
    response = await fetchImpl(`${normalizeAddress(address)}/v1/${path}`, {
      credentials: "omit",
      ...options,
    });
  } catch (error) {
    if (error instanceof AssistantError || error?.name === "AbortError")
      throw error;
    throw new AssistantError(`Nothing answered at ${address}.`);
  }
  if (response.ok) return response;
  const body = await response.json().catch(() => null);
  const reason = body?.error?.message ?? body?.error;
  throw new AssistantError(
    typeof reason === "string" && reason
      ? `The model server said: ${reason}`
      : `The model server answered with error ${response.status}.`,
  );
}

export async function listModels({
  address,
  signal,
  fetch: fetchImpl = globalThis.fetch,
}) {
  const response = await request(fetchImpl, address, "models", { signal });
  const body = await response.json().catch(() => null);
  if (!Array.isArray(body?.data))
    throw new AssistantError("This server did not send a list of models.");
  return body.data
    .map((model) => model?.id)
    .filter((id) => typeof id === "string" && id && !/embed/i.test(id));
}

// Some small models write their reasoning first. Only the answer is shown.
export function withoutReasoning(text) {
  return text.replace(/<think>[\s\S]*?(<\/think>|$)/g, "").replace(/^\s+/, "");
}

export async function streamChat({
  address,
  model,
  messages,
  signal,
  onText = () => {},
  fetch: fetchImpl = globalThis.fetch,
}) {
  const response = await request(fetchImpl, address, "chat/completions", {
    method: "POST",
    signal,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, messages, stream: true, temperature: 0.2 }),
  });
  let raw = "";
  const add = (piece) => {
    if (typeof piece !== "string" || !piece) return;
    raw += piece;
    onText(withoutReasoning(raw));
  };
  if (!response.headers.get("content-type")?.includes("event-stream")) {
    const body = await response.json().catch(() => null);
    add(body?.choices?.[0]?.message?.content);
  } else {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    const readLine = (line) => {
      if (!line.startsWith("data:")) return;
      const data = line.slice(5).trim();
      if (!data || data === "[DONE]") return;
      let event;
      try {
        event = JSON.parse(data);
      } catch {
        return;
      }
      if (event.error)
        throw new AssistantError(
          `The model server said: ${event.error.message ?? event.error}`,
        );
      add(event.choices?.[0]?.delta?.content);
    };
    for (;;) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value, { stream: !done });
      const lines = buffer.split(/\r?\n/);
      buffer = done ? "" : lines.pop();
      lines.forEach(readLine);
      if (done) break;
    }
  }
  const answer = withoutReasoning(raw).trim();
  if (!answer)
    throw new AssistantError("The model sent an empty answer. Try again.");
  return answer;
}
