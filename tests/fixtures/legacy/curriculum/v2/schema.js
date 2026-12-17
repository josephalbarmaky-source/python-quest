import {
  TOTAL_LEVELS,
  getLevelKind,
  getLevelReward,
  getUnitForLevel,
} from "./legacy-structure.js";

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
const EXAMPLE_KEYS = ["code", "stdout", "stderr", "explanation"];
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
  sourceFeature: ["kind", "feature", "min", "max"],
  call: ["kind", "name", "receiver", "min", "max", "argCount"],
  operator: ["kind", "node", "operator", "withinCall"],
  assignment: ["kind", "target", "valueNode", "min", "max"],
  function: ["kind", "name", "parameters", "defaults"],
  class: ["kind", "name", "methods"],
  import: ["kind", "module", "name", "alias"],
});

const SOURCE_FEATURE_MATCHERS = new Set(["comment"]);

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

function ensureJsonScalar(value, label) {
  assert(
    value === null ||
      typeof value === "string" ||
      typeof value === "boolean" ||
      (typeof value === "number" && Number.isFinite(value)),
    `${label} must be a JSON scalar`,
  );
}

function ensureUniqueNames(value, label, length) {
  ensureStringArray(value, label, { allowEmpty: false });
  assert(
    new Set(value).size === value.length,
    `${label} must contain unique names`,
  );
  assert(value.length === length, `${label} must contain ${length} names`);
}

function validateRelationshipScope(matcher, label) {
  assert(
    matcher.scope === "module" || matcher.scope === "function",
    `${label}.scope must be module or function`,
  );
  if (matcher.scope === "function") {
    ensureString(matcher.function, `${label}.function`);
  } else {
    assert(
      matcher.function === undefined,
      `module ${label} must not include function`,
    );
  }
}

function validateTargetedTryExcept(matcher) {
  validateRelationshipScope(matcher, "targetedTryExcept");
  ensureString(matcher.exception, "targetedTryExcept.exception");
  assert(
    matcher.protectedKind === "call" || matcher.protectedKind === "operator",
    "targetedTryExcept.protectedKind must be call or operator",
  );
  assert(
    matcher.allowProtectedOutside === false,
    "targetedTryExcept.allowProtectedOutside must be false",
  );

  if (matcher.protectedKind === "call") {
    ensureString(matcher.protectedCall, "targetedTryExcept.protectedCall");
    ensureStringArray(
      matcher.protectedArgumentNames,
      "targetedTryExcept.protectedArgumentNames",
      { allowEmpty: false },
    );
    assert(
      matcher.protectedNode === undefined &&
        matcher.protectedOperator === undefined,
      "call targetedTryExcept must not include protectedNode or protectedOperator",
    );
  } else {
    ensureString(matcher.protectedNode, "targetedTryExcept.protectedNode");
    ensureString(
      matcher.protectedOperator,
      "targetedTryExcept.protectedOperator",
    );
    assert(
      matcher.protectedCall === undefined &&
        matcher.protectedArgumentNames === undefined,
      "operator targetedTryExcept must not include protectedCall or protectedArgumentNames",
    );
  }

  for (const field of ["tryReturns", "handlerReturns"]) {
    if (matcher[field] !== undefined) {
      assert(
        matcher[field] === true,
        `targetedTryExcept.${field} must be true when present`,
      );
    }
  }
}

function validateWithOpen(matcher) {
  validateRelationshipScope(matcher, "withOpen");
  assert(
    matcher.pathKind === "literal" || matcher.pathKind === "name",
    "withOpen.pathKind must be literal or name",
  );
  if (matcher.pathKind === "literal") {
    ensureSafeRelativePath(matcher.path, "withOpen.path");
  } else {
    ensureString(matcher.path, "withOpen.path");
  }
  assert(
    matcher.mode === "write" || matcher.mode === "read",
    "withOpen.mode must be write or read",
  );
  assert(
    ["write", "read", "iterate"].includes(matcher.bodyOperation),
    "withOpen.bodyOperation must be write, read, or iterate",
  );
  if (matcher.mode === "write") {
    assert(
      matcher.bodyOperation === "write",
      "write withOpen must use write bodyOperation",
    );
  } else {
    assert(
      matcher.bodyOperation === "read" || matcher.bodyOperation === "iterate",
      "read withOpen must use read or iterate bodyOperation",
    );
  }
}

function validateGuardedReturnBeforeWithOpen(matcher) {
  ensureString(matcher.function, "guardedReturnBeforeWithOpen.function");
  ensureString(matcher.name, "guardedReturnBeforeWithOpen.name");
  assert(
    matcher.operator === "Lt",
    "guardedReturnBeforeWithOpen.operator must be Lt",
  );
  assert(matcher.value === 0, "guardedReturnBeforeWithOpen.value must be 0");
  ensureString(matcher.returnValue, "guardedReturnBeforeWithOpen.returnValue");
  ensureString(matcher.pathName, "guardedReturnBeforeWithOpen.pathName");
  ensureUniqueNames(
    matcher.beforeModes,
    "guardedReturnBeforeWithOpen.beforeModes",
    2,
  );
  assert(
    matcher.beforeModes[0] === "write" && matcher.beforeModes[1] === "read",
    "guardedReturnBeforeWithOpen.beforeModes must be write then read",
  );
}

function validateWithOpenReadReturn(matcher) {
  validateRelationshipScope(matcher, "withOpenReadReturn");
  assert(
    matcher.pathKind === "literal" || matcher.pathKind === "name",
    "withOpenReadReturn.pathKind must be literal or name",
  );
  if (matcher.pathKind === "literal") {
    ensureSafeRelativePath(matcher.path, "withOpenReadReturn.path");
  } else {
    ensureString(matcher.path, "withOpenReadReturn.path");
  }
  assert(matcher.method === "read", "withOpenReadReturn.method must be read");
  ensureString(matcher.template, "withOpenReadReturn.template");
  const contentMarkers = matcher.template.split("{content}").length - 1;
  assert(
    contentMarkers === 1 &&
      !matcher.template.replace("{content}", "").includes("{") &&
      !matcher.template.replace("{content}", "").includes("}"),
    "withOpenReadReturn.template must contain exactly one {content} placeholder",
  );
}

