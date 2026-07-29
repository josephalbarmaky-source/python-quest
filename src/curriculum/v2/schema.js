import {
  TOTAL_LEVELS,
  getLevelKind,
  getLevelReward,
  getUnitForLevel,
} from "../structure.js";

const MINUTES_BY_KIND_V2 = Object.freeze({
  lesson: 6,
  checkpoint: 15,
  project: 12,
  final: 30,
});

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
const LESSON_KEYS = ["what", "symbols", "example", "why"];
const SYMBOL_KEYS = ["code", "meaning"];
const EXAMPLE_KEYS = ["code", "stdout", "explanation"];
const CHALLENGE_KEYS = [
  "brief",
  "allowedTools",
  "successCriteria",
  "constraints",
  "starter",
  "visibleCaseId",
  "validationId",
  "hints",
  "feedback",
  "success",
];
const STARTER_KEYS = ["kind", "code", "fromLevelId", "append"];
const REWARD_KEYS = ["xp", "badgeId"];

const VALIDATION_KEYS = ["id", "policy", "source", "cases"];
const POLICY_KEYS = ["permittedThroughLevel", "allowedImports", "fileAccess"];
const SOURCE_KEYS = ["require", "forbid"];
const CASE_KEYS = [
  "id",
  "visibility",
  "inputs",
  "seedFiles",
  "setup",
  "assertions",
];

const MATCHER_KEYS = Object.freeze({
  node: ["kind", "node", "min", "max"],
  call: ["kind", "name", "receiver", "min", "max", "argCount"],
  operator: ["kind", "node", "operator", "withinCall"],
  assignment: ["kind", "target", "valueNode"],
  function: ["kind", "name", "parameters", "defaults"],
  class: ["kind", "name", "methods"],
  import: ["kind", "module", "name", "alias"],
});

