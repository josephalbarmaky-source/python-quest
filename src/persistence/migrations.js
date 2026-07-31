import { SCHEMA_VERSION } from "./defaults.js";

const LEGACY_SCHEMA_VERSIONS = new Set([1, 2]);

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function migrateProgress(raw) {
  if (!isRecord(raw)) {
    return null;
  }

  if (
    raw.schemaVersion === undefined ||
    LEGACY_SCHEMA_VERSIONS.has(raw.schemaVersion) ||
    raw.schemaVersion === SCHEMA_VERSION
  ) {
    return { ...raw, schemaVersion: SCHEMA_VERSION };
  }

  return null;
}