function validateWithOpenLineAccumulator(matcher) {
  validateRelationshipScope(matcher, "withOpenLineAccumulator");
  assert(
    matcher.pathKind === "literal" || matcher.pathKind === "name",
    "withOpenLineAccumulator.pathKind must be literal or name",
  );
  if (matcher.pathKind === "literal") {
    ensureSafeRelativePath(matcher.path, "withOpenLineAccumulator.path");
  } else {
    ensureString(matcher.path, "withOpenLineAccumulator.path");
  }
  ensureString(matcher.lineTarget, "withOpenLineAccumulator.lineTarget");
  ensureString(matcher.stripMethod, "withOpenLineAccumulator.stripMethod");
  ensureString(matcher.convertCall, "withOpenLineAccumulator.convertCall");
  ensureString(matcher.accumulator, "withOpenLineAccumulator.accumulator");
  assert(
    matcher.operator === "Add",
    "withOpenLineAccumulator.operator must be Add",
  );
  assert(
    matcher.printAfter === true,
    "withOpenLineAccumulator.printAfter must be true",
  );
}

function validateFunctionLoopNesting(matcher) {
  ensureString(matcher.function, "functionLoopNesting.function");
  assert(matcher.loop === "For", "functionLoopNesting.loop must be For");
  ensureString(matcher.iterable, "functionLoopNesting.iterable");
  ensureString(matcher.target, "functionLoopNesting.target");

  assert(
    Array.isArray(matcher.initializers) && matcher.initializers.length > 0,
    "functionLoopNesting.initializers must be a non-empty array",
  );
  const initializerTargets = new Set();
  matcher.initializers.forEach((initializer, index) => {
    const label = `functionLoopNesting.initializers[${index}]`;
    assertOnlyKeys(
      initializer,
      ["target", "value"],
      `${label} has unknown keys`,
    );
    ensureString(initializer.target, `${label}.target`);
    assert(
      !initializerTargets.has(initializer.target),
      "functionLoopNesting.initializers must have unique targets",
    );
    initializerTargets.add(initializer.target);
    assert(Number.isFinite(initializer.value), `${label}.value must be finite`);
  });

  assertOnlyKeys(
    matcher.conditional,
    ["left", "operator", "right"],
    "functionLoopNesting.conditional has unknown keys",
  );
  ensureString(
    matcher.conditional.left,
    "functionLoopNesting.conditional.left",
  );
  assert(
    ["Eq", "NotEq", "Lt", "LtE", "Gt", "GtE"].includes(
      matcher.conditional.operator,
    ),
    "functionLoopNesting.conditional.operator must be a comparison operator",
  );
  ensureString(
    matcher.conditional.right,
    "functionLoopNesting.conditional.right",
  );

  const validateUpdates = (updates, field) => {
    assert(
      Array.isArray(updates) && updates.length > 0,
      `functionLoopNesting.${field} must be a non-empty array`,
    );
    const targets = new Set();
    updates.forEach((update, index) => {
      const label = `functionLoopNesting.${field}[${index}]`;
      assertOnlyKeys(
        update,
        ["target", "operator", "value"],
        `${label} has unknown keys`,
      );
      ensureString(update.target, `${label}.target`);
      assert(
        initializerTargets.has(update.target),
        `${label}.target must name an initializer`,
      );
      assert(
        !targets.has(update.target),
        `functionLoopNesting.${field} must have unique targets`,
      );
      targets.add(update.target);
      assert(
        update.operator === "Add" || update.operator === "Sub",
        `${label}.operator must be Add or Sub`,
      );
      validateCollectionValueDescriptor(update.value, `${label}.value`);
    });
  };

  validateUpdates(matcher.unconditionalUpdates, "unconditionalUpdates");
  validateUpdates(matcher.conditionalUpdates, "conditionalUpdates");
}

function validateCollectionValueDescriptor(value, label) {
  assert(isPlainObject(value), `${label} must be an object`);
  if (value.kind === "literal") {
    assertOnlyKeys(value, ["kind", "value"], `${label} has unknown keys`);
    assert(Object.hasOwn(value, "value"), `${label}.value is required`);
    assert(
      value.value === null ||
        typeof value.value === "string" ||
        typeof value.value === "boolean" ||
        (typeof value.value === "number" && Number.isFinite(value.value)),
      `${label}.value must be a JSON scalar`,
    );
    return;
  }
  if (value.kind === "name") {
    assertOnlyKeys(value, ["kind", "name"], `${label} has unknown keys`);
    ensureString(value.name, `${label}.name`);
    return;
  }
  throw new Error(`${label}.kind must be literal or name`);
}