const RELATIONSHIP_KEYS = Object.freeze({
  callsHaveArgumentNode: [
    "kind",
    "type",
    "call",
    "argumentIndex",
    "node",
    "count",
    "valueType",
  ],
  executableStatementCount: ["kind", "type", "count"],
  callArgumentIsName: ["kind", "type", "call", "argumentIndex", "name"],
  callArgumentComputation: [
    "kind",
    "type",
    "call",
    "argumentIndex",
    "operators",
    "disallowedLiteralValues",
    "requireOperatorContribution",
  ],
  assignmentValueComputation: [
    "kind",
    "type",
    "target",
    "operator",
    "disallowedLiteralValues",
    "requireOperatorContribution",
  ],
  callsMatchJoinedStrTemplates: [
    "kind",
    "type",
    "call",
    "templates",
    "function",
  ],
  returnUsesParameter: ["kind", "type", "function", "parameter"],
  callBeforeCall: ["kind", "type", "before", "after"],
  ifElifElseChain: ["kind", "type"],
  whileUpdatesName: [
    "kind",
    "type",
    "name",
    "comparison",
    "operator",
    "amount",
  ],
  forIteratesRange: ["kind", "type", "target", "argCount", "argumentNames"],
  loopAccumulator: [
    "kind",
    "type",
    "loop",
    "target",
    "initialValue",
    "operator",
    "value",
    "printAfter",
  ],
  assignmentListLiteral: ["kind", "type", "target", "values"],
  callUsesListLength: ["kind", "type", "call", "list"],
  callsUseListSubscripts: ["kind", "type", "call", "list", "indices"],
  listAppendFromName: ["kind", "type", "list", "argument"],
  forIteratesList: ["kind", "type", "iterable", "target", "printTemplate"],
  literalCollectionAssignment: [
    "kind",
    "type",
    "target",
    "collection",
    "entries",
    "elements",
  ],
  dictionaryIteration: [
    "kind",
    "type",
    "dictionary",
    "mode",
    "targets",
    "valueLookup",
    "printTemplate",
  ],
  unpackFeedsOperator: [
    "kind",
    "type",
    "source",
    "targets",
    "operator",
    "call",
  ],
  scopedNode: [
    "kind",
    "type",
    "scope",
    "function",
    "node",
    "name",
    "min",
    "max",
    "argCount",
  ],
  functionParameterDataflow: [
    "kind",
    "type",
    "function",
    "parameter",
    "container",
    "role",
    "operator",
  ],
  functionReturn: [
    "kind",
    "type",
    "function",
    "valueNode",
    "operator",
    "elements",
    "parameters",
    "operands",
    "template",
    "location",
  ],
  targetedTryExcept: [
    "kind",
    "type",
    "scope",
    "function",
    "exception",
    "protectedKind",
    "protectedNode",
    "protectedOperator",
    "protectedCall",
    "protectedArgumentNames",
    "allowProtectedOutside",
    "tryReturns",
    "handlerReturns",
  ],
  withOpen: [
    "kind",
    "type",
    "scope",
    "function",
    "pathKind",
    "path",
    "mode",
    "bodyOperation",
  ],
  guardedReturnBeforeWithOpen: [
    "kind",
    "type",
    "function",
    "name",
    "operator",
    "value",
    "returnValue",
    "pathName",
    "beforeModes",
  ],
  withOpenReadReturn: [
    "kind",
    "type",
    "scope",
    "function",
    "pathKind",
    "path",
    "method",
    "template",
  ],
  withOpenLineAccumulator: [
    "kind",
    "type",
    "scope",
    "function",
    "pathKind",
    "path",
    "lineTarget",
    "stripMethod",
    "convertCall",
    "accumulator",
    "operator",
    "printAfter",
  ],
  functionLoopNesting: [
    "kind",
    "type",
    "function",
    "loop",
    "iterable",
    "target",
    "initializers",
    "conditional",
    "unconditionalUpdates",
    "conditionalUpdates",
  ],
  qualifiedCallDestination: [
    "kind",
    "type",
    "scope",
    "function",
    "receiver",
    "name",
    "arguments",
    "destination",
    "target",
  ],
  orderedQualifiedCalls: ["kind", "type", "function", "before", "after"],
  indexedTupleReturn: [
    "kind",
    "type",
    "function",
    "collection",
    "index",
    "selected",
    "elements",
  ],
});

const SETUP_KEYS = Object.freeze({
  bindValue: ["op", "value", "bind"],
  construct: ["op", "className", "args", "bind"],
  callFunction: ["op", "function", "args", "bind", "captureStdoutAs"],
  callMethod: ["op", "target", "method", "args", "bind"],
  snapshot: ["op", "target", "bind"],
  instrumentFunctions: ["op", "names", "bind"],
});

