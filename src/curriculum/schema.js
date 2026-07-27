const MINUTES_BY_KIND = {
  lesson: 6,
  checkpoint: 15,
  project: 12,
  final: 30,
};

const DEFAULT_EXPLANATION =
  "The example uses the new idea with different data from your mission.";

const ALLOWED_KINDS = new Set(Object.keys(MINUTES_BY_KIND));

const LEVEL_KEYS = [
  "id",
  "slug",
  "unitId",
  "kind",
  "title",
  "objective",
  "permittedThroughLevel",
  "introducedConcepts",
  "lesson",
  "challenge",
  "reward",
  "estimatedMinutes",
];

const LESSON_KEYS = ["what", "why", "example"];
const EXAMPLE_KEYS = ["code", "stdout", "explanation"];
const CHALLENGE_KEYS = [
  "brief",
  "constraints",
  "starter",
  "visibleCaseId",
  "validationId",
  "hints",
  "feedback",
  "success",
];
const STARTER_KEYS = ["kind", "code", "fromLevelId", "append"];
const FEEDBACK_KEYS = ["mistakeCode"];
const REWARD_KEYS = ["xp", "badgeId"];

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function hasOnlyKeys(value, allowedKeys) {
  return Object.keys(value).every((key) => allowedKeys.includes(key));
}

function ensureString(value, label, maxLength = 0) {
  assert(typeof value === "string" && value.trim().length > 0, `${label} must be a non-empty string`);
  if (maxLength > 0) {
    assert(value.length <= maxLength, `${label} exceeds max length`);
  }
}

function freezeDeep(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.entries(value).forEach(([key, nested]) => {
      if (nested && typeof nested === "object") {
        freezeDeep(nested);
      }
      value[key] = nested;
    });
    Object.freeze(value);
  }
  return value;
}

export function normalizeLevel(rawLevel) {
  assert(rawLevel && typeof rawLevel === "object", "level must be object");
  assert(hasOnlyKeys(rawLevel, LEVEL_KEYS), `unknown level keys: ${Object.keys(rawLevel)}`);

  assert(Number.isInteger(rawLevel.id), "id must be integer");
  assert(rawLevel.id >= 1 && rawLevel.id <= 50, "id must be between 1 and 50");
  assert(typeof rawLevel.slug === "string" && rawLevel.slug.length > 0, "slug must be non-empty");
  assert(Number.isInteger(rawLevel.unitId) && rawLevel.unitId >= 1, "unitId must be integer");
  assert(ALLOWED_KINDS.has(rawLevel.kind), `invalid kind ${rawLevel.kind}`);
  ensureString(rawLevel.title, "title", 140);
  ensureString(rawLevel.objective, "objective", 300);

  const lesson = rawLevel.lesson;
  assert(lesson && typeof lesson === "object", "lesson must be object");
  assert(hasOnlyKeys(lesson, LESSON_KEYS), "unknown lesson keys");
  ensureString(lesson.what, "what", 120);
  ensureString(lesson.why, "why", 120);

  const lessonExample = lesson.example;
  assert(lessonExample && typeof lessonExample === "object", "lesson.example required");
  assert(hasOnlyKeys(lessonExample, EXAMPLE_KEYS), "unknown lesson.example keys");
  ensureString(lessonExample.code, "lesson.example.code", 1400);
  assert(typeof lessonExample.stdout === "string", "lesson.example.stdout must be string");

  const challenge = rawLevel.challenge;
  assert(challenge && typeof challenge === "object", "challenge must be object");
  assert(hasOnlyKeys(challenge, CHALLENGE_KEYS), "unknown challenge keys");
  ensureString(challenge.brief, "challenge.brief", 240);
  assert(Array.isArray(challenge.constraints), "challenge.constraints must be array");
  assert(Array.isArray(challenge.hints) && challenge.hints.length === 3, "challenge requires exactly three hints");

  const starter = challenge.starter;
  assert(starter && typeof starter === "object", "challenge.starter required");
  assert(hasOnlyKeys(starter, STARTER_KEYS), "unknown challenge.starter keys");
  assert(starter.kind === "inline" || starter.kind === "carry-forward", "invalid challenge.starter.kind");
  ensureString(starter.code, "challenge.starter.code");

  if (starter.kind === "carry-forward") {
    assert(
      Number.isInteger(starter.fromLevelId),
      "carry-forward starter requires fromLevelId integer",
    );
  } else {
    assert(starter.fromLevelId === null || starter.fromLevelId === undefined, "inline starter must not include fromLevelId");
  }

  assert(challenge.visibleCaseId && typeof challenge.visibleCaseId === "string", "visibleCaseId required");
  assert(challenge.validationId && typeof challenge.validationId === "string", "validationId required");
  assert(challenge.feedback && typeof challenge.feedback === "object", "feedback required");
  assert(hasOnlyKeys(challenge.feedback, FEEDBACK_KEYS), "unknown challenge.feedback keys");
  ensureString(challenge.feedback.mistakeCode, "challenge.feedback.mistakeCode", 240);
  ensureString(challenge.success, "challenge.success", 180);

  const reward = rawLevel.reward;
  assert(reward && typeof reward === "object", "reward required");
  assert(hasOnlyKeys(reward, REWARD_KEYS), "unknown reward keys");
  assert(Number.isInteger(reward.xp) && reward.xp >= 0, "reward.xp must be integer >= 0");
  if (rawLevel.kind === "checkpoint" && rawLevel.id === 50) {
    assert(reward.badgeId === "Python Trailblazer", "final checkpoint badge must be Python Trailblazer");
  }

  const normalized = {
    id: rawLevel.id,
    slug: rawLevel.slug,
    unitId: rawLevel.unitId,
    kind: rawLevel.kind,
    title: rawLevel.title,
    objective: rawLevel.objective,
    permittedThroughLevel:
      rawLevel.permittedThroughLevel === undefined
        ? rawLevel.id
        : rawLevel.permittedThroughLevel,
    introducedConcepts: Object.freeze([...((rawLevel.introducedConcepts ?? []).map(String))]),
    lesson: {
      what: lesson.what,
      why: lesson.why,
      example: {
        code: lessonExample.code,
        stdout: lessonExample.stdout,
        explanation: lessonExample.explanation || DEFAULT_EXPLANATION,
      },
    },
    challenge: {
      brief: challenge.brief,
      constraints: Object.freeze([...challenge.constraints]),
      starter: {
        kind: starter.kind,
        code: starter.code,
        fromLevelId: starter.fromLevelId ?? null,
        append: starter.append || "",
      },
      visibleCaseId: challenge.visibleCaseId,
      validationId: challenge.validationId,
      hints: Object.freeze([...challenge.hints]),
      feedback: {
        mistakeCode: challenge.feedback.mistakeCode,
      },
      success: challenge.success,
    },
    reward: {
      xp: reward.xp,
      badgeId: reward.badgeId ?? null,
    },
    estimatedMinutes: rawLevel.estimatedMinutes ?? MINUTES_BY_KIND[rawLevel.kind],
  };

  const defaultMinutes = MINUTES_BY_KIND[rawLevel.kind];
  assert(
    normalized.estimatedMinutes === defaultMinutes,
    "estimatedMinutes must use kind default value",
  );

  assert(
    normalized.permittedThroughLevel >= normalized.id &&
      normalized.permittedThroughLevel <= 50,
    "permittedThroughLevel must be >= id and <= 50",
  );

  return freezeDeep(normalized);
}