function validateLiteralCollectionAssignment(matcher) {
  ensureString(matcher.target, "literalCollectionAssignment.target");
  assert(
    ["Dict", "Tuple", "Set"].includes(matcher.collection),
    "literalCollectionAssignment.collection must be Dict, Tuple, or Set",
  );

  if (matcher.collection === "Dict") {
    assert(
      Array.isArray(matcher.entries) && matcher.entries.length > 0,
      "literalCollectionAssignment.entries must be a non-empty array",
    );
    assert(
      matcher.elements === undefined,
      "Dict literalCollectionAssignment must not include elements",
    );
    matcher.entries.forEach((entry, index) => {
      const label = `literalCollectionAssignment.entries[${index}]`;
      assertOnlyKeys(entry, ["key", "value"], `${label} has unknown keys`);
      validateCollectionValueDescriptor(entry.key, `${label}.key`);
      validateCollectionValueDescriptor(entry.value, `${label}.value`);
    });
    return;
  }

  assert(
    Array.isArray(matcher.elements) && matcher.elements.length > 0,
    "literalCollectionAssignment.elements must be a non-empty array",
  );
  assert(
    matcher.entries === undefined,
    `${matcher.collection} literalCollectionAssignment must not include entries`,
  );
  matcher.elements.forEach((element, index) =>
    validateCollectionValueDescriptor(
      element,
      `literalCollectionAssignment.elements[${index}]`,
    ),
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

function normalizeSymbols(rawSymbols) {
  assert(Array.isArray(rawSymbols), "lesson.symbols must be an array");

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

  if ((levelId >= 86 && levelId <= 89) || levelId === 100) {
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
  const symbols = normalizeSymbols(level.lesson.symbols);
  assertOnlyKeys(
    level.lesson.example,
    EXAMPLE_KEYS,
    "unknown lesson.example keys",
  );
  ensureString(level.lesson.example.code, "lesson.example.code");
  ensureString(level.lesson.example.stdout, "lesson.example.stdout", {
    allowEmpty: true,
  });
  if (level.lesson.example.stderr !== undefined) {
    ensureString(level.lesson.example.stderr, "lesson.example.stderr", {
      allowEmpty: true,
    });
  }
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
      example: {
        ...level.lesson.example,
        stderr: level.lesson.example.stderr ?? "",
      },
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

function validateCountBounds(matcher) {
  for (const key of ["min", "max"]) {
    if (matcher[key] !== undefined) {
      assert(
        Number.isInteger(matcher[key]) && matcher[key] >= 0,
        `matcher ${key} must be an integer >= 0`,
      );
    }
  }
  if (matcher.min !== undefined && matcher.max !== undefined) {
    assert(matcher.min <= matcher.max, "matcher min must not exceed max");
  }
}

function validateFunctionReturnOperand(operand, label) {
  assert(isPlainObject(operand), `${label} must be an object`);

  if (operand.kind === "parameter") {
    assertOnlyKeys(operand, ["kind", "name"], `${label} has unknown keys`);
    ensureString(operand.name, `${label}.name`);
    return;
  }

  if (operand.kind === "literal") {
    assertOnlyKeys(operand, ["kind", "value"], `${label} has unknown keys`);
    assert(
      typeof operand.value === "number" && Number.isFinite(operand.value),
      `${label}.value must be a finite number`,
    );
    return;
  }

  throw new Error(`${label}.kind must be parameter or literal`);
}

function validateCallArgumentDescriptor(argument, label) {
  assert(isPlainObject(argument), `${label} must be an object`);
  ensureString(argument.kind, `${label}.kind`);

  if (argument.kind === "literal") {
    assertOnlyKeys(argument, ["kind", "value"], `${label} has unknown keys`);
    ensureJsonScalar(argument.value, `${label}.value`);
  } else if (argument.kind === "name") {
    assertOnlyKeys(argument, ["kind", "name"], `${label} has unknown keys`);
    ensureString(argument.name, `${label}.name`);
  } else if (argument.kind === "len") {
    assertOnlyKeys(argument, ["kind", "name"], `${label} has unknown keys`);
    ensureString(argument.name, `${label}.name`);
  } else if (argument.kind === "binOp") {
    assertOnlyKeys(
      argument,
      ["kind", "operator", "left", "right"],
      `${label} has unknown keys`,
    );
    assert(
      ["Add", "Sub", "Mult", "Div"].includes(argument.operator),
      `${label}.operator must be an arithmetic operator`,
    );
    validateCallArgumentDescriptor(argument.left, `${label}.left`);
    validateCallArgumentDescriptor(argument.right, `${label}.right`);
  } else if (argument.kind === "call") {
    assertOnlyKeys(
      argument,
      ["kind", "receiver", "name", "arguments"],
      `${label} has unknown keys`,
    );
    assert(
      argument.receiver === null || typeof argument.receiver === "string",
      `${label}.receiver must be a string or null`,
    );
    ensureString(argument.name, `${label}.name`);
    assert(
      Array.isArray(argument.arguments),
      `${label}.arguments must be an array`,
    );
    argument.arguments.forEach((child, index) =>
      validateCallArgumentDescriptor(child, `${label}.arguments[${index}]`),
    );
  } else {
    throw new Error(`${label}.kind must be literal, name, len, binOp, or call`);
  }
}

function validateQualifiedCallDescriptor(call, label) {
  assertOnlyKeys(
    call,
    ["receiver", "name", "arguments"],
    `${label} has unknown keys`,
  );
  assert(
    call.receiver === null || typeof call.receiver === "string",
    `${label}.receiver must be a string or null`,
  );
  ensureString(call.name, `${label}.name`);
  assert(Array.isArray(call.arguments), `${label}.arguments must be an array`);
  call.arguments.forEach((argument, index) =>
    validateCallArgumentDescriptor(argument, `${label}.arguments[${index}]`),
  );
}

function validateQualifiedCallDestination(matcher) {
  validateRelationshipScope(matcher, "qualifiedCallDestination");
  validateQualifiedCallDescriptor(
    {
      receiver: matcher.receiver,
      name: matcher.name,
      arguments: matcher.arguments,
    },
    "qualifiedCallDestination",
  );
  assert(
    ["print", "return", "assignment"].includes(matcher.destination),
    "qualifiedCallDestination.destination must be print, return, or assignment",
  );
  if (matcher.destination === "assignment") {
    ensureString(matcher.target, "qualifiedCallDestination.target");
  } else {
    assert(
      matcher.target === undefined,
      "non-assignment qualifiedCallDestination must not include target",
    );
  }
}

function validateOrderedQualifiedCalls(matcher) {
  ensureString(matcher.function, "orderedQualifiedCalls.function");
  validateQualifiedCallDescriptor(
    matcher.before,
    "orderedQualifiedCalls.before",
  );
  validateQualifiedCallDescriptor(matcher.after, "orderedQualifiedCalls.after");
  assert(
    matcher.before.receiver !== matcher.after.receiver ||
      matcher.before.name !== matcher.after.name,
    "orderedQualifiedCalls.before.receiver must differ from orderedQualifiedCalls.after.receiver or name",
  );
}

function validateIndexedTupleReturn(matcher) {
  ensureString(matcher.function, "indexedTupleReturn.function");
  ensureString(matcher.collection, "indexedTupleReturn.collection");
  ensureString(matcher.index, "indexedTupleReturn.index");
  ensureString(matcher.selected, "indexedTupleReturn.selected");
  ensureUniqueNames(matcher.elements, "indexedTupleReturn.elements", 2);
  assert(
    matcher.elements[1] === matcher.selected,
    "indexedTupleReturn.elements must preserve selected value second",
  );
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

    if (matcher.type === "callsHaveArgumentNode") {
      ensureString(matcher.call, "callsHaveArgumentNode.call");
      ensureString(matcher.node, "callsHaveArgumentNode.node");
      assert(
        Number.isInteger(matcher.argumentIndex) && matcher.argumentIndex >= 0,
        "callsHaveArgumentNode.argumentIndex must be an integer >= 0",
      );
      assert(
        Number.isInteger(matcher.count) && matcher.count >= 1,
        "callsHaveArgumentNode.count must be an integer >= 1",
      );
      if (matcher.valueType !== undefined) {
        ensureString(matcher.valueType, "callsHaveArgumentNode.valueType");
      }
    } else if (matcher.type === "executableStatementCount") {
      assert(
        Number.isInteger(matcher.count) && matcher.count >= 0,
        "executableStatementCount.count must be an integer >= 0",
      );
    } else if (matcher.type === "callArgumentIsName") {
      ensureString(matcher.call, "callArgumentIsName.call");
      ensureString(matcher.name, "callArgumentIsName.name");
      assert(
        Number.isInteger(matcher.argumentIndex) && matcher.argumentIndex >= 0,
        "callArgumentIsName.argumentIndex must be an integer >= 0",
      );
    } else if (matcher.type === "callArgumentComputation") {
      ensureString(matcher.call, "callArgumentComputation.call");
      assert(
        Number.isInteger(matcher.argumentIndex) && matcher.argumentIndex >= 0,
        "callArgumentComputation.argumentIndex must be an integer >= 0",
      );
      ensureStringArray(
        matcher.operators,
        "callArgumentComputation.operators",
        { allowEmpty: false },
      );
      assert(
        Array.isArray(matcher.disallowedLiteralValues) &&
          matcher.disallowedLiteralValues.every(Number.isFinite),
        "callArgumentComputation.disallowedLiteralValues must be finite numbers",
      );
      assert(
        matcher.requireOperatorContribution === true,
        "callArgumentComputation.requireOperatorContribution must be true",
      );
    } else if (matcher.type === "assignmentValueComputation") {
      ensureString(matcher.target, "assignmentValueComputation.target");
      ensureString(matcher.operator, "assignmentValueComputation.operator");
      assert(
        Array.isArray(matcher.disallowedLiteralValues) &&
          matcher.disallowedLiteralValues.every(Number.isFinite),
        "assignmentValueComputation.disallowedLiteralValues must be finite numbers",
      );
      assert(
        matcher.requireOperatorContribution === true,
        "assignmentValueComputation.requireOperatorContribution must be true",
      );
    } else if (matcher.type === "callsMatchJoinedStrTemplates") {
      ensureString(matcher.call, "callsMatchJoinedStrTemplates.call");
      ensureStringArray(
        matcher.templates,
        "callsMatchJoinedStrTemplates.templates",
        {
          allowEmpty: false,
        },
      );
      if (matcher.function !== undefined) {
        ensureString(matcher.function, "callsMatchJoinedStrTemplates.function");
      }
    } else if (matcher.type === "returnUsesParameter") {
      ensureString(matcher.function, "returnUsesParameter.function");
      ensureString(matcher.parameter, "returnUsesParameter.parameter");
    } else if (matcher.type === "callBeforeCall") {
      ensureString(matcher.before, "callBeforeCall.before");
      ensureString(matcher.after, "callBeforeCall.after");
    } else if (matcher.type === "whileUpdatesName") {
      ensureString(matcher.name, "whileUpdatesName.name");
      assert(
        ["Eq", "NotEq", "Lt", "LtE", "Gt", "GtE"].includes(matcher.comparison),
        "whileUpdatesName.comparison must be a comparison operator",
      );
      assert(
        matcher.operator === "Add" || matcher.operator === "Sub",
        "whileUpdatesName.operator must be Add or Sub",
      );
      assert(
        Number.isFinite(matcher.amount) && matcher.amount > 0,
        "whileUpdatesName.amount must be a finite number > 0",
      );
    } else if (matcher.type === "forIteratesRange") {
      ensureString(matcher.target, "forIteratesRange.target");
      assert(
        [1, 2, 3].includes(matcher.argCount),
        "forIteratesRange.argCount must be 1, 2, or 3",
      );
      if (matcher.argumentNames !== undefined) {
        ensureStringArray(
          matcher.argumentNames,
          "forIteratesRange.argumentNames",
          { allowEmpty: false },
        );
        assert(
          matcher.argumentNames.length === matcher.argCount,
          "forIteratesRange.argumentNames must match argCount",
        );
      }
    } else if (matcher.type === "loopAccumulator") {
      assert(
        matcher.loop === "For" || matcher.loop === "While",
        "loopAccumulator.loop must be For or While",
      );
      ensureString(matcher.target, "loopAccumulator.target");
      assert(
        Number.isFinite(matcher.initialValue),
        "loopAccumulator.initialValue must be finite",
      );
      assert(
        matcher.operator === "Add" || matcher.operator === "Sub",
        "loopAccumulator.operator must be Add or Sub",
      );
      ensureString(matcher.value, "loopAccumulator.value");
      assert(
        matcher.printAfter === true,
        "loopAccumulator.printAfter must be true",
      );
    } else if (matcher.type === "assignmentListLiteral") {
      ensureString(matcher.target, "assignmentListLiteral.target");
      ensureStringArray(matcher.values, "assignmentListLiteral.values", {
        allowEmpty: false,
      });
    } else if (matcher.type === "callUsesListLength") {
      ensureString(matcher.call, "callUsesListLength.call");
      ensureString(matcher.list, "callUsesListLength.list");
    } else if (matcher.type === "callsUseListSubscripts") {
      ensureString(matcher.call, "callsUseListSubscripts.call");
      ensureString(matcher.list, "callsUseListSubscripts.list");
      assert(
        Array.isArray(matcher.indices) &&
          matcher.indices.length > 0 &&
          matcher.indices.every(Number.isInteger) &&
          new Set(matcher.indices).size === matcher.indices.length,
        "callsUseListSubscripts.indices must contain unique integers",
      );
    } else if (matcher.type === "listAppendFromName") {
      ensureString(matcher.list, "listAppendFromName.list");
      ensureString(matcher.argument, "listAppendFromName.argument");
    } else if (matcher.type === "forIteratesList") {
      ensureString(matcher.iterable, "forIteratesList.iterable");
      ensureString(matcher.target, "forIteratesList.target");
      ensureString(matcher.printTemplate, "forIteratesList.printTemplate");
    } else if (matcher.type === "literalCollectionAssignment") {
      validateLiteralCollectionAssignment(matcher);
    } else if (matcher.type === "dictionaryIteration") {
      ensureString(matcher.dictionary, "dictionaryIteration.dictionary");
      assert(
        matcher.mode === "keys" || matcher.mode === "items",
        "dictionaryIteration.mode must be keys or items",
      );
      ensureUniqueNames(
        matcher.targets,
        "dictionaryIteration.targets",
        matcher.mode === "keys" ? 1 : 2,
      );
      ensureString(matcher.printTemplate, "dictionaryIteration.printTemplate");
      if (matcher.mode === "keys") {
        ensureString(matcher.valueLookup, "dictionaryIteration.valueLookup");
      } else {
        assert(
          matcher.valueLookup === undefined,
          "items dictionaryIteration must not include valueLookup",
        );
      }
    } else if (matcher.type === "unpackFeedsOperator") {
      ensureString(matcher.source, "unpackFeedsOperator.source");
      ensureUniqueNames(matcher.targets, "unpackFeedsOperator.targets", 2);
      assert(
        ["Add", "Sub", "Mult", "Div"].includes(matcher.operator),
        "unpackFeedsOperator.operator must be Add, Sub, Mult, or Div",
      );
      ensureString(matcher.call, "unpackFeedsOperator.call");
    } else if (matcher.type === "scopedNode") {
      assert(
        matcher.scope === "module" || matcher.scope === "function",
        "scopedNode.scope must be module or function",
      );
      if (matcher.scope === "function") {
        ensureString(matcher.function, "scopedNode.function");
      } else {
        assert(
          matcher.function === undefined,
          "module scopedNode must not include function",
        );
      }
      ensureString(matcher.node, "scopedNode.node");
      validateCountBounds(matcher);
      if (matcher.node === "Call") {
        ensureString(matcher.name, "scopedNode.name");
        if (matcher.argCount !== undefined) {
          assert(
            Number.isInteger(matcher.argCount) && matcher.argCount >= 0,
            "scopedNode.argCount must be an integer >= 0",
          );
        }
      } else {
        assert(
          matcher.name === undefined && matcher.argCount === undefined,
          "non-Call scopedNode must not include name or argCount",
        );
      }
    } else if (matcher.type === "functionParameterDataflow") {
      ensureString(matcher.function, "functionParameterDataflow.function");
      ensureString(matcher.parameter, "functionParameterDataflow.parameter");
      const combinations = {
        JoinedStr: ["formattedValue"],
        BinOp: ["operand"],
        For: ["iterable"],
        Compare: ["left", "comparator"],
      };
      const roles = combinations[matcher.container];
      assert(
        roles,
        "functionParameterDataflow.container must be JoinedStr, BinOp, For, or Compare",
      );
      assert(
        roles.includes(matcher.role),
        `functionParameterDataflow.role is invalid for ${matcher.container}`,
      );
      if (matcher.container === "BinOp") {
        assert(
          ["Add", "Sub", "Mult", "Div"].includes(matcher.operator),
          "BinOp parameter dataflow requires an arithmetic operator",
        );
      } else if (matcher.container === "Compare") {
        assert(
          ["Eq", "NotEq", "Lt", "LtE", "Gt", "GtE"].includes(matcher.operator),
          "Compare parameter dataflow requires a comparison operator",
        );
      } else if (matcher.container === "JoinedStr") {
        assert(
          matcher.role === "formattedValue" && matcher.operator === undefined,
          "JoinedStr parameter dataflow must use formattedValue without operator",
        );
      } else {
        assert(
          matcher.operator === undefined,
          "For parameter dataflow must not include operator",
        );
      }
    } else if (matcher.type === "functionReturn") {
      ensureString(matcher.function, "functionReturn.function");
      assert(
        ["BinOp", "JoinedStr", "Tuple"].includes(matcher.valueNode),
        "functionReturn.valueNode must be BinOp, JoinedStr, or Tuple",
      );
      assert(
        matcher.location === "functionBody" || matcher.location === "afterLoop",
        "functionReturn.location must be functionBody or afterLoop",
      );
      if (matcher.valueNode === "BinOp" || matcher.valueNode === "JoinedStr") {
        assert(
          Array.isArray(matcher.parameters) && matcher.parameters.length > 0,
          `${matcher.valueNode} functionReturn requires parameters`,
        );
        ensureStringArray(matcher.parameters, "functionReturn.parameters", {
          allowEmpty: false,
        });
        assert(
          new Set(matcher.parameters).size === matcher.parameters.length,
          "functionReturn.parameters must contain unique names",
        );
      } else {
        assert(
          matcher.parameters === undefined,
          "Tuple functionReturn must not include parameters",
        );
      }
      if (matcher.valueNode === "BinOp") {
        assert(
          ["Add", "Sub", "Mult", "Div"].includes(matcher.operator),
          "BinOp functionReturn requires an arithmetic operator",
        );
        assert(
          matcher.elements === undefined,
          "BinOp functionReturn must not include elements",
        );
        assert(
          matcher.template === undefined,
          "BinOp functionReturn must not include template",
        );
        assert(
          Array.isArray(matcher.operands) && matcher.operands.length === 2,
          "BinOp functionReturn requires exactly two operands",
        );
        matcher.operands.forEach((operand, index) => {
          validateFunctionReturnOperand(
            operand,
            `functionReturn.operands[${index}]`,
          );
        });
        const operandParameters = matcher.operands
          .filter(({ kind }) => kind === "parameter")
          .map(({ name }) => name);
        assert(
          operandParameters.length === matcher.parameters.length &&
            matcher.parameters.every(
              (parameter) =>
                operandParameters.filter((name) => name === parameter)
                  .length === 1,
            ),
          "functionReturn.operands parameters must exactly match parameters",
        );
      } else if (matcher.valueNode === "Tuple") {
        ensureStringArray(matcher.elements, "functionReturn.elements", {
          allowEmpty: false,
        });
        assert(
          new Set(matcher.elements).size === matcher.elements.length,
          "functionReturn.elements must contain unique names",
        );
        assert(
          matcher.operator === undefined,
          "Tuple functionReturn must not include operator",
        );
        assert(
          matcher.operands === undefined && matcher.template === undefined,
          "Tuple functionReturn must not include operands or template",
        );
      } else {
        assert(
          matcher.operator === undefined && matcher.elements === undefined,
          "JoinedStr functionReturn must not include operator or elements",
        );
        assert(
          matcher.operands === undefined,
          "JoinedStr functionReturn must not include operands",
        );
        ensureString(matcher.template, "functionReturn.template");
        const placeholders = [
          ...matcher.template.matchAll(/\{([A-Za-z_][A-Za-z0-9_]*)\}/g),
        ].map((match) => match[1]);
        const templateWithoutPlaceholders = matcher.template.replace(
          /\{[A-Za-z_][A-Za-z0-9_]*\}/g,
          "",
        );
        assert(
          !/[{}]/.test(templateWithoutPlaceholders) &&
            placeholders.length >= matcher.parameters.length &&
            placeholders.every((name) => matcher.parameters.includes(name)) &&
            matcher.parameters.every((name) => placeholders.includes(name)),
          "functionReturn.template placeholders must exactly match parameters",
        );
      }
    } else if (matcher.type === "targetedTryExcept") {
      validateTargetedTryExcept(matcher);
    } else if (matcher.type === "withOpen") {
      validateWithOpen(matcher);
    } else if (matcher.type === "guardedReturnBeforeWithOpen") {
      validateGuardedReturnBeforeWithOpen(matcher);
    } else if (matcher.type === "withOpenReadReturn") {
      validateWithOpenReadReturn(matcher);
    } else if (matcher.type === "withOpenLineAccumulator") {
      validateWithOpenLineAccumulator(matcher);
    } else if (matcher.type === "qualifiedCallDestination") {
      validateQualifiedCallDestination(matcher);
    } else if (matcher.type === "orderedQualifiedCalls") {
      validateOrderedQualifiedCalls(matcher);
    } else if (matcher.type === "indexedTupleReturn") {
      validateIndexedTupleReturn(matcher);
    } else if (matcher.type === "functionLoopNesting") {
      validateFunctionLoopNesting(matcher);
    }
    return;
  }

  const allowedKeys = MATCHER_KEYS[matcher.kind];
  assert(allowedKeys, `unknown matcher kind ${matcher.kind}`);
  assertOnlyKeys(matcher, allowedKeys, `unknown ${matcher.kind} matcher keys`);

  if (matcher.kind === "node") {
    ensureString(matcher.node, "node matcher.node");
    validateCountBounds(matcher);
  } else if (matcher.kind === "sourceFeature") {
    ensureString(matcher.feature, "source feature matcher.feature");
    assert(
      SOURCE_FEATURE_MATCHERS.has(matcher.feature),
      `unknown source feature matcher ${matcher.feature}`,
    );
    validateCountBounds(matcher);
  } else if (matcher.kind === "call") {
    ensureString(matcher.name, "call matcher.name");
    if (matcher.receiver !== undefined) {
      ensureString(matcher.receiver, "call matcher.receiver");
    }
    validateCountBounds(matcher);
    if (matcher.argCount !== undefined) {
      assert(
        Number.isInteger(matcher.argCount) && matcher.argCount >= 0,
        "call matcher.argCount must be an integer >= 0",
      );
    }
  } else if (matcher.kind === "operator") {
    ensureString(matcher.node, "operator matcher.node");
    ensureString(matcher.operator, "operator matcher.operator");
    if (matcher.withinCall !== undefined) {
      ensureString(matcher.withinCall, "operator matcher.withinCall");
    }
  } else if (matcher.kind === "assignment") {
    ensureString(matcher.target, "assignment matcher.target");
    validateCountBounds(matcher);
    if (matcher.valueNode !== undefined) {
      ensureString(matcher.valueNode, "assignment matcher.valueNode");
    }
  } else if (matcher.kind === "function") {
    ensureString(matcher.name, "function matcher.name");
    ensureStringArray(matcher.parameters, "function matcher.parameters");
    if (Number.isInteger(matcher.defaults)) {
      assert(
        matcher.defaults >= 0 && matcher.defaults <= matcher.parameters.length,
        "function matcher.defaults must fit the parameter list",
      );
    } else {
      assert(
        Array.isArray(matcher.defaults),
        "function matcher.defaults must be an integer or array",
      );
      assert(
        matcher.defaults.length <= matcher.parameters.length,
        "function matcher.defaults must fit the parameter list",
      );
      matcher.defaults.forEach((value, index) =>
        ensureJsonScalar(value, `function matcher.defaults[${index}]`),
      );
    }
  } else if (matcher.kind === "class") {
    ensureString(matcher.name, "class matcher.name");
    if (matcher.methods !== undefined) {
      ensureStringArray(matcher.methods, "class matcher.methods");
    }
  } else if (matcher.kind === "import") {
    ensureString(matcher.module, "import matcher.module");
    if (matcher.name !== undefined) {
      ensureString(matcher.name, "import matcher.name");
    }
    if (matcher.alias !== undefined && matcher.alias !== null) {
      ensureString(matcher.alias, "import matcher.alias");
    }
  }
}

function isReference(value) {
  return (
    isPlainObject(value) &&
    Object.keys(value).length === 1 &&
    typeof value.ref === "string" &&
    /^[A-Za-z_][A-Za-z0-9_]*(?:\.(?:[A-Za-z_][A-Za-z0-9_]*|\d+))*$/.test(
      value.ref,
    )
  );
}

function validateReference(value, label, bindings) {
  assert(isReference(value), `${label} must be a reference`);
  const root = value.ref.split(".")[0];
  assert(bindings.has(root), `${label} references unknown binding ${root}`);
}

function validateArgumentReferences(value, label, bindings) {
  if (isPlainObject(value) && Object.hasOwn(value, "ref")) {
    validateReference(value, label, bindings);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((entry, index) =>
      validateArgumentReferences(entry, `${label}[${index}]`, bindings),
    );
    return;
  }
  if (isPlainObject(value)) {
    Object.entries(value).forEach(([key, entry]) =>
      validateArgumentReferences(entry, `${label}.${key}`, bindings),
    );
  }
}

function ensureBindingName(value, label) {
  assert(
    typeof value === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/.test(value),
    `${label} must be a binding name`,
  );
}

function addBinding(bindings, value) {
  if (value === undefined) {
    return;
  }
  ensureBindingName(value, "setup binding");
  assert(!bindings.has(value), `duplicate setup binding ${value}`);
  bindings.add(value);
}

function validateSetupOperation(operation, bindings) {
  assert(isPlainObject(operation), "setup operation must be an object");
  ensureString(operation.op, "setup.op");
  const allowedKeys = SETUP_KEYS[operation.op];
  assert(allowedKeys, `unknown setup operation ${operation.op}`);
  assertOnlyKeys(operation, allowedKeys, `unknown ${operation.op} setup keys`);

  const pendingBindings = [];
  if (operation.op === "bindValue") {
    assert(Object.hasOwn(operation, "value"), "bindValue.value is required");
    ensureBindingName(operation.bind, "bindValue.bind");
    pendingBindings.push(operation.bind);
  } else if (operation.op === "construct") {
    ensureString(operation.className, "construct.className");
    assert(Array.isArray(operation.args), "construct.args must be an array");
    validateArgumentReferences(operation.args, "construct.args", bindings);
    ensureBindingName(operation.bind, "construct.bind");
    pendingBindings.push(operation.bind);
  } else if (operation.op === "callFunction") {
    ensureString(operation.function, "callFunction.function");
    assert(Array.isArray(operation.args), "callFunction.args must be an array");
    validateArgumentReferences(operation.args, "callFunction.args", bindings);
    if (
      operation.function === "main" &&
      (operation.args.length === 0 || !isReference(operation.args[0]))
    ) {
      assert(false, "callFunction args must be JSON-safe");
    }
    pendingBindings.push(operation.bind, operation.captureStdoutAs);
  } else if (operation.op === "callMethod") {
    validateReference(operation.target, "callMethod.target", bindings);
    ensureString(operation.method, "callMethod.method");
    assert(Array.isArray(operation.args), "callMethod.args must be an array");
    validateArgumentReferences(operation.args, "callMethod.args", bindings);
    pendingBindings.push(operation.bind);
  } else if (operation.op === "snapshot") {
    validateReference(operation.target, "snapshot.target", bindings);
    ensureBindingName(operation.bind, "snapshot.bind");
    pendingBindings.push(operation.bind);
  } else if (operation.op === "instrumentFunctions") {
    ensureStringArray(operation.names, "instrumentFunctions.names", {
      allowEmpty: false,
    });
    ensureBindingName(operation.bind, "instrumentFunctions.bind");
    pendingBindings.push(operation.bind);
  }

  pendingBindings.forEach((binding) => addBinding(bindings, binding));
}

function addClassScenarioBinding(bindings, binding, label) {
  ensureBindingName(binding, `${label}.bind`);
  assert(!bindings.has(binding), `duplicate classScenario binding ${binding}`);
  bindings.add(binding);
}

function validateClassScenarioStep(step, bindings) {
  assert(isPlainObject(step), "classScenario step must be an object");
  const keysByOperation = {
    call: ["op", "method", "args", "bind"],
    inspectAttribute: ["op", "attribute", "bind"],
    inspectReturn: ["op", "actual"],
  };
  const allowedKeys = keysByOperation[step.op];
  assert(allowedKeys, `unknown classScenario step ${step.op}`);
  assertOnlyKeys(step, allowedKeys, `unknown classScenario ${step.op} keys`);
  if (step.op === "call") {
    ensureString(step.method, "classScenario call.method");
    assert(
      Array.isArray(step.args),
      "classScenario call.args must be an array",
    );
    validateArgumentReferences(step.args, "classScenario call.args", bindings);
    addClassScenarioBinding(bindings, step.bind, "classScenario call");
  } else if (step.op === "inspectAttribute") {
    ensureString(step.attribute, "classScenario inspectAttribute.attribute");
    addClassScenarioBinding(
      bindings,
      step.bind,
      "classScenario inspectAttribute",
    );
  } else if (step.op === "inspectReturn") {
    validateReference(
      step.actual,
      "classScenario inspectReturn.actual",
      bindings,
    );
  }
}

function validateClassScenarioExpectation(expectation, label, bindings) {
  assertOnlyKeys(
    expectation,
    ["actual", "value", "expected"],
    `unknown ${label} keys`,
  );
  validateReference(expectation.actual, `${label}.actual`, bindings);
  const hasValue = Object.hasOwn(expectation, "value");
  const hasExpected = Object.hasOwn(expectation, "expected");
  assert(
    hasValue !== hasExpected,
    `${label} requires exactly one of value or expected`,
  );
  if (hasValue) {
    validateArgumentReferences(expectation.value, `${label}.value`, bindings);
  } else {
    validateReference(expectation.expected, `${label}.expected`, bindings);
  }
}

function validateAssertion(assertion, bindings) {
  assert(isPlainObject(assertion), "assertion must be an object");
  ensureString(assertion.type, "assertion.type");
  const allowedKeys = ASSERTION_KEYS[assertion.type];
  assert(allowedKeys, `unknown assertion type ${assertion.type}`);
  assertOnlyKeys(
    assertion,
    allowedKeys,
    `unknown ${assertion.type} assertion keys`,
  );

  if (assertion.type === "stdoutExact" || assertion.type === "stderrExact") {
    assert(
      typeof assertion.value === "string",
      `${assertion.type}.value must be a string`,
    );
  } else if (
    assertion.type === "inputsConsumed" ||
    assertion.type === "fileCountAtMost"
  ) {
    assert(
      Number.isInteger(assertion.count) && assertion.count >= 0,
      `${assertion.type}.count must be an integer >= 0`,
    );
  } else if (assertion.type === "symbolExists") {
    ensureString(assertion.symbol, "symbolExists.symbol");
    ensureString(assertion.symbolType, "symbolExists.symbolType");
  } else if (assertion.type === "namespaceValue") {
    ensureString(assertion.path, "namespaceValue.path");
    assert(
      Object.hasOwn(assertion, "value"),
      "namespaceValue.value is required",
    );
  } else if (assertion.type === "callReturn") {
    ensureString(assertion.function, "callReturn.function");
    assert(Array.isArray(assertion.args), "callReturn.args must be an array");
    validateArgumentReferences(assertion.args, "callReturn.args", bindings);
    assert(
      Object.hasOwn(assertion, "value") !==
        Object.hasOwn(assertion, "reference"),
      "callReturn requires exactly one of value or reference",
    );
    if (assertion.reference !== undefined) {
      ensureString(assertion.reference, "callReturn.reference");
    }
  } else if (assertion.type === "callStdout") {
    ensureString(assertion.function, "callStdout.function");
    assert(Array.isArray(assertion.args), "callStdout.args must be an array");
    validateArgumentReferences(assertion.args, "callStdout.args", bindings);
    assert(
      typeof assertion.value === "string",
      "callStdout.value must be a string",
    );
  } else if (assertion.type === "classScenario") {
    ensureString(assertion.className, "classScenario.className");
    assert(
      Array.isArray(assertion.args),
      "classScenario.args must be an array",
    );
    validateArgumentReferences(assertion.args, "classScenario.args", bindings);
    assert(
      Array.isArray(assertion.steps),
      "classScenario.steps must be an array",
    );
    assert(
      Array.isArray(assertion.returns),
      "classScenario.returns must be an array",
    );
    assert(
      Array.isArray(assertion.attributes),
      "classScenario.attributes must be an array",
    );
    const scenarioBindings = new Set(bindings);
    assertion.steps.forEach((step) =>
      validateClassScenarioStep(step, scenarioBindings),
    );
    assertion.returns.forEach((expectation) =>
      validateClassScenarioExpectation(
        expectation,
        "classScenario return",
        scenarioBindings,
      ),
    );
    assertion.attributes.forEach((expectation) =>
      validateClassScenarioExpectation(
        expectation,
        "classScenario attribute",
        scenarioBindings,
      ),
    );
  } else if (assertion.type === "fileExact") {
    ensureSafeRelativePath(assertion.path, "fileExact.path");
    assert(
      typeof assertion.value === "string",
      "fileExact.value must be a string",
    );
  } else if (assertion.type === "fileAbsent") {
    ensureSafeRelativePath(assertion.path, "fileAbsent.path");
  } else if (assertion.type === "bindingValue") {
    validateReference(assertion.actual, "bindingValue.actual", bindings);
    assert(Object.hasOwn(assertion, "value"), "bindingValue.value is required");
    if (
      isPlainObject(assertion.value) &&
      Object.hasOwn(assertion.value, "ref")
    ) {
      validateReference(assertion.value, "bindingValue.value", bindings);
    }
  } else if (assertion.type === "sameIdentity") {
    validateReference(assertion.left, "sameIdentity.left", bindings);
    validateReference(assertion.right, "sameIdentity.right", bindings);
  } else if (assertion.type === "notMutated") {
    validateReference(assertion.actual, "notMutated.actual", bindings);
    validateReference(assertion.before, "notMutated.before", bindings);
  } else if (assertion.type === "callOrder") {
    validateReference(assertion.trace, "callOrder.trace", bindings);
    ensureStringArray(assertion.names, "callOrder.names");
  } else if (assertion.type === "referenceEqual") {
    ensureString(assertion.actualPath, "referenceEqual.actualPath");
    ensureString(assertion.reference, "referenceEqual.reference");
    if (assertion.args !== undefined) {
      assert(
        Array.isArray(assertion.args),
        "referenceEqual.args must be an array",
      );
      validateArgumentReferences(
        assertion.args,
        "referenceEqual.args",
        bindings,
      );
    }
  }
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
    Array.isArray(testCase.assertions) && testCase.assertions.length > 0,
    "validation case.assertions must not be empty",
  );

  const bindings = new Set();
  testCase.setup.forEach((operation) =>
    validateSetupOperation(operation, bindings),
  );
  testCase.assertions.forEach((assertion) =>
    validateAssertion(assertion, bindings),
  );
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

function collectDataArrayEntries(values, label) {
  const entries = [];
  const errors = [];
  const descriptors = Object.getOwnPropertyDescriptors(values);

  if (values.length > TOTAL_LEVELS) {
    errors.push(`${label}s must contain at most ${TOTAL_LEVELS} entries`);
    return { entries, errors };
  }

  for (let index = 0; index < values.length; index += 1) {
    const descriptor = descriptors[String(index)];
    const entryLabel = `${label} index ${index}`;
    if (
      descriptor === undefined ||
      descriptor.enumerable !== true ||
      !Object.hasOwn(descriptor, "value")
    ) {
      errors.push(`${entryLabel}: entry must be an enumerable data property`);
    } else {
      entries.push({
        label: entryLabel,
        mapKey: null,
        value: descriptor.value,
      });
    }
  }

  const expectedKeys = new Set([
    "length",
    ...Array.from({ length: values.length }, (_, index) => String(index)),
  ]);
  Reflect.ownKeys(values).forEach((key) => {
    if (typeof key !== "string" || !expectedKeys.has(key)) {
      errors.push(`${label}s must not have extra properties`);
    }
  });

  return { entries, errors };
}

function normalizeValidationCollection(validations) {
  if (Array.isArray(validations)) {
    return collectDataArrayEntries(validations, "validation");
  }
  if (isPlainObject(validations)) {
    const entries = [];
    const errors = [];
    const descriptors = Object.getOwnPropertyDescriptors(validations);
    const keys = Reflect.ownKeys(validations);
    if (keys.length > TOTAL_LEVELS) {
      errors.push(`validations must contain at most ${TOTAL_LEVELS} entries`);
      return { entries, errors };
    }
    keys.forEach((key) => {
      const descriptor = descriptors[key];
      const entryLabel = `validation ${String(key)}`;
      if (
        typeof key !== "string" ||
        descriptor.enumerable !== true ||
        !Object.hasOwn(descriptor, "value")
      ) {
        errors.push(`${entryLabel}: entry must be an enumerable data property`);
      } else {
        entries.push({
          label: entryLabel,
          mapKey: key,
          value: descriptor.value,
        });
      }
    });
    return { entries, errors };
  }
  return {
    entries: [],
    errors: ["validations must be an array or object map"],
  };
}

function allowOrphanValidations(options, errors) {
  if (options.allowOrphanValidations === undefined) {
    return false;
  }
  if (options.requireAllLevels !== false) {
    errors.push("allowOrphanValidations requires requireAllLevels: false");
    return false;
  }
  if (
    typeof options.allowOrphanValidations !== "string" ||
    options.allowOrphanValidations.trim().length === 0
  ) {
    errors.push("allowOrphanValidations must be a non-empty justification");
    return false;
  }
  return true;
}

export function validateCurriculumV2(levels, validations, options = {}) {
  const errors = [];
  if (!Array.isArray(levels)) {
    return { ok: false, errors: ["levels must be an array"] };
  }
  const orphanValidationsAllowed = allowOrphanValidations(options, errors);

  const validationMap = new Map();
  const validationCollection = normalizeValidationCollection(validations);
  errors.push(...validationCollection.errors);
  validationCollection.entries.forEach(({ label, mapKey, value }) => {
    try {
      const validation = normalizeValidationV2(value);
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
      errors.push(`${label}: ${error.message}`);
    }
  });

  const levelCollection = collectDataArrayEntries(levels, "level");
  errors.push(...levelCollection.errors);
  const ids = [];
  const seenIds = new Set();
  const seenSlugs = new Set();
  const introducedByLevel = new Map();
  const validationReferences = new Map();
  levelCollection.entries.forEach(({ label, value }) => {
    let level;
    try {
      level = normalizeLevelV2(value, options);
    } catch (error) {
      errors.push(`${label}: ${error.message}`);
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

    const referencedBy =
      validationReferences.get(level.challenge.validationId) ?? new Set();
    referencedBy.add(level.id);
    validationReferences.set(level.challenge.validationId, referencedBy);
    if (referencedBy.size === 2) {
      errors.push(
        `validation ${level.challenge.validationId} is referenced by multiple levels: ${[...referencedBy].join(", ")}`,
      );
    }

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

  if (!orphanValidationsAllowed) {
    validationMap.forEach((_validation, validationId) => {
      if (!validationReferences.has(validationId)) {
        errors.push(`unreferenced validation ${validationId}`);
      }
    });
  }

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