const ASSERTION_KEYS = Object.freeze({
  stdoutExact: ["type", "value"],
  stderrExact: ["type", "value"],
  inputsConsumed: ["type", "count"],
  symbolExists: ["type", "symbol", "symbolType"],
  namespaceValue: ["type", "path", "value"],
  callReturn: ["type", "function", "args", "value", "reference"],
  callStdout: ["type", "function", "args", "value"],
  classScenario: [
    "type",
    "className",
    "args",
    "steps",
    "returns",
    "attributes",
  ],
  fileExact: ["type", "path", "value"],
  fileAbsent: ["type", "path"],
  fileCountAtMost: ["type", "count"],
  bindingValue: ["type", "actual", "value"],
  sameIdentity: ["type", "left", "right"],
  notMutated: ["type", "actual", "before"],
  callOrder: ["type", "trace", "names"],
  referenceEqual: ["type", "actualPath", "reference", "args"],
});

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function isPlainObject(value) {
  if (!value || typeof value !== "object") {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function assertOnlyKeys(value, allowedKeys, message) {
  assert(
    isPlainObject(value) &&
      Object.keys(value).every((key) => allowedKeys.includes(key)),
    message,
  );
}

function ensureString(value, label, { allowEmpty = false } = {}) {
  assert(typeof value === "string", `${label} must be a string`);
  if (!allowEmpty) {
    assert(value.trim().length > 0, `${label} must be a non-empty string`);
  }
}

function ensureCodePiece(value, label) {
  assert(
    typeof value === "string" && value.length > 0,
    `${label} must be a non-empty string`,
  );
}

function ensureStringArray(value, label, { allowEmpty = true } = {}) {
  assert(Array.isArray(value), `${label} must be an array`);
  if (!allowEmpty) {
    assert(value.length > 0, `${label} must not be empty`);
  }
  value.forEach((entry, index) => ensureString(entry, `${label}[${index}]`));
}

function ensureUniqueStrings(value, label, options) {
  ensureStringArray(value, label, options);
  assert(new Set(value).size === value.length, `${label} must be unique`);
}

function freezeDeep(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.values(value).forEach(freezeDeep);
    Object.freeze(value);
  }
  return value;
}

function isJsonSafe(value, seen = new Set()) {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "boolean"
  ) {
    return true;
  }
  if (typeof value === "number") {
    return Number.isFinite(value);
  }
  if (typeof value !== "object" || seen.has(value)) {
    return false;
  }
  if (!Array.isArray(value) && !isPlainObject(value)) {
    return false;
  }

  seen.add(value);
  const descriptors = Object.getOwnPropertyDescriptors(value);
  const ownKeys = Reflect.ownKeys(value);
  let safe;

  if (Array.isArray(value)) {
    const expectedKeys = new Set([
      "length",
      ...Array.from({ length: value.length }, (_, index) => String(index)),
    ]);
    safe =
      ownKeys.length === expectedKeys.size &&
      ownKeys.every(
        (key) => typeof key === "string" && expectedKeys.has(key),
      ) &&
      Array.from({ length: value.length }, (_, index) => {
        const descriptor = descriptors[String(index)];
        return (
          descriptor?.enumerable === true &&
          "value" in descriptor &&
          isJsonSafe(descriptor.value, seen)
        );
      }).every(Boolean);
  } else {
    safe = ownKeys.every((key) => {
      const descriptor = descriptors[key];
      return (
        typeof key === "string" &&
        descriptor.enumerable === true &&
        "value" in descriptor &&
        isJsonSafe(descriptor.value, seen)
      );
    });
  }

  seen.delete(value);
  return safe;
}

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value));
}

function ensureSafeRelativePath(value, label) {
  ensureString(value, label);
  const segments = value.split("/");
  assert(
    !value.startsWith("/") &&
      !value.includes("\\") &&
      !value.includes("\0") &&
      !/^[A-Za-z]:/.test(value) &&
      segments.every(
        (segment) => segment.length > 0 && segment !== "." && segment !== "..",
      ),
    `${label} must be a safe relative POSIX path`,
  );
}

function validateConceptFields(level, conceptPolicy) {
  ensureUniqueStrings(level.introducedConcepts, "introducedConcepts");
  assert(
    Number.isInteger(level.permittedThroughLevel) &&
      level.permittedThroughLevel >= 1 &&
      level.permittedThroughLevel <= level.id,
    `level ${level.id} permittedThroughLevel must be between 1 and ${level.id}`,
  );

  if (!conceptPolicy) {
    return;
  }

  const {
    introducedConceptsForLevel,
    knownConceptIds,
    permittedThroughLevelFor,
  } = conceptPolicy;
  assert(
    knownConceptIds instanceof Set &&
      typeof introducedConceptsForLevel === "function" &&
      typeof permittedThroughLevelFor === "function",
    "conceptPolicy must provide knownConceptIds and level lookup functions",
  );
  level.introducedConcepts.forEach((conceptId) => {
    assert(
      knownConceptIds.has(conceptId),
      `unknown introduced concept ${conceptId}`,
    );
  });

  const expectedConcepts = introducedConceptsForLevel(level.id);
  ensureUniqueStrings(
    expectedConcepts,
    `conceptPolicy concepts for level ${level.id}`,
  );
  assert(
    expectedConcepts.length === level.introducedConcepts.length &&
      expectedConcepts.every((conceptId) =>
        level.introducedConcepts.includes(conceptId),
      ),
    `introducedConcepts must exactly match concepts unlocking at level ${level.id}`,
  );

  const expectedBoundary = permittedThroughLevelFor(level.id);
  assert(
    level.permittedThroughLevel === expectedBoundary,
    `level ${level.id} permittedThroughLevel must be ${expectedBoundary}`,
  );
}