export function validateLevel(level) {
  if (!level || typeof level !== "object") {
    return { ok: false, errors: ["level must be object"] };
  }
  try {
    normalizeLevel(level);
    return { ok: true, errors: [] };
  } catch (error) {
    return { ok: false, errors: [error.message] };
  }
}

function normalizeValidationMap(validations) {
  if (!validations) {
    return new Map();
  }

  if (Array.isArray(validations)) {
    return new Map(
      validations.filter((entry) => entry && typeof entry === "object").map((entry) => [entry.id, entry]),
    );
  }

  return new Map(Object.entries(validations));
}

export function validateCurriculum(levels, validations, options = {}) {
  const errors = [];

  if (!Array.isArray(levels)) {
    return { ok: false, errors: ["levels must be an array"] };
  }

  const requireContiguous = Boolean(options.requireContiguous);
  const levelIds = [];
  const seenId = new Set();
  const seenSlug = new Set();
  const seenValidation = new Set();
  const validationMap = normalizeValidationMap(validations);

  for (const level of levels) {
    const result = validateLevel(level);
    if (!result.ok) {
      errors.push(...result.errors.map((error) => `level-${level?.id}: ${error}`));
      continue;
    }

    const normalized = normalizeLevel(level);

    if (seenId.has(normalized.id)) {
      errors.push(`duplicate level id ${normalized.id}`);
    }

    if (seenSlug.has(normalized.slug)) {
      errors.push(`duplicate level slug ${normalized.slug}`);
    }

    seenId.add(normalized.id);
    seenSlug.add(normalized.slug);

    levelIds.push(normalized.id);

    if (normalized.id % 5 === 0 && normalized.kind !== "checkpoint" && normalized.kind !== "final") {
      errors.push(`level ${normalized.id} must be checkpoint or final`);
    }

    if (normalized.kind === "checkpoint" && normalized.id % 5 !== 0) {
      errors.push(`checkpoint level ${normalized.id} id must be multiple of 5`);
    }

    const validation = validationMap.get(normalized.challenge.validationId);
    if (validationMap.size > 0 && !validation) {
      errors.push(`level ${normalized.id} references unknown validation ${normalized.challenge.validationId}`);
    }

    if (validation) {
      const caseIds =
        Array.isArray(validation.cases) && validation.cases.length > 0
          ? validation.cases.map((item) => item.id)
          : [];
      if (!caseIds.includes(normalized.challenge.visibleCaseId)) {
        errors.push(`level ${normalized.id} visible case ${normalized.challenge.visibleCaseId} missing from validation ${normalized.challenge.validationId}`);
      }
      seenValidation.add(normalized.challenge.validationId);
    }

    seenValidation.add(`level-${normalized.id}: ${normalized.challenge.validationId}`);
  }

  levelIds.sort((a, b) => a - b);

  if (requireContiguous) {
    if (levelIds[0] !== 1) {
      errors.push("levels must start at 1");
    }
    if (levelIds.length !== 50) {
      errors.push("levels must be exactly 50");
    }
    for (let i = 1; i < levelIds.length; i += 1) {
      if (levelIds[i] !== levelIds[i - 1] + 1) {
        errors.push("levels must be contiguous");
        break;
      }
    }
  }

  for (const id of [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50]) {
    if (!levelIds.includes(id)) {
      errors.push(`missing level ${id}`);
    }
  }

  return { ok: errors.length === 0, errors };
}

export { MINUTES_BY_KIND };
