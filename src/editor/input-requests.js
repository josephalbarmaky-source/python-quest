import { pythonLanguage } from "@codemirror/lang-python";
import { MAX_INPUT_VALUES } from "../runtime/protocol.js";

function children(node) {
  const result = [];
  for (let child = node.firstChild; child; child = child.nextSibling) {
    result.push(child);
  }
  return result;
}

function directCallName(node, code) {
  const first = node.firstChild;
  return first?.name === "VariableName" ? code.slice(first.from, first.to) : "";
}

function decodePrompt(raw) {
  const match = raw.match(/^(?:[rRuUbB]*)(["'])([\s\S]*)\1$/);
  if (!match) {
    return "";
  }
  const quote = match[1];
  return match[2].replace(/\\(.)/g, (_whole, escaped) => {
    if (escaped === "n") {
      return "\n";
    }
    if (escaped === "r") {
      return "\r";
    }
    if (escaped === "t") {
      return "\t";
    }
    if (escaped === quote || escaped === "\\") {
      return escaped;
    }
    return `\\${escaped}`;
  });
}

function promptForCall(node, code) {
  const argumentList = children(node).find(({ name }) => name === "ArgList");
  const promptNode = argumentList
    ? children(argumentList).find(({ name }) => name === "String")
    : null;
  return promptNode
    ? decodePrompt(code.slice(promptNode.from, promptNode.to))
    : "";
}

function safeAssignmentName(node, code) {
  let ancestor = node.parent;
  while (ancestor && ancestor.name !== "AssignStatement") {
    ancestor = ancestor.parent;
  }
  if (!ancestor) {
    return "";
  }
  const assignmentChildren = children(ancestor);
  const assignIndex = assignmentChildren.findIndex(
    ({ name }) => name === "AssignOp",
  );
  const targets = assignmentChildren.slice(0, assignIndex);
  const target = targets[0];
  if (
    targets.length !== 1 ||
    target?.name !== "VariableName" ||
    target.to > node.from ||
    !/^[A-Za-z_]\w*$/.test(code.slice(target.from, target.to))
  ) {
    return "";
  }
  return code.slice(target.from, target.to);
}

function humanizeName(name) {
  const words = name.split("_").filter(Boolean).join(" ").toLowerCase();
  return words ? `${words[0].toUpperCase()}${words.slice(1)}` : "";
}

function labelFromPrompt(prompt) {
  const text = prompt
    .trim()
    .replace(/[?:.!]+$/u, "")
    .trim();
  return text ? `${text[0].toUpperCase()}${text.slice(1)}` : "";
}

function collectInputCalls(code) {
  const tree = pythonLanguage.parser.parse(code);
  const calls = [];
  const cursor = tree.cursor();

  function visit() {
    const node = cursor.node;
    if (
      node.name === "CallExpression" &&
      directCallName(node, code) === "input"
    ) {
      calls.push(node);
    }
    if (cursor.firstChild()) {
      do {
        visit();
      } while (cursor.nextSibling());
      cursor.parent();
    }
  }

  visit();
  return calls.sort((left, right) => left.from - right.from);
}

export function describeInputRequests(code, count) {
  if (!Number.isInteger(count) || count < 0 || count > MAX_INPUT_VALUES) {
    throw new TypeError(
      `count must be an integer between 0 and ${MAX_INPUT_VALUES}`,
    );
  }
  const source = typeof code === "string" ? code : "";
  const calls = collectInputCalls(source);
  return Array.from({ length: count }, (_, index) => {
    const call = calls[index];
    const prompt = call ? promptForCall(call, source) : "";
    const name = call ? safeAssignmentName(call, source) : "";
    return {
      label:
        humanizeName(name) || labelFromPrompt(prompt) || `Answer ${index + 1}`,
      prompt,
    };
  });
}