function normalizeSymbols(rawSymbols, kind) {
  assert(Array.isArray(rawSymbols), "lesson.symbols must be an array");
  if (kind === "lesson") {
    assert(rawSymbols.length > 0, "lesson.symbols must not be empty");
  }

  return rawSymbols.map((symbol, index) => {
    const label = `lesson.symbols[${index}]`;
    assertOnlyKeys(symbol, SYMBOL_KEYS, `unknown ${label} keys`);
    ensureCodePiece(symbol.code, `${label}.code`);
    ensureString(symbol.meaning, `${label}.meaning`);
    return { code: symbol.code, meaning: symbol.meaning };
  });
}

function normalizeStarter(starter, levelId) {
  assertOnlyKeys(starter, STARTER_KEYS, "unknown challenge.starter keys");
  ensureString(starter.code, "challenge.starter.code");
  ensureString(starter.append, "challenge.starter.append", {
    allowEmpty: true,
  });

  if (levelId >= 86) {
    assert(
      starter.kind === "carry-forward" && starter.fromLevelId === levelId - 1,
      `level ${levelId} starter must carry forward level ${levelId - 1}`,
    );
  } else {
    assert(
      starter.kind === "inline",
      `level ${levelId} starter must be inline`,
    );
    assert(
      starter.fromLevelId === null || starter.fromLevelId === undefined,
      `level ${levelId} inline starter must not name a source level`,
    );
  }

  return {
    kind: starter.kind,
    code: starter.code,
    fromLevelId: starter.fromLevelId ?? null,
    append: starter.append,
  };
}

