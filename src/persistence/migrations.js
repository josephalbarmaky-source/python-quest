import { SCHEMA_VERSION } from "./defaults.js";

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function migrateProgress(raw) {
  if (!isRecord(raw)) {
    return null;
  }

  if (raw.schemaVersion === undefined || raw.schemaVersion === SCHEMA_VERSION) {
    return { ...raw, schemaVersion: SCHEMA_VERSION };
  }

  return null;
}
