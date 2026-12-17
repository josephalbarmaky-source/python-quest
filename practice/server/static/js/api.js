// Thin JSON client for the local Python Quest server.

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request(method, path, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  let response;
  try {
    response = await fetch(path, options);
  } catch (error) {
    throw new ApiError("The local server is not reachable. Is `python3 run.py` still running?", 0);
  }
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  if (!response.ok) {
    throw new ApiError(
      (payload && payload.error) || `Request failed (${response.status})`,
      response.status,
    );
  }
  return payload;
}

export const api = {
  world: () => request("GET", "/api/world"),
  quest: (id) => request("GET", `/api/quests/${encodeURIComponent(id)}`),
  grade: (payload) => request("POST", "/api/grade", payload),
  saves: () => request("GET", "/api/saves"),
  save: (slot) => request("GET", `/api/saves/${slot}`),
  createSave: (slot, name, overwrite = false) =>
    request("POST", `/api/saves/${slot}`, { name, overwrite }),
  resetSave: (slot) => request("DELETE", `/api/saves/${slot}`),
};