export function normalizeLevelV2(rawLevel, options = {}) {
  assert(isJsonSafe(rawLevel), "level must be JSON-safe");
  const level = cloneJson(rawLevel);
  assertOnlyKeys(
    level,
    LEVEL_KEYS,
    `unknown level keys: ${Object.keys(level ?? {})}`,
  );

  assert(Number.isInteger(level.id), "id must be an integer");
  assert(
    level.id >= 1 && level.id <= TOTAL_LEVELS,
    `id must be between 1 and ${TOTAL_LEVELS}`,
  );
  ensureString(level.slug, "slug");

  const unit = getUnitForLevel(level.id);
  assert(level.unitId === unit.id, "unitId must match level id");
  const expectedKind = getLevelKind(level.id);
  assert(
    level.kind === expectedKind,
    `level ${level.id} kind must be ${expectedKind}`,
  );
  ensureString(level.title, "title");
  ensureString(level.objective, "objective");
  validateConceptFields(level, options.conceptPolicy);

  assertOnlyKeys(level.lesson, LESSON_KEYS, "unknown lesson keys");
  ensureString(level.lesson.what, "lesson.what");
  const symbols = normalizeSymbols(level.lesson.symbols, level.kind);
  assertOnlyKeys(
    level.lesson.example,
    EXAMPLE_KEYS,
    "unknown lesson.example keys",
  );
  ensureString(level.lesson.example.code, "lesson.example.code");
  ensureString(level.lesson.example.stdout, "lesson.example.stdout", {
    allowEmpty: true,
  });
  ensureString(level.lesson.example.explanation, "lesson.example.explanation");
  ensureString(level.lesson.why, "lesson.why");

  assertOnlyKeys(level.challenge, CHALLENGE_KEYS, "unknown challenge keys");
  ensureString(level.challenge.brief, "challenge.brief");
  const toolsRequired = level.kind === "checkpoint" || level.kind === "final";
  if (toolsRequired) {
    assert(
      Object.hasOwn(level.challenge, "allowedTools"),
      "challenge.allowedTools is required for checkpoints and final",
    );
  }
  const allowedTools = level.challenge.allowedTools ?? [];
  ensureStringArray(allowedTools, "challenge.allowedTools", {
    allowEmpty: !toolsRequired,
  });
  ensureStringArray(
    level.challenge.successCriteria,
    "challenge.successCriteria",
    { allowEmpty: false },
  );
  ensureStringArray(level.challenge.constraints, "challenge.constraints", {
    allowEmpty: false,
  });
  const starter = normalizeStarter(level.challenge.starter, level.id);
  ensureString(level.challenge.visibleCaseId, "challenge.visibleCaseId");
  ensureString(level.challenge.validationId, "challenge.validationId");
  assert(
    Array.isArray(level.challenge.hints) && level.challenge.hints.length === 3,
    "challenge requires exactly three hints",
  );
  level.challenge.hints.forEach((hint, index) =>
    ensureString(hint, `challenge.hints[${index}]`),
  );
  assert(
    isPlainObject(level.challenge.feedback) &&
      Object.keys(level.challenge.feedback).length > 0,
    "challenge.feedback must be a non-empty message map",
  );
  Object.entries(level.challenge.feedback).forEach(([label, message]) => {
    ensureString(label, "challenge.feedback label");
    ensureString(message, `challenge.feedback.${label}`);
  });
  ensureString(level.challenge.success, "challenge.success");

  assertOnlyKeys(level.reward, REWARD_KEYS, "unknown reward keys");
  const expectedReward = getLevelReward(level.id);
  assert(
    level.reward.xp === expectedReward.xp,
    `level ${level.id} reward.xp must be ${expectedReward.xp}`,
  );
  const badgeId = level.reward.badgeId ?? null;
  assert(
    badgeId === expectedReward.badgeId,
    `level ${level.id} reward.badgeId must be ${expectedReward.badgeId}`,
  );

  const expectedMinutes = MINUTES_BY_KIND_V2[level.kind];
  const estimatedMinutes = level.estimatedMinutes ?? expectedMinutes;
  assert(
    estimatedMinutes === expectedMinutes,
    "estimatedMinutes must use kind default value",
  );

  return freezeDeep({
    id: level.id,
    slug: level.slug,
    unitId: level.unitId,
    kind: level.kind,
    title: level.title,
    objective: level.objective,
    permittedThroughLevel: level.permittedThroughLevel,
    introducedConcepts: [...level.introducedConcepts],
    lesson: {
      what: level.lesson.what,
      symbols,
      example: { ...level.lesson.example },
      why: level.lesson.why,
    },
    challenge: {
      brief: level.challenge.brief,
      allowedTools: [...allowedTools],
      successCriteria: [...level.challenge.successCriteria],
      constraints: [...level.challenge.constraints],
      starter,
      visibleCaseId: level.challenge.visibleCaseId,
      validationId: level.challenge.validationId,
      hints: [...level.challenge.hints],
      feedback: { ...level.challenge.feedback },
      success: level.challenge.success,
    },
    reward: { xp: level.reward.xp, badgeId },
    estimatedMinutes,
  });
}

function validateMatcher(matcher) {
  assert(isPlainObject(matcher), "matcher must be an object");
  ensureString(matcher.kind, "matcher.kind");
  if (matcher.kind === "relationship") {
    ensureString(matcher.type, "relationship.type");
    const allowedKeys = RELATIONSHIP_KEYS[matcher.type];
    assert(allowedKeys, `unknown relationship type ${matcher.type}`);
    assertOnlyKeys(
      matcher,
      allowedKeys,
      `unknown ${matcher.type} relationship keys`,
    );
    return;
  }

  const allowedKeys = MATCHER_KEYS[matcher.kind];
  assert(allowedKeys, `unknown matcher kind ${matcher.kind}`);
  assertOnlyKeys(matcher, allowedKeys, `unknown ${matcher.kind} matcher keys`);
}

function validateSetupOperation(operation) {
  assert(isPlainObject(operation), "setup operation must be an object");
  ensureString(operation.op, "setup operation.op");
  const allowedKeys = SETUP_KEYS[operation.op];
  assert(allowedKeys, `unknown setup operation ${operation.op}`);
  assertOnlyKeys(operation, allowedKeys, `unknown ${operation.op} setup keys`);
}

function validateAssertion(assertion) {
  assert(isPlainObject(assertion), "assertion must be an object");
  ensureString(assertion.type, "assertion.type");
  const allowedKeys = ASSERTION_KEYS[assertion.type];
  assert(allowedKeys, `unknown assertion type ${assertion.type}`);
  assertOnlyKeys(
    assertion,
    allowedKeys,
    `unknown ${assertion.type} assertion keys`,
  );
}

function validateCase(testCase) {
  assertOnlyKeys(testCase, CASE_KEYS, "unknown validation case keys");
  ensureString(testCase.id, "validation case.id");
  assert(
    testCase.visibility === "visible" || testCase.visibility === "hidden",
    "validation case.visibility must be visible or hidden",
  );
  assert(
    Array.isArray(testCase.inputs),
    "validation case.inputs must be an array",
  );
  assert(
    isPlainObject(testCase.seedFiles),
    "validation case.seedFiles must be an object",
  );
  Object.entries(testCase.seedFiles).forEach(([path, contents]) => {
    ensureSafeRelativePath(path, "seed file path");
    assert(
      typeof contents === "string",
      `seed file ${path} must contain a string`,
    );
  });
  assert(
    Array.isArray(testCase.setup),
    "validation case.setup must be an array",
  );
  assert(
    Array.isArray(testCase.assertions),
    "validation case.assertions must be an array",
  );
  testCase.setup.forEach(validateSetupOperation);
  testCase.assertions.forEach(validateAssertion);
}

export function normalizeValidationV2(rawValidation) {
  assert(isJsonSafe(rawValidation), "validation must be JSON-safe");
  const validation = cloneJson(rawValidation);
  assertOnlyKeys(validation, VALIDATION_KEYS, "unknown validation keys");
  ensureString(validation.id, "validation.id");

  assertOnlyKeys(
    validation.policy,
    POLICY_KEYS,
    "unknown validation.policy keys",
  );
  assert(
    Number.isInteger(validation.policy.permittedThroughLevel) &&
      validation.policy.permittedThroughLevel >= 1 &&
      validation.policy.permittedThroughLevel <= TOTAL_LEVELS,
    `validation.policy.permittedThroughLevel must be between 1 and ${TOTAL_LEVELS}`,
  );
  ensureUniqueStrings(
    validation.policy.allowedImports,
    "validation.policy.allowedImports",
  );
  assert(
    typeof validation.policy.fileAccess === "boolean",
    "validation.policy.fileAccess must be boolean",
  );

  assertOnlyKeys(
    validation.source,
    SOURCE_KEYS,
    "unknown validation.source keys",
  );
  assert(
    Array.isArray(validation.source.require),
    "source.require must be an array",
  );
  assert(
    Array.isArray(validation.source.forbid),
    "source.forbid must be an array",
  );
  validation.source.require.forEach(validateMatcher);
  validation.source.forbid.forEach(validateMatcher);

  assert(
    Array.isArray(validation.cases) &&
      validation.cases.length >= 1 &&
      validation.cases.length <= 6,
    "validation requires 1-6 cases",
  );
  const caseIds = new Set();
  let visibleCases = 0;
  validation.cases.forEach((testCase) => {
    validateCase(testCase);
    assert(
      !caseIds.has(testCase.id),
      `duplicate validation case id ${testCase.id}`,
    );
    caseIds.add(testCase.id);
    if (testCase.visibility === "visible") {
      visibleCases += 1;
    }
  });
  assert(visibleCases === 1, "validation requires exactly one visible case");

  return freezeDeep(validation);
}

function normalizeValidationCollection(validations) {
  if (Array.isArray(validations)) {
    return validations.map((validation) => [null, validation]);
  }
  if (isPlainObject(validations)) {
    return Object.entries(validations);
  }
  throw new Error("validations must be an array or object map");
}

export function validateCurriculumV2(levels, validations, options = {}) {
  const errors = [];
  if (!Array.isArray(levels)) {
    return { ok: false, errors: ["levels must be an array"] };
  }

  const validationMap = new Map();
  try {
    normalizeValidationCollection(validations).forEach(
      ([mapKey, rawValidation], index) => {
        try {
          const validation = normalizeValidationV2(rawValidation);
          if (mapKey !== null && mapKey !== validation.id) {
            errors.push(
              `validation map key ${mapKey} does not match id ${validation.id}`,
            );
          }
          if (validationMap.has(validation.id)) {
            errors.push(`duplicate validation id ${validation.id}`);
          } else {
            validationMap.set(validation.id, validation);
          }
        } catch (error) {
          errors.push(`validation ${mapKey ?? index}: ${error.message}`);
        }
      },
    );
  } catch (error) {
    errors.push(error.message);
  }

  const ids = [];
  const seenIds = new Set();
  const seenSlugs = new Set();
  const introducedByLevel = new Map();
  levels.forEach((rawLevel) => {
    let level;
    try {
      level = normalizeLevelV2(rawLevel, options);
    } catch (error) {
      errors.push(`level-${rawLevel?.id}: ${error.message}`);
      return;
    }

    if (seenIds.has(level.id)) {
      errors.push(`duplicate level id ${level.id}`);
    }
    if (seenSlugs.has(level.slug)) {
      errors.push(`duplicate level slug ${level.slug}`);
    }
    seenIds.add(level.id);
    seenSlugs.add(level.slug);
    ids.push(level.id);

    level.introducedConcepts.forEach((conceptId) => {
      if (introducedByLevel.has(conceptId)) {
        errors.push(
          `concept ${conceptId} introduced by both level ${introducedByLevel.get(conceptId)} and level ${level.id}`,
        );
      } else {
        introducedByLevel.set(conceptId, level.id);
      }
    });

    const validation = validationMap.get(level.challenge.validationId);
    if (!validation) {
      errors.push(
        `level ${level.id} references unknown validation ${level.challenge.validationId}`,
      );
      return;
    }
    if (
      validation.policy.permittedThroughLevel !== level.permittedThroughLevel
    ) {
      errors.push(
        `validation ${validation.id} permittedThroughLevel must equal level boundary ${level.permittedThroughLevel}`,
      );
    }
    const visibleCase = validation.cases.find(
      ({ id }) => id === level.challenge.visibleCaseId,
    );
    if (visibleCase?.visibility !== "visible") {
      errors.push(
        `level ${level.id} visible case ${level.challenge.visibleCaseId} missing from validation ${validation.id}`,
      );
    }
  });

  ids.sort((left, right) => left - right);
  if (options.requireContiguous) {
    for (let index = 1; index < ids.length; index += 1) {
      if (ids[index] !== ids[index - 1] + 1) {
        errors.push("levels must be contiguous");
        break;
      }
    }
  }
  if (options.requireAllLevels !== false) {
    for (let id = 1; id <= TOTAL_LEVELS; id += 1) {
      if (!seenIds.has(id)) {
        errors.push(`missing level ${id}`);
      }
    }
  }

  return { ok: errors.length === 0, errors };
}

export { MINUTES_BY_KIND_V2 };
