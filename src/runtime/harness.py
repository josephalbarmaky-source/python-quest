
import ast as _pq_ast
import builtins as _pq_builtins
import io as _pq_io
import json as _pq_json
import math as _pq_math
import os as _pq_os
import random as _pq_random
import re as _pq_re
import shutil as _pq_shutil
import time as _pq_time
import tokenize as _pq_tokenize
import traceback as _pq_traceback
import types as _pq_types

_PQ_FUTURE_MESSAGE = (
    "That tool appears later on the trail. "
    "Solve this mission with the ideas unlocked so far."
)
_PQ_UNSAFE_MESSAGE = (
    "That capability is unavailable in Trailcraft. "
    "Use only the tools introduced on the trail."
)
_PQ_SYNTAX_MESSAGES = {
    "SyntaxError": "Python could not read this line. Check punctuation, quotes, and colons.",
    "IndentationError": "Python uses indentation to group code. Align this block with four spaces.",
}
_PQ_ALLOWED_MODULES = {"math", "random", "statistics"}
_PQ_DISALLOWED_NAMES = {
    "eval", "exec", "compile", "globals", "locals", "vars", "getattr",
    "setattr", "delattr", "breakpoint", "help", "__import__",
}
# Output grading accepts any technique, so the taught-so-far policy no longer
# screens the source. These rules keep the same safety boundary without it.
_PQ_OUTPUT_MODULES = _PQ_ALLOWED_MODULES | {
    "collections", "csv", "dataclasses", "datetime", "decimal", "fractions",
    "functools", "itertools", "json", "re", "string", "textwrap", "typing",
}
_PQ_OUTPUT_IMPORT_MESSAGE = (
    "This module is not available here. Tools such as math, random, "
    "statistics and collections are."
)
_PQ_OUTPUT_UNSAFE_MESSAGE = (
    "Trailcraft blocks this tool to keep the page safe. "
    "Try solving the task another way."
)
_PQ_INTROSPECTION_NAMES = {
    "gi_frame", "gi_code", "gi_yieldfrom", "cr_frame", "cr_code", "cr_await",
    "ag_frame", "ag_code", "ag_await", "tb_frame", "tb_next", "f_back",
    "f_builtins", "f_code", "f_globals", "f_locals", "mro",
}
_PQ_PUBLIC_DUNDERS = {
    "__init__", "__str__", "__repr__", "__len__", "__eq__", "__lt__",
    "__add__", "__contains__", "__name__",
}
_PQ_OUTPUT_BUILTINS = (
    "abs", "all", "any", "bool", "chr", "dict", "divmod", "enumerate",
    "filter", "float", "format", "frozenset", "int", "isinstance", "iter",
    "len", "list", "map", "max", "min", "next", "object", "ord", "pow",
    "property", "range", "repr", "reversed", "round", "set", "sorted", "str",
    "sum", "super", "tuple", "type", "zip", "__build_class__",
    "Exception", "ArithmeticError", "AssertionError", "AttributeError",
    "EOFError", "FileNotFoundError", "ImportError", "IndexError", "KeyError",
    "LookupError", "NameError", "OSError", "OverflowError", "RuntimeError",
    "StopIteration", "TypeError", "ValueError", "ZeroDivisionError",
)
_PQ_OUTPUT_ASSERTIONS = {"stdoutExact", "stdoutNumeric", "fileExact"}
_PQ_OPERATOR_NODES = (
    _pq_ast.Add, _pq_ast.Sub, _pq_ast.Mult, _pq_ast.Div,
    _pq_ast.Mod, _pq_ast.FloorDiv, _pq_ast.Pow,
    _pq_ast.UAdd, _pq_ast.USub, _pq_ast.Not,
    _pq_ast.And, _pq_ast.Or,
    _pq_ast.Eq, _pq_ast.NotEq, _pq_ast.Lt, _pq_ast.LtE,
    _pq_ast.Gt, _pq_ast.GtE, _pq_ast.In, _pq_ast.NotIn,
)
_PQ_CONTEXT_NODES = (
    _pq_ast.Module, _pq_ast.Load, _pq_ast.Store, _pq_ast.Del,
    _pq_ast.alias, _pq_ast.arg, _pq_ast.arguments, _pq_ast.withitem,
) + _PQ_OPERATOR_NODES


def _pq_location(node):
    line = getattr(node, "lineno", 1)
    column = getattr(node, "col_offset", 0) + 1
    return line, column


def _pq_failure(code, feedback_key, message, node=None, error_type="PolicyError"):
    line, column = _pq_location(node)
    return {
        "ok": False,
        "failureCode": code,
        "feedbackKey": feedback_key,
        "error": {
            "type": error_type,
            "message": message,
            "traceback": f"Line {line}, column {column}",
        },
    }


def _pq_safe_path(path):
    if not isinstance(path, str) or not path:
        return False
    if "\x00" in path or "\\" in path or path.startswith("/"):
        return False
    if _pq_re.match(r"^[A-Za-z]:", path):
        return False
    parts = path.split("/")
    return all(part not in {"", ".", ".."} for part in parts)


def _pq_safe_number_format(spec):
    if not isinstance(spec, str):
        return False
    match = _pq_re.fullmatch(r"[+ -]?(0?[0-9]{1,2})?(?:\.([0-9]{1,2}))?[fFeEgG%]", spec)
    return bool(
        match
        and int(match.group(1) or 0) <= 80
        and int(match.group(2) or 0) <= 12
    )


def _pq_parent_map(tree):
    parents = {}
    for parent in _pq_ast.walk(tree):
        for child in _pq_ast.iter_child_nodes(parent):
            parents[child] = parent
    return parents


def _pq_dotted(node):
    if isinstance(node, _pq_ast.Name):
        return node.id
    if isinstance(node, _pq_ast.Attribute):
        base = _pq_dotted(node.value)
        return f"{base}.{node.attr}" if base else None
    return None


def _pq_target_text(node):
    if isinstance(node, _pq_ast.Name):
        return node.id
    if isinstance(node, _pq_ast.Attribute):
        return _pq_dotted(node)
    if isinstance(node, _pq_ast.Subscript):
        base = _pq_target_text(node.value)
        if isinstance(node.slice, _pq_ast.Constant):
            index = _pq_json.dumps(node.slice.value)
        elif (
            isinstance(node.slice, _pq_ast.UnaryOp)
            and isinstance(node.slice.op, _pq_ast.USub)
            and isinstance(node.slice.operand, _pq_ast.Constant)
        ):
            index = f"-{node.slice.operand.value}"
        elif isinstance(node.slice, _pq_ast.Name):
            index = node.slice.id
        else:
            return None
        return f"{base}[{index}]" if base else None
    if isinstance(node, (_pq_ast.Tuple, _pq_ast.List)):
        parts = [_pq_target_text(item) for item in node.elts]
        return ", ".join(parts) if all(parts) else None
    return None


def _pq_call_parts(node):
    if not isinstance(node, _pq_ast.Call):
        return None, None
    if isinstance(node.func, _pq_ast.Name):
        return None, node.func.id
    if isinstance(node.func, _pq_ast.Attribute):
        return _pq_dotted(node.func.value), node.func.attr
    return None, None


def _pq_call_matches(node, name, receiver_marker=False, receiver=None, arg_count=None):
    actual_receiver, actual_name = _pq_call_parts(node)
    if actual_name != name:
        return False
    if receiver_marker and actual_receiver != receiver:
        return False
    return arg_count is None or len(node.args) == arg_count


def _pq_op_name(node):
    if isinstance(node, (_pq_ast.BinOp, _pq_ast.UnaryOp, _pq_ast.AugAssign, _pq_ast.BoolOp)):
        return type(node.op).__name__
    if isinstance(node, _pq_ast.Compare) and node.ops:
        return type(node.ops[0]).__name__
    return None


def _pq_scope_nodes(tree, matcher):
    if matcher.get("scope") == "function":
        function = _pq_find_function(tree, matcher.get("function"))
        return list(_pq_walk_scope(function)) if function else []
    return list(_pq_walk_scope(tree))


def _pq_walk_scope(root):
    if root is None:
        return
    stack = [root]
    while stack:
        node = stack.pop()
        yield node
        children = list(_pq_ast.iter_child_nodes(node))
        if node is not root and isinstance(node, (_pq_ast.FunctionDef, _pq_ast.ClassDef)):
            continue
        stack.extend(reversed(children))


def _pq_find_function(tree, name):
    for node in _pq_ast.walk(tree):
        if isinstance(node, _pq_ast.FunctionDef) and node.name == name:
            return node
    return None


def _pq_find_class(tree, name):
    for node in _pq_ast.walk(tree):
        if isinstance(node, _pq_ast.ClassDef) and node.name == name:
            return node
    return None


def _pq_expr_template(node):
    if isinstance(node, _pq_ast.Name):
        return node.id
    if isinstance(node, _pq_ast.Attribute):
        return _pq_dotted(node)
    if isinstance(node, _pq_ast.Subscript):
        return _pq_target_text(node)
    if isinstance(node, _pq_ast.Constant):
        return str(node.value)
    if isinstance(node, _pq_ast.UnaryOp) and isinstance(node.op, _pq_ast.USub):
        return f"-{_pq_expr_template(node.operand)}"
    if isinstance(node, _pq_ast.BinOp):
        symbols = {
            "Add": "+", "Sub": "-", "Mult": "*", "Div": "/",
        }
        symbol = symbols.get(type(node.op).__name__)
        if symbol:
            return f"{_pq_expr_template(node.left)} {symbol} {_pq_expr_template(node.right)}"
    if isinstance(node, _pq_ast.Call):
        receiver, name = _pq_call_parts(node)
        prefix = f"{receiver}." if receiver else ""
        args = ", ".join(_pq_expr_template(arg) for arg in node.args)
        return f"{prefix}{name}({args})"
    return None


def _pq_joined_template(node):
    if not isinstance(node, _pq_ast.JoinedStr):
        return None
    parts = []
    for value in node.values:
        if isinstance(value, _pq_ast.Constant) and isinstance(value.value, str):
            parts.append(value.value)
        elif isinstance(value, _pq_ast.FormattedValue):
            expression = _pq_expr_template(value.value)
            if expression is None:
                return None
            parts.append("{" + expression + "}")
        else:
            return None
    return "".join(parts)


def _pq_descriptor_matches(node, descriptor):
    kind = descriptor.get("kind")
    if kind == "literal":
        return isinstance(node, _pq_ast.Constant) and node.value == descriptor.get("value")
    if kind in {"name", "parameter"}:
        return isinstance(node, _pq_ast.Name) and node.id == descriptor.get("name")
    if kind == "len":
        return (
            isinstance(node, _pq_ast.Call)
            and _pq_call_matches(node, "len", arg_count=1)
            and isinstance(node.args[0], _pq_ast.Name)
            and node.args[0].id == descriptor.get("name")
        )
    if kind == "binOp":
        return (
            isinstance(node, _pq_ast.BinOp)
            and type(node.op).__name__ == descriptor.get("operator")
            and _pq_descriptor_matches(node.left, descriptor.get("left", {}))
            and _pq_descriptor_matches(node.right, descriptor.get("right", {}))
        )
    if kind == "call":
        receiver, name = _pq_call_parts(node)
        expected_receiver = descriptor.get("receiver")
        arguments = descriptor.get("arguments", [])
        return (
            isinstance(node, _pq_ast.Call)
            and receiver == expected_receiver
            and name == descriptor.get("name")
            and len(node.args) == len(arguments)
            and all(
                _pq_descriptor_matches(argument, expected)
                for argument, expected in zip(node.args, arguments)
            )
        )
    return False


class _PQPolicy:
    def __init__(
        self,
        tree,
        permitted,
        allowed_imports,
        file_access,
        source="",
        source_features=None,
    ):
        self.tree = tree
        # Atomic source features, when supplied, replace the legacy numbered
        # ladder entirely. The legacy checks below still run for courses that
        # do not provide them (v2), so the ceiling is parked out of reach.
        self.permitted = permitted if source_features is None else 10**9
        self.allowed_imports = set(allowed_imports)
        self.file_access = file_access
        self.source = source
        self.source_features = (
            None if source_features is None else set(source_features)
        )
        self.parents = _pq_parent_map(tree)
        self.functions = set()
        self.classes = set()
        self.instance_methods = set()
        self.imported_modules = set()
        self.imported_names = set()
        self.types = {}
        self.bindings = {}
        self.file_handles = set()
        self._collect()

    def _is_elif(self, node):
        parent = self.parents.get(node)
        return (
            isinstance(parent, _pq_ast.If)
            and len(parent.orelse) == 1
            and parent.orelse[0] is node
            and parent.col_offset == node.col_offset
        )

    def _source_tokens(self):
        try:
            return list(
                _pq_tokenize.generate_tokens(
                    _pq_io.StringIO(self.source).readline
                )
            )
        except (_pq_tokenize.TokenError, IndentationError):
            return []

    def _check_source_features(self):
        if self.source_features is None:
            return None
        tokens = self._source_tokens()
        for token in tokens:
            if (
                token.type == _pq_tokenize.COMMENT
                and "C_COMMENT" not in self.source_features
            ):
                return self._future(self.tree)
            if (
                token.type == _pq_tokenize.STRING
                and "\\n" in token.string
                and "C_NEWLINE_ESCAPE" not in self.source_features
            ):
                return self._future(self.tree)

        significant = [
            token
            for token in tokens
            if token.type
            not in {
                _pq_tokenize.ENCODING,
                _pq_tokenize.COMMENT,
                _pq_tokenize.NL,
                _pq_tokenize.NEWLINE,
                _pq_tokenize.INDENT,
                _pq_tokenize.DEDENT,
                _pq_tokenize.ENDMARKER,
            }
        ]
        for index, token in enumerate(significant):
            if token.type != _pq_tokenize.OP or token.string != "(":
                continue
            previous = significant[index - 1] if index else None
            is_call_or_heading = previous and (
                previous.type == _pq_tokenize.NAME
                or (
                    previous.type == _pq_tokenize.OP
                    and previous.string in {")", "]"}
                )
            )
            if (
                not is_call_or_heading
                and "C_MULT_DIV_GROUP" not in self.source_features
            ):
                return self._future(self.tree)
        return None

    def _collect(self):
        for node in _pq_ast.walk(self.tree):
            if isinstance(node, _pq_ast.FunctionDef):
                parent = self.parents.get(node)
                if isinstance(parent, _pq_ast.ClassDef):
                    self.instance_methods.add(node.name)
                else:
                    self.functions.add(node.name)
                self.bindings.setdefault(node.name, []).append(
                    (
                        self._source_end_position(node),
                        self._binding_scope(parent),
                        None,
                    )
                )
                positional = list(node.args.posonlyargs) + list(
                    node.args.args
                )
                if (
                    isinstance(parent, _pq_ast.ClassDef)
                    and positional
                    and positional[0].arg == "self"
                ):
                    positional = positional[1:]
                body_line, body_column = self._source_position(node.body[0])
                parameter_position = (body_line, body_column - 1)
                for parameter in positional:
                    self.bindings.setdefault(parameter.arg, []).append(
                        (
                            parameter_position,
                            node,
                            None,
                        )
                    )
            elif isinstance(node, _pq_ast.ClassDef):
                self.classes.add(node.name)
                parent = self.parents.get(node)
                self.bindings.setdefault(node.name, []).append(
                    (
                        self._source_end_position(node),
                        self._binding_scope(parent),
                        node,
                    )
                )
            elif isinstance(node, _pq_ast.Import):
                for alias in node.names:
                    bound_name = alias.asname or alias.name
                    self.imported_modules.add(bound_name)
                    self.bindings.setdefault(bound_name, []).append(
                        (
                            self._source_end_position(node),
                            self._binding_scope(node),
                            None,
                        )
                    )
            elif isinstance(node, _pq_ast.ImportFrom):
                for alias in node.names:
                    bound_name = alias.asname or alias.name
                    self.imported_names.add(bound_name)
                    self.bindings.setdefault(bound_name, []).append(
                        (
                            self._source_end_position(node),
                            self._binding_scope(node),
                            None,
                        )
                    )
            elif isinstance(node, _pq_ast.Assign):
                inferred = self._infer_type(node.value)
                if inferred:
                    for target in node.targets:
                        text = _pq_target_text(target)
                        if text:
                            self.types[text] = inferred
                if (
                    len(node.targets) == 1
                    and isinstance(node.targets[0], _pq_ast.Name)
                ):
                    self.bindings.setdefault(node.targets[0].id, []).append(
                        (
                            self._source_end_position(node.value),
                            self._binding_scope(node),
                            node.value,
                        )
                    )
                elif (
                    len(node.targets) == 1
                    and isinstance(
                        node.targets[0], (_pq_ast.Tuple, _pq_ast.List)
                    )
                ):
                    self._record_unknown_target(
                        node.targets[0], node, node.value
                    )
            elif isinstance(node, _pq_ast.For):
                self._record_unknown_target(node.target, node, node.iter)
            elif isinstance(node, _pq_ast.With):
                for item in node.items:
                    if (
                        isinstance(item.context_expr, _pq_ast.Call)
                        and _pq_call_matches(item.context_expr, "open")
                        and isinstance(item.optional_vars, _pq_ast.Name)
                    ):
                        self.file_handles.add(item.optional_vars.id)
                        self.types[item.optional_vars.id] = "textFile"
                        self.bindings.setdefault(
                            item.optional_vars.id, []
                        ).append(
                            (
                                self._source_end_position(item.context_expr),
                                self._binding_scope(node),
                                item.context_expr,
                            )
                        )

    def _record_unknown_target(self, target, statement, activation):
        if isinstance(target, _pq_ast.Name):
            self.bindings.setdefault(target.id, []).append(
                (
                    self._source_end_position(activation),
                    self._binding_scope(statement),
                    None,
                )
            )
        elif isinstance(target, (_pq_ast.Tuple, _pq_ast.List)):
            for item in target.elts:
                self._record_unknown_target(item, statement, activation)

    def _source_position(self, node):
        return (
            getattr(node, "lineno", 0),
            getattr(node, "col_offset", -1),
        )

    def _source_end_position(self, node):
        return (
            getattr(node, "end_lineno", getattr(node, "lineno", 0)),
            getattr(node, "end_col_offset", getattr(node, "col_offset", -1)),
        )

    def _binding_scope(self, node):
        parent = node
        while parent is not None:
            if isinstance(parent, (_pq_ast.FunctionDef, _pq_ast.ClassDef)):
                return parent
            parent = self.parents.get(parent)
        return self.tree

    def _binding_lookup_scope(self, node):
        scope = self._binding_scope(node)
        if not isinstance(scope, _pq_ast.FunctionDef):
            return scope
        child = node
        parent = self.parents.get(child)
        while parent is not None and parent is not scope:
            child = parent
            parent = self.parents.get(parent)
        if parent is scope and child not in scope.body:
            return self._binding_scope(self.parents.get(scope))
        return scope

    def _is_nested_function_signature(self, node):
        scope = self._binding_scope(node)
        lookup_scope = self._binding_lookup_scope(node)
        # Approved curriculum has no nested functions or annotations. Fail
        # closed here instead of guessing when an enclosing function is called.
        return (
            isinstance(scope, _pq_ast.FunctionDef)
            and lookup_scope is not scope
            and isinstance(lookup_scope, _pq_ast.FunctionDef)
        )

    def _binding_scope_chain(self, scope):
        while scope is not None:
            yield scope
            if scope is self.tree:
                return
            parent = self.parents.get(scope)
            if isinstance(scope, _pq_ast.FunctionDef):
                while isinstance(parent, _pq_ast.ClassDef):
                    parent = self.parents.get(parent)
            while parent is not None and not isinstance(
                parent, (_pq_ast.FunctionDef, _pq_ast.ClassDef)
            ):
                parent = self.parents.get(parent)
            scope = parent if parent is not None else self.tree

    def _latest_binding(self, name, position, scope):
        entries = self.bindings.get(name, [])
        deferred_outer_scope = isinstance(scope, _pq_ast.FunctionDef)
        for candidate_scope in self._binding_scope_chain(scope):
            candidates = [
                entry
                for entry in entries
                if entry[1] is candidate_scope
                and (
                    deferred_outer_scope and candidate_scope is not scope
                    or entry[0] < position
                )
            ]
            if candidates:
                return max(candidates, key=lambda entry: entry[0])
        return None

    def _latest_local_binding(self, name, position, scope):
        candidates = [
            entry
            for entry in self.bindings.get(name, [])
            if entry[1] is scope and entry[0] < position
        ]
        return max(candidates, key=lambda entry: entry[0]) if candidates else None

    def _is_learner_self(self, node):
        parent = self.parents.get(node)
        while parent is not None and not isinstance(
            parent, (_pq_ast.FunctionDef, _pq_ast.ClassDef)
        ):
            parent = self.parents.get(parent)
        if not isinstance(parent, _pq_ast.FunctionDef):
            return False
        if not isinstance(self.parents.get(parent), _pq_ast.ClassDef):
            return False
        positional = list(parent.args.posonlyargs) + list(parent.args.args)
        return bool(
            positional
            and positional[0].arg == "self"
            and self._binding_lookup_scope(node) is parent
        )

    def _atomic_type(self, node, position=None, scope=None, seen=None):
        if seen is None:
            seen = set()
        if position is None:
            position = self._source_position(node)
        if scope is None:
            scope = self._binding_lookup_scope(node)
        if isinstance(node, _pq_ast.List):
            return "list"
        if isinstance(node, _pq_ast.Dict):
            return "dict"
        if isinstance(node, _pq_ast.ClassDef):
            return "learnerClass"
        if isinstance(node, _pq_ast.Call):
            receiver, name = _pq_call_parts(node)
            if receiver is None and name == "open":
                return "textFile"
            if receiver is None and name == "str":
                return "str"
            if (
                receiver is None
                and isinstance(node.func, _pq_ast.Name)
                and self._atomic_type(
                    node.func, position, scope, seen
                ) == "learnerClass"
            ):
                return "learnerInstance"
            return None
        if isinstance(node, _pq_ast.Constant) and isinstance(node.value, str):
            return "str"
        if not isinstance(node, _pq_ast.Name):
            return None
        key = (node.id, position, scope)
        if key in seen:
            return None
        if node.id == "self":
            if not self._is_learner_self(node):
                return None
            binding = self._latest_local_binding(node.id, position, scope)
        else:
            binding = self._latest_binding(node.id, position, scope)
        if binding is not None:
            binding_position, binding_scope, value = binding
            return self._atomic_type(
                value,
                binding_position,
                binding_scope,
                seen | {key},
            )
        if node.id == "self":
            return "learnerInstance"
        return None

    def _infer_type(self, node):
        if isinstance(node, _pq_ast.List):
            return "list"
        if isinstance(node, _pq_ast.Dict):
            return "dict"
        if isinstance(node, _pq_ast.Tuple):
            return "tuple"
        if isinstance(node, _pq_ast.Set):
            return "set"
        if isinstance(node, _pq_ast.Call):
            _, name = _pq_call_parts(node)
            if name in self.classes:
                return "instance"
        return None

    def _future(self, node):
        return _pq_failure(
            "future_concept", "future_concept", _PQ_FUTURE_MESSAGE, node
        )

    def _unsafe(self, node):
        return _pq_failure(
            "unsafe_capability", "unsafe_capability", _PQ_UNSAFE_MESSAGE, node
        )

    def global_policy(self):
        for node in _pq_ast.walk(self.tree):
            if isinstance(node, (_pq_ast.Import, _pq_ast.ImportFrom)):
                module = node.module if isinstance(node, _pq_ast.ImportFrom) else None
                names = [alias.name for alias in node.names]
                modules = [module] if module else names
                if any(
                    not module_name
                    or module_name.split(".")[0] not in _PQ_ALLOWED_MODULES
                    for module_name in modules
                ):
                    return self._unsafe(node)
            if isinstance(node, _pq_ast.Call):
                _, name = _pq_call_parts(node)
                if name in _PQ_DISALLOWED_NAMES:
                    return self._unsafe(node)
                if name == "open" and node.args:
                    path = node.args[0]
                    if (
                        isinstance(path, _pq_ast.Constant)
                        and isinstance(path.value, str)
                        and not _pq_safe_path(path.value)
                    ):
                        return self._unsafe(path)
            if isinstance(node, _pq_ast.Name):
                if node.id in _PQ_DISALLOWED_NAMES:
                    return self._unsafe(node)
                if node.id.startswith("__") and node.id != "__name__":
                    return self._unsafe(node)
            if isinstance(node, _pq_ast.Attribute):
                if node.attr.startswith("_"):
                    return self._unsafe(node)
            if isinstance(node, (_pq_ast.FunctionDef, _pq_ast.ClassDef)):
                if node.name.startswith("__") and node.name != "__init__":
                    return self._unsafe(node)
        return None

    def output_policy(self):
        for node in _pq_ast.walk(self.tree):
            if isinstance(node, (_pq_ast.Import, _pq_ast.ImportFrom)):
                modules = (
                    [node.module] if isinstance(node, _pq_ast.ImportFrom)
                    else [alias.name for alias in node.names]
                )
                if (
                    getattr(node, "level", 0)
                    or any(name not in _PQ_OUTPUT_MODULES for name in modules)
                    or any(alias.name.startswith("_") for alias in node.names)
                ):
                    return _pq_failure(
                        "unsafe_capability", "import_unavailable",
                        _PQ_OUTPUT_IMPORT_MESSAGE, node,
                    )
            names = []
            if isinstance(node, _pq_ast.Attribute):
                names = [node.attr]
            elif isinstance(node, _pq_ast.Name):
                names = [node.id]
                if node.id in _PQ_DISALLOWED_NAMES:
                    return _pq_failure(
                        "unsafe_capability", "tool_unavailable",
                        _PQ_OUTPUT_UNSAFE_MESSAGE, node,
                    )
            elif isinstance(
                node,
                (_pq_ast.FunctionDef, _pq_ast.AsyncFunctionDef, _pq_ast.ClassDef),
            ):
                names = [node.name]
            elif isinstance(node, _pq_ast.MatchClass):
                names = node.kwd_attrs
            for name in names:
                if name in _PQ_INTROSPECTION_NAMES or (
                    name.startswith("__") and name not in _PQ_PUBLIC_DUNDERS
                ):
                    return _pq_failure(
                        "unsafe_capability", "tool_unavailable",
                        _PQ_OUTPUT_UNSAFE_MESSAGE, node,
                    )
        return None

    def concept_policy(self):
        failure = self._check_source_features()
        if failure:
            return failure
        if self.source_features is not None:
            for node in _pq_ast.walk(self.tree):
                failure = self._check_atomic_feature(node)
                if failure:
                    return failure
        for node in _pq_ast.walk(self.tree):
            failure = self._check_node(node)
            if failure:
                return failure
        return None

    def _atomic_future(self, node, feature):
        return None if feature in self.source_features else self._future(node)

    def _check_atomic_feature(self, node):
        if isinstance(node, _pq_ast.Constant):
            if isinstance(node.value, bool):
                return self._atomic_future(node, "C_BOOLEAN_LITERAL")
            if isinstance(node.value, float):
                return self._atomic_future(node, "C_DECIMAL_LITERAL")
            if isinstance(node.value, str):
                return self._atomic_future(node, "C_STRING_LITERAL")
            if isinstance(node.value, int) and not isinstance(node.value, bool):
                return self._atomic_future(node, "C_INTEGER_LITERAL")
            return None
        if isinstance(node, _pq_ast.Name):
            parent = self.parents.get(node)
            if (
                isinstance(parent, _pq_ast.Call) and parent.func is node
            ) or node.id == "__name__" or node.id in self.imported_modules or node.id in self.imported_names:
                return None
            named_features = {
                "self": "C_SELF",
                "ZeroDivisionError": "C_ZERO_DIVISION_ERROR",
                "ValueError": "C_VALUE_ERROR",
            }
            return self._atomic_future(
                node, named_features.get(node.id, "C_NAME")
            )
        if isinstance(node, _pq_ast.Assign):
            target = node.targets[0] if len(node.targets) == 1 else None
            if isinstance(target, _pq_ast.Name):
                return self._atomic_future(node, "C_ASSIGNMENT")
            if isinstance(target, _pq_ast.Tuple):
                return self._atomic_future(node, "C_TUPLE_UNPACK")
            if isinstance(target, _pq_ast.List):
                return self._unsafe(node)
            if isinstance(target, _pq_ast.Subscript):
                feature = (
                    "C_LIST_UPDATE"
                    if self._atomic_type(target.value) == "list"
                    else "C_DICT_UPDATE"
                )
                return self._atomic_future(node, feature)
            if isinstance(target, _pq_ast.Attribute):
                return self._atomic_future(node, "C_PUBLIC_ATTRIBUTE")
            return None
        if isinstance(node, _pq_ast.AugAssign):
            feature = {
                _pq_ast.Name: "C_NAME_AUG_ASSIGN",
                _pq_ast.Subscript: "C_DICT_UPDATE",
                _pq_ast.Attribute: "C_ATTRIBUTE_AUG_ASSIGN",
            }.get(type(node.target))
            return self._atomic_future(node, feature) if feature else None
        if isinstance(node, _pq_ast.FormattedValue) and node.format_spec is not None:
            failure = self._atomic_future(node, "C_NUMBER_FORMAT")
            if failure:
                return failure
        if isinstance(node, (_pq_ast.JoinedStr, _pq_ast.FormattedValue)):
            return self._atomic_future(node, "C_F_STRING")
        if isinstance(node, (_pq_ast.BinOp, _pq_ast.UnaryOp)):
            operator = type(node.op).__name__
            if operator in {"Add", "Sub", "UAdd", "USub"}:
                return self._atomic_future(node, "C_ADD_SUB")
            if operator in {"Mult", "Div"}:
                return self._atomic_future(node, "C_MULT_DIV_GROUP")
            feature = {
                "Mod": "C_MODULO", "FloorDiv": "C_FLOOR_DIVISION",
                "Pow": "C_POWER", "Not": "C_BOOLEAN_NOT",
            }.get(operator)
            if feature:
                return self._atomic_future(node, feature)
            return None
        if isinstance(node, _pq_ast.BoolOp):
            feature = {
                "And": "C_BOOLEAN_AND",
                "Or": "C_BOOLEAN_OR",
            }.get(type(node.op).__name__)
            return self._atomic_future(node, feature) if feature else self._unsafe(node)
        if isinstance(node, _pq_ast.Compare):
            feature_by_operator = {
                "Eq": "C_EQUALITY",
                "NotEq": "C_EQUALITY",
                "Lt": "C_ORDERING",
                "LtE": "C_ORDERING",
                "Gt": "C_ORDERING",
                "GtE": "C_ORDERING",
                "In": "C_MEMBERSHIP",
                "NotIn": "C_MEMBERSHIP",
            }
            for operator in node.ops:
                feature = feature_by_operator.get(type(operator).__name__)
                if feature and feature not in self.source_features:
                    return self._future(node)
            return None
        if isinstance(node, _pq_ast.If):
            if self._is_elif(node) and "C_ELIF" not in self.source_features:
                return self._future(node)
            return self._atomic_future(node, "C_IF_ELSE")
        if isinstance(node, _pq_ast.While):
            return self._atomic_future(node, "C_WHILE_LOOP")
        if isinstance(node, _pq_ast.For):
            failure = self._atomic_future(node, "C_FOR_LOOP")
            if failure:
                return failure
            if isinstance(node.target, _pq_ast.Tuple):
                failure = self._atomic_future(
                    node.target, "C_TUPLE_UNPACK"
                )
            elif isinstance(node.target, _pq_ast.List):
                return self._unsafe(node.target)
            if failure:
                return failure
            iterable_features = {
                "list": "F_LIST_ITERATION",
                "dict": "C_DICT_ITERATION",
                "textFile": "C_FILE_ITERATION",
            }
            feature = iterable_features.get(self._atomic_type(node.iter))
            if feature:
                return self._atomic_future(node.iter, feature)
            return None
        if isinstance(node, _pq_ast.List):
            return (
                self._unsafe(node)
                if isinstance(node.ctx, _pq_ast.Store)
                else self._atomic_future(node, "C_LIST_LITERAL")
            )
        if isinstance(node, _pq_ast.Dict):
            return self._atomic_future(node, "C_DICT_LITERAL")
        if isinstance(node, _pq_ast.Tuple):
            feature = (
                "C_TUPLE_UNPACK"
                if isinstance(node.ctx, _pq_ast.Store)
                else "C_TUPLE_LITERAL"
            )
            return self._atomic_future(node, feature)
        if isinstance(node, _pq_ast.Set):
            return self._atomic_future(node, "C_SET_LITERAL")
        if isinstance(node, _pq_ast.Subscript):
            if isinstance(node.ctx, _pq_ast.Store):
                feature = (
                    "C_LIST_UPDATE"
                    if self._atomic_type(node.value) == "list"
                    else "C_DICT_UPDATE"
                )
                return self._atomic_future(node, feature)
            feature = (
                "C_DICT_LOOKUP"
                if self._atomic_type(node.value) == "dict"
                else "C_LIST_INDEX"
            )
            return self._atomic_future(node, feature)
        if isinstance(node, _pq_ast.FunctionDef):
            parent = self.parents.get(node)
            if isinstance(parent, _pq_ast.ClassDef):
                feature = (
                    "C_INIT"
                    if node.name == "__init__"
                    else "C_INSTANCE_METHOD"
                )
            else:
                feature = "C_FUNCTION"
            failure = self._atomic_future(node, feature)
            if failure:
                return failure
            positional = list(node.args.args)
            if isinstance(parent, _pq_ast.ClassDef):
                non_self = (
                    positional[1:]
                    if positional and positional[0].arg == "self"
                    else positional
                )
                parameter_feature = (
                    "C_PUBLIC_ATTRIBUTE"
                    if node.name == "__init__"
                    else "F_INSTANCE_METHOD_PARAMETERS"
                )
                if non_self:
                    failure = self._atomic_future(node, parameter_feature)
                    if failure:
                        return failure
            elif positional:
                failure = self._atomic_future(
                    node, "C_FUNCTION_PARAMETERS"
                )
                if failure:
                    return failure
            if node.args.defaults:
                return self._atomic_future(node, "C_DEFAULT_PARAMETERS")
            return None
        if isinstance(node, _pq_ast.Return):
            parent = self.parents.get(node)
            while parent is not None and not isinstance(
                parent, (_pq_ast.FunctionDef, _pq_ast.ClassDef)
            ):
                parent = self.parents.get(parent)
            feature = (
                "F_INSTANCE_METHOD_RETURN"
                if isinstance(parent, _pq_ast.FunctionDef)
                and isinstance(self.parents.get(parent), _pq_ast.ClassDef)
                else "C_RETURN"
            )
            return self._atomic_future(node, feature)
        if isinstance(node, _pq_ast.Pass):
            return self._unsafe(node)
        if isinstance(node, (_pq_ast.Try, _pq_ast.ExceptHandler)):
            return self._atomic_future(node, "C_TRY_EXCEPT")
        if isinstance(node, _pq_ast.With):
            return self._atomic_future(node, "C_WITH_OPEN")
        if isinstance(node, _pq_ast.Import):
            if len(node.names) != 1:
                return None
            feature = {
                "math": "C_IMPORT_MODULE",
                "random": "C_RANDOM_SEED",
            }.get(node.names[0].name)
            return self._atomic_future(node, feature) if feature else None
        if isinstance(node, _pq_ast.ImportFrom):
            if node.names and node.names[0].asname:
                failure = self._atomic_future(node, "C_IMPORT_ALIAS")
                if failure:
                    return failure
            return self._atomic_future(node, "C_IMPORT_FROM_MEAN")
        if isinstance(node, _pq_ast.ClassDef):
            return self._atomic_future(node, "C_CLASS_DEF")
        if isinstance(node, _pq_ast.Attribute):
            if self._is_nested_function_signature(node):
                return self._unsafe(node)
            parent = self.parents.get(node)
            if isinstance(parent, _pq_ast.Call) and parent.func is node:
                return None
            if isinstance(node.ctx, _pq_ast.Store):
                feature = "C_PUBLIC_ATTRIBUTE"
            elif self._atomic_type(node.value) == "learnerInstance":
                feature = "F_ATTRIBUTE_READ"
            elif self._atomic_type(node.value) == "learnerClass":
                feature = "C_CLASS_DEF"
            else:
                return self._unsafe(node)
            return self._atomic_future(node, feature)
        if isinstance(node, _pq_ast.Call):
            return self._check_atomic_call(node)
        return None

    def _check_atomic_call(self, node):
        receiver, name = _pq_call_parts(node)
        if receiver is None and name == "print" and node.keywords:
            failure = self._atomic_future(node, "C_PRINT_OPTIONS")
            if failure:
                return failure
        direct = {
            "print": "C_PRINT",
            "input": "C_INPUT",
            "int": "C_INT_CONVERSION",
            "float": "C_FLOAT_CONVERSION",
            "format": "C_NUMBER_FORMAT",
            "round": "C_ROUND",
            "type": "C_TYPE",
            "str": "C_STR",
            "len": "C_LEN",
        }
        if receiver is None and name in direct:
            return self._atomic_future(node, direct[name])
        if receiver is None and name == "range":
            feature = (
                "C_RANGE_ONE_ARGUMENT"
                if len(node.args) == 1
                else "C_RANGE_MULTI_ARGUMENT"
            )
            return self._atomic_future(node, feature)
        if receiver is None and name == "open":
            item = self.parents.get(node)
            parent = self.parents.get(item)
            if not (
                isinstance(parent, _pq_ast.With)
                and len(parent.items) == 1
                and parent.items[0] is item
                and item.context_expr is node
                and isinstance(item.optional_vars, _pq_ast.Name)
            ):
                return self._unsafe(node)
            failure = self._atomic_future(node, "C_WITH_OPEN")
            if failure:
                return failure
            mode = (
                node.args[1].value
                if len(node.args) == 2
                and isinstance(node.args[1], _pq_ast.Constant)
                else "r"
            )
            if mode == "r":
                return self._atomic_future(node, "C_FILE_READ")
            if mode == "a":
                return self._atomic_future(node, "C_FILE_APPEND")
            return None
        if receiver is None and name in self.functions:
            feature = (
                "C_POSITIONAL_ARGUMENTS"
                if node.args
                else "C_NO_ARGUMENT_CALL"
            )
            return self._atomic_future(node, feature)
        if receiver is None and name in self.classes:
            failure = self._atomic_future(node, "C_CLASS_INSTANTIATION")
            if failure:
                return failure
            return (
                self._atomic_future(node, "C_INIT")
                if node.args
                else None
            )
        if receiver is None and name in self.imported_names:
            return self._atomic_future(node, "C_IMPORT_FROM_MEAN")
        method_features = {
            "upper": "C_UPPER",
            "lower": "C_LOWER",
            "append": "C_LIST_APPEND",
            "items": "C_DICT_ITEMS",
            "write": "C_FILE_WRITE",
            "read": "C_FILE_READ",
            "strip": "C_STRIP",
            "split": "C_SPLIT",
        }
        if name in method_features:
            return self._atomic_future(node, method_features[name])
        module_features = {
            ("math", "sqrt"): "C_MATH_SQRT",
            ("math", "ceil"): "C_MATH_CEIL",
            ("random", "seed"): "C_RANDOM_SEED",
            ("random", "randint"): "C_RANDOM_RANDINT",
        }
        if (receiver, name) in module_features:
            return self._atomic_future(node, module_features[(receiver, name)])
        if name in self.instance_methods:
            failure = self._atomic_future(node, "C_INSTANCE_METHOD")
            if failure:
                return failure
            if node.args:
                return self._atomic_future(
                    node, "F_INSTANCE_METHOD_PARAMETERS"
                )
        return None

    def _check_node(self, node):
        if isinstance(node, _PQ_CONTEXT_NODES):
            return None
        if isinstance(node, _pq_ast.Expr):
            return None
        if isinstance(node, _pq_ast.Constant):
            if isinstance(node.value, str):
                return None if self.permitted >= 1 else self._future(node)
            if isinstance(node.value, bool):
                return None if self.source_features is not None and "C_BOOLEAN_LITERAL" in self.source_features else self._unsafe(node)
            if isinstance(node.value, float):
                return None if self.source_features is not None and "C_DECIMAL_LITERAL" in self.source_features and _pq_math.isfinite(node.value) else self._unsafe(node)
            if node.value is None:
                return self._unsafe(node)
            if isinstance(node.value, int) and not isinstance(node.value, bool):
                return None if self.permitted >= 2 else self._future(node)
            return self._unsafe(node)
        if isinstance(node, _pq_ast.Name):
            parent = self.parents.get(node)
            if (
                isinstance(parent, _pq_ast.Call)
                and parent.func is node
            ) or node.id in {
                "ZeroDivisionError", "ValueError", "__name__",
            } or node.id in self.imported_modules or node.id in self.imported_names:
                return None
            return None if self.permitted >= 3 else self._future(node)
        if isinstance(node, _pq_ast.Assign):
            if len(node.targets) != 1:
                return self._unsafe(node)
            return self._check_assignment_target(node.targets[0], node)
        if isinstance(node, _pq_ast.AugAssign):
            operator = type(node.op).__name__
            if operator not in {"Add", "Sub"}:
                return self._unsafe(node)
            if isinstance(node.target, _pq_ast.Name):
                return None if self.permitted >= 11 else self._future(node)
            if isinstance(node.target, _pq_ast.Subscript):
                return None if self.permitted >= 22 else self._future(node)
            if isinstance(node.target, _pq_ast.Attribute):
                return None if self.permitted >= 44 else self._future(node)
            return self._unsafe(node)
        if isinstance(node, _pq_ast.JoinedStr):
            return None if self.permitted >= 4 else self._future(node)
        if isinstance(node, _pq_ast.FormattedValue):
            if node.conversion != -1:
                return self._unsafe(node)
            if node.format_spec is not None:
                values = node.format_spec.values
                if not (
                    self.source_features is not None
                    and "C_NUMBER_FORMAT" in self.source_features
                    and len(values) == 1
                    and isinstance(values[0], _pq_ast.Constant)
                    and _pq_safe_number_format(values[0].value)
                ):
                    return self._unsafe(node)
            return None if self.permitted >= 4 else self._future(node)
        if isinstance(node, _pq_ast.BinOp):
            return (
                None
                if self.permitted >= 2
                and (
                    type(node.op).__name__ in {"Add", "Sub", "Mult", "Div"}
                    or self.source_features is not None and type(node.op).__name__ in {"Mod", "FloorDiv", "Pow"}
                )
                else self._future(node)
            )
        if isinstance(node, _pq_ast.UnaryOp):
            return (
                None
                if self.permitted >= 2
                and (
                    type(node.op).__name__ in {"UAdd", "USub"}
                    or self.source_features is not None and type(node.op).__name__ == "Not"
                )
                else self._future(node)
            )
        if isinstance(node, _pq_ast.BoolOp):
            return (
                None
                if self.permitted >= 15
                and type(node.op).__name__ in {"And", "Or"}
                else self._future(node)
            )
        if isinstance(node, _pq_ast.Compare):
            for operator in node.ops:
                name = type(operator).__name__
                unlock = 24 if name in {"In", "NotIn"} else 8
                if name not in {
                    "Eq", "NotEq", "Lt", "LtE", "Gt", "GtE", "In", "NotIn",
                }:
                    return self._unsafe(node)
                if self.permitted < unlock:
                    return self._future(node)
            return None
        if isinstance(node, _pq_ast.If):
            return None if self.permitted >= 9 else self._future(node)
        if isinstance(node, _pq_ast.While):
            return None if self.permitted >= 11 else self._future(node)
        if isinstance(node, _pq_ast.For):
            if self.permitted < 12:
                return self._future(node)
            if isinstance(node.target, (_pq_ast.Tuple, _pq_ast.List)) and self.permitted < 23:
                return self._future(node.target)
            if isinstance(node.iter, _pq_ast.Name):
                iterable_type = self.types.get(node.iter.id)
                if iterable_type == "dict" and self.permitted < 22:
                    return self._future(node.iter)
                if iterable_type == "textFile" and self.permitted < 34:
                    return self._future(node.iter)
            return None
        if isinstance(node, _pq_ast.List):
            return None if self.permitted >= 16 else self._future(node)
        if isinstance(node, _pq_ast.Dict):
            return None if self.permitted >= 21 else self._future(node)
        if isinstance(node, _pq_ast.Tuple):
            return None if self.permitted >= 23 else self._future(node)
        if isinstance(node, _pq_ast.Set):
            return None if self.permitted >= 24 else self._future(node)
        if isinstance(node, _pq_ast.Subscript):
            receiver = _pq_target_text(node.value)
            unlock = 21 if self.types.get(receiver) == "dict" else 17
            return None if self.permitted >= unlock else self._future(node)
        if isinstance(node, _pq_ast.FunctionDef):
            parent = self.parents.get(node)
            if isinstance(parent, _pq_ast.ClassDef):
                unlock = 42 if node.name == "__init__" else 43
            else:
                unlock = 26
            if self.permitted < unlock:
                return self._future(node)
            arguments = node.args
            if arguments.posonlyargs or arguments.kwonlyargs or arguments.vararg or arguments.kwarg:
                return self._unsafe(node)
            if arguments.args and self.permitted < 27:
                return self._future(node)
            if arguments.defaults and self.permitted < 29:
                return self._future(node)
            if node.decorator_list or node.returns is not None:
                return self._unsafe(node)
            return None
        if isinstance(node, _pq_ast.Return):
            return None if self.permitted >= 28 else self._future(node)
        if isinstance(node, _pq_ast.Pass):
            return None if self.permitted >= 26 else self._future(node)
        if isinstance(node, _pq_ast.Try):
            if node.orelse or node.finalbody:
                return self._unsafe(node)
            return None if self.permitted >= 31 else self._future(node)
        if isinstance(node, _pq_ast.ExceptHandler):
            return None if self.permitted >= 31 else self._future(node)
        if isinstance(node, _pq_ast.With):
            return None if self.permitted >= 33 else self._future(node)
        if isinstance(node, _pq_ast.Import):
            return self._check_import(node)
        if isinstance(node, _pq_ast.ImportFrom):
            return self._check_import_from(node)
        if isinstance(node, _pq_ast.ClassDef):
            if node.bases or node.keywords or node.decorator_list:
                return self._unsafe(node)
            return None if self.permitted >= 41 else self._future(node)
        if isinstance(node, _pq_ast.Attribute):
            parent = self.parents.get(node)
            if isinstance(parent, _pq_ast.Call) and parent.func is node:
                return None
            return None if self.permitted >= 42 else self._future(node)
        if isinstance(node, _pq_ast.Call):
            return self._check_call(node)
        if isinstance(node, _pq_ast.keyword):
            parent = self.parents.get(node)
            if isinstance(parent, _pq_ast.Call) and _pq_call_parts(parent) == (None, "print"):
                return None
        return self._unsafe(node)

    def _check_assignment_target(self, target, node):
        if isinstance(target, _pq_ast.Name):
            return None if self.permitted >= 3 else self._future(node)
        if isinstance(target, (_pq_ast.Tuple, _pq_ast.List)):
            return None if self.permitted >= 23 else self._future(node)
        if isinstance(target, _pq_ast.Subscript):
            return None if self.permitted >= 22 else self._future(node)
        if isinstance(target, _pq_ast.Attribute):
            return None if self.permitted >= 42 else self._future(node)
        return self._unsafe(node)

    def _check_import(self, node):
        if len(node.names) != 1 or node.names[0].asname is not None:
            return self._unsafe(node)
        module = node.names[0].name
        unlock = {"math": 36, "random": 38}.get(module)
        if unlock is None:
            return self._unsafe(node)
        if self.permitted < unlock:
            return self._future(node)
        return None if module in self.allowed_imports else self._future(node)

    def _check_import_from(self, node):
        if (
            node.level != 0
            or node.module != "statistics"
            or len(node.names) != 1
            or node.names[0].name != "mean"
        ):
            return self._unsafe(node)
        if self.permitted < 39 or "statistics" not in self.allowed_imports:
            return self._future(node)
        return None

    def _check_call(self, node):
        receiver, name = _pq_call_parts(node)
        if receiver is None and name == "print" and self.source_features is not None:
            if any(
                keyword.arg not in {"sep", "end"}
                or not isinstance(keyword.value, _pq_ast.Constant)
                or not isinstance(keyword.value.value, str)
                for keyword in node.keywords
            ):
                return self._unsafe(node)
            return None
        if node.keywords:
            return self._unsafe(node)
        if receiver is None and name in {"float", "format", "round"}:
            if self.source_features is None:
                return self._unsafe(node)
            if name == "float":
                return None if len(node.args) == 1 else self._unsafe(node)
            if name == "round":
                return None if len(node.args) in {1, 2} else self._unsafe(node)
            if len(node.args) != 2 or not isinstance(node.args[1], _pq_ast.Constant) or not _pq_safe_number_format(node.args[1].value):
                return self._unsafe(node)
            return None
        direct = {
            "print": (1, {1}),
            "input": (6, {0, 1}),
            "int": (7, {1}),
            "type": (8, {1}),
            "str": (8, {1}),
            "len": (16, {1}),
        }
        if receiver is None and name in direct:
            unlock, counts = direct[name]
            if self.permitted < unlock:
                return self._future(node)
            return None if len(node.args) in counts else self._unsafe(node)
        if receiver is None and name == "range":
            unlock = 12 if len(node.args) == 1 else 13
            if len(node.args) not in {1, 2, 3}:
                return self._unsafe(node)
            return None if self.permitted >= unlock else self._future(node)
        if receiver is None and name == "open":
            if not self.file_access:
                return self._unsafe(node)
            if self.permitted < 33:
                return self._future(node)
            if len(node.args) not in {1, 2}:
                return self._unsafe(node)
            if len(node.args) == 2 and (
                not isinstance(node.args[1], _pq_ast.Constant)
                or node.args[1].value not in (
                    {"r", "w", "a"} if self.source_features is not None else {"r", "w"}
                )
            ):
                return self._unsafe(node)
            return None
        if receiver is None and name in self.functions:
            if self.permitted < 26:
                return self._future(node)
            if node.args and self.permitted < 27:
                return self._future(node)
            return None
        if receiver is None and name in self.classes:
            if self.permitted < 41:
                return self._future(node)
            if node.args and self.permitted < 42:
                return self._future(node)
            return None
        if receiver is None and name in self.imported_names:
            return None if self.permitted >= 39 and len(node.args) == 1 else self._future(node)
        if name in {"upper", "lower"}:
            return None if self.permitted >= 10 and not node.args else self._future(node)
        if name == "append":
            return None if self.permitted >= 18 and len(node.args) == 1 else self._future(node)
        if name == "items":
            return None if self.permitted >= 23 and not node.args else self._future(node)
        if name == "write":
            return None if self.permitted >= 33 and len(node.args) == 1 else self._future(node)
        if name == "read":
            return None if self.permitted >= 34 and not node.args else self._future(node)
        if name == "strip":
            return None if self.permitted >= 34 and not node.args else self._future(node)
        if name == "split":
            return None if self.permitted >= 90 and len(node.args) == 1 else self._future(node)
        module_calls = {
            ("math", "sqrt"): (36, 1),
            ("math", "ceil"): (37, 1),
            ("random", "seed"): (38, 1),
            ("random", "randint"): (38, 2),
        }
        if (receiver, name) in module_calls:
            unlock, count = module_calls[(receiver, name)]
            return None if self.permitted >= unlock and len(node.args) == count else self._future(node)
        constructor_call = (
            isinstance(node.func, _pq_ast.Attribute)
            and isinstance(node.func.value, _pq_ast.Call)
            and _pq_call_parts(node.func.value)[0] is None
            and _pq_call_parts(node.func.value)[1] in self.classes
        )
        if (
            (receiver is not None or constructor_call)
            and name in self.instance_methods
        ):
            return None if self.permitted >= 43 else self._future(node)
        return self._unsafe(node)


def _pq_count_bounds(count, matcher):
    minimum = matcher.get("min", 1)
    maximum = matcher.get("max")
    return count >= minimum and (maximum is None or count <= maximum)


def _pq_simple_match(tree, matcher):
    kind = matcher["kind"]
    nodes = list(_pq_ast.walk(tree))
    if kind == "node":
        count = sum(type(node).__name__ == matcher["node"] for node in nodes)
        return _pq_count_bounds(count, matcher), count
    if kind == "call":
        receiver_marker = "receiver" in matcher
        count = sum(
            _pq_call_matches(
                node,
                matcher["name"],
                receiver_marker,
                matcher.get("receiver"),
                matcher.get("argCount"),
            )
            for node in nodes
            if isinstance(node, _pq_ast.Call)
        )
        return _pq_count_bounds(count, matcher), count
    if kind == "operator":
        candidates = nodes
        if matcher.get("withinCall"):
            candidates = []
            for call in nodes:
                if (
                    isinstance(call, _pq_ast.Call)
                    and _pq_call_matches(call, matcher["withinCall"])
                ):
                    candidates.extend(_pq_ast.walk(call))
        matched = any(
            type(node).__name__ == matcher["node"]
            and _pq_op_name(node) == matcher["operator"]
            for node in candidates
        )
        return matched, int(matched)
    if kind == "assignment":
        count = 0
        for node in nodes:
            if isinstance(node, _pq_ast.Assign):
                pairs = [(target, node.value) for target in node.targets]
            elif isinstance(node, _pq_ast.AugAssign):
                pairs = [(node.target, node.value)]
            else:
                continue
            for target, value in pairs:
                if (
                    _pq_target_text(target) == matcher["target"]
                    and (
                        "valueNode" not in matcher
                        or type(value).__name__ == matcher["valueNode"]
                    )
                ):
                    count += 1
        return _pq_count_bounds(count, matcher), count
    if kind == "function":
        function = _pq_find_function(tree, matcher["name"])
        if not function:
            return False, 0
        parameters = [argument.arg for argument in function.args.args]
        defaults = function.args.defaults
        expected = matcher["defaults"]
        if isinstance(expected, int):
            defaults_match = len(defaults) == expected
        else:
            actual = [
                default.value if isinstance(default, _pq_ast.Constant) else object()
                for default in defaults
            ]
            defaults_match = actual == expected
        matched = parameters == matcher["parameters"] and defaults_match
        return matched, int(matched)
    if kind == "class":
        class_node = _pq_find_class(tree, matcher["name"])
        if not class_node:
            return False, 0
        methods = {
            node.name
            for node in class_node.body
            if isinstance(node, _pq_ast.FunctionDef)
        }
        matched = all(method in methods for method in matcher.get("methods", []))
        return matched, int(matched)
    if kind == "import":
        matched = False
        for node in nodes:
            if "name" not in matcher and isinstance(node, _pq_ast.Import):
                matched = any(
                    alias.name == matcher["module"]
                    and alias.asname == matcher.get("alias")
                    for alias in node.names
                )
            elif isinstance(node, _pq_ast.ImportFrom):
                matched = (
                    node.module == matcher["module"]
                    and any(
                        alias.name == matcher.get("name")
                        and alias.asname == matcher.get("alias")
                        for alias in node.names
                    )
                )
            if matched:
                break
        return matched, int(matched)
    return False, 0


def _pq_source_feature_match(source, matcher):
    if matcher["feature"] != "comment":
        return False, 0
    try:
        tokens = _pq_tokenize.generate_tokens(_pq_io.StringIO(source).readline)
        count = sum(token.type == _pq_tokenize.COMMENT for token in tokens)
    except (_pq_tokenize.TokenError, IndentationError):
        count = 0
    return _pq_count_bounds(count, matcher), count


def _pq_assignment_value(tree, target):
    for node in _pq_ast.walk(tree):
        if isinstance(node, _pq_ast.Assign):
            for candidate in node.targets:
                if _pq_target_text(candidate) == target:
                    return node.value, node
    return None, None


def _pq_calls(tree, name, function=None):
    root = _pq_find_function(tree, function) if function else tree
    if root is None:
        return []
    return [
        node
        for node in _pq_walk_scope(root)
        if isinstance(node, _pq_ast.Call) and _pq_call_matches(node, name)
    ]


def _pq_has_disallowed_literal(node, disallowed_values):
    if not disallowed_values:
        return False
    for candidate in _pq_ast.walk(node):
        if isinstance(candidate, _pq_ast.Constant) and candidate.value in disallowed_values:
            return True
    return False


def _pq_match_relationship(tree, matcher):
    relation = matcher["type"]
    if relation == "callsHaveArgumentNode":
        count = 0
        for call in _pq_calls(tree, matcher["call"]):
            index = matcher["argumentIndex"]
            if index >= len(call.args):
                continue
            argument = call.args[index]
            if type(argument).__name__ != matcher["node"]:
                continue
            value_type = matcher.get("valueType")
            if value_type == "string" and not (
                isinstance(argument, _pq_ast.Constant)
                and isinstance(argument.value, str)
            ):
                continue
            count += 1
        return count == matcher["count"], count
    if relation == "executableStatementCount":
        count = len([
            node for node in tree.body
            if not isinstance(node, (_pq_ast.FunctionDef, _pq_ast.ClassDef))
        ])
        return count == matcher["count"], count
    if relation == "callArgumentIsName":
        matched = any(
            matcher["argumentIndex"] < len(call.args)
            and isinstance(call.args[matcher["argumentIndex"]], _pq_ast.Name)
            and call.args[matcher["argumentIndex"]].id == matcher["name"]
            for call in _pq_calls(tree, matcher["call"])
        )
        return matched, int(matched)
    if relation == "callArgumentComputation":
        for call in _pq_calls(tree, matcher["call"]):
            index = matcher["argumentIndex"]
            if index >= len(call.args):
                continue
            argument = call.args[index]
            operators = {
                _pq_op_name(node)
                for node in _pq_ast.walk(argument)
                if _pq_op_name(node)
            }
            if (
                all(operator in operators for operator in matcher["operators"])
                and not _pq_has_disallowed_literal(argument, matcher["disallowedLiteralValues"])
            ):
                return True, 1
        return False, 0
    if relation == "assignmentValueComputation":
        value, _ = _pq_assignment_value(tree, matcher["target"])
        if value is None:
            return False, 0
        if _pq_has_disallowed_literal(value, matcher["disallowedLiteralValues"]):
            return False, 0
        operators = {
            _pq_op_name(node)
            for node in _pq_ast.walk(value)
            if _pq_op_name(node)
        }
        matched = (
            matcher["operator"] in operators
            and not (
                isinstance(value, _pq_ast.Constant)
                and value.value in matcher["disallowedLiteralValues"]
            )
        )
        return matched, int(matched)
    if relation == "callsMatchJoinedStrTemplates":
        templates = []
        for call in _pq_calls(tree, matcher["call"], matcher.get("function")):
            if call.args:
                template = _pq_joined_template(call.args[0])
                if template is not None:
                    templates.append(template)
        matched = all(
            templates.count(template) >= matcher["templates"].count(template)
            for template in set(matcher["templates"])
        )
        return matched, int(matched)
    if relation == "returnUsesParameter":
        function = _pq_find_function(tree, matcher["function"])
        matched = bool(function) and any(
            isinstance(node, _pq_ast.Return)
            and any(
                isinstance(child, _pq_ast.Name)
                and child.id == matcher["parameter"]
                for child in _pq_ast.walk(node)
            )
            for node in _pq_walk_scope(function)
        )
        return matched, int(matched)
    if relation == "callBeforeCall":
        before = [
            node
            for node in _pq_ast.walk(tree)
            if isinstance(node, _pq_ast.Call)
            and _pq_call_matches(node, matcher["before"])
        ]
        after = [
            node
            for node in _pq_ast.walk(tree)
            if isinstance(node, _pq_ast.Call)
            and _pq_call_matches(node, matcher["after"])
        ]
        matched = bool(before and after) and (
            min((node.lineno, node.col_offset) for node in before)
            < min((node.lineno, node.col_offset) for node in after)
        )
        return matched, int(matched)
    if relation == "ifElifElseChain":
        matched = any(
            isinstance(node, _pq_ast.If)
            and len(node.orelse) == 1
            and isinstance(node.orelse[0], _pq_ast.If)
            and bool(node.orelse[0].orelse)
            and not (
                len(node.orelse[0].orelse) == 1
                and isinstance(node.orelse[0].orelse[0], _pq_ast.If)
            )
            for node in tree.body
        )
        return matched, int(matched)
    if relation == "whileUpdatesName":
        for loop in [node for node in _pq_ast.walk(tree) if isinstance(node, _pq_ast.While)]:
            comparison = loop.test
            compare_match = (
                isinstance(comparison, _pq_ast.Compare)
                and isinstance(comparison.left, _pq_ast.Name)
                and comparison.left.id == matcher["name"]
                and comparison.ops
                and type(comparison.ops[0]).__name__ == matcher["comparison"]
            )
            update_match = any(
                isinstance(node, _pq_ast.AugAssign)
                and isinstance(node.target, _pq_ast.Name)
                and node.target.id == matcher["name"]
                and type(node.op).__name__ == matcher["operator"]
                and isinstance(node.value, _pq_ast.Constant)
                and node.value.value == matcher["amount"]
                for statement in loop.body
                for node in _pq_ast.walk(statement)
            )
            if compare_match and update_match:
                return True, 1
        return False, 0
    if relation == "forIteratesRange":
        for loop in [node for node in _pq_ast.walk(tree) if isinstance(node, _pq_ast.For)]:
            if (
                _pq_target_text(loop.target) != matcher["target"]
                or not isinstance(loop.iter, _pq_ast.Call)
                or not _pq_call_matches(loop.iter, "range", arg_count=matcher["argCount"])
            ):
                continue
            names = matcher.get("argumentNames")
            if names and not all(
                isinstance(argument, _pq_ast.Name) and argument.id == name
                for argument, name in zip(loop.iter.args, names)
            ):
                continue
            return True, 1
        return False, 0
    if relation == "loopAccumulator":
        value, assignment = _pq_assignment_value(tree, matcher["target"])
        if not (
            isinstance(value, _pq_ast.Constant)
            and value.value == matcher["initialValue"]
        ):
            return False, 0
        loop_type = getattr(_pq_ast, matcher["loop"])
        for loop in [node for node in _pq_ast.walk(tree) if isinstance(node, loop_type)]:
            update = any(
                isinstance(node, _pq_ast.AugAssign)
                and _pq_target_text(node.target) == matcher["target"]
                and type(node.op).__name__ == matcher["operator"]
                and isinstance(node.value, _pq_ast.Name)
                and node.value.id == matcher["value"]
                for statement in loop.body
                for node in _pq_ast.walk(statement)
            )
            printed_after = any(
                isinstance(node, _pq_ast.Call)
                and _pq_call_matches(node, "print")
                and node.lineno > loop.end_lineno
                and any(
                    isinstance(child, _pq_ast.Name)
                    and child.id == matcher["target"]
                    for child in _pq_ast.walk(node)
                )
                for node in _pq_ast.walk(tree)
            )
            if update and printed_after and assignment.lineno < loop.lineno:
                return True, 1
        return False, 0
    if relation == "assignmentListLiteral":
        value, _ = _pq_assignment_value(tree, matcher["target"])
        actual = (
            [element.value for element in value.elts]
            if isinstance(value, _pq_ast.List)
            and all(isinstance(element, _pq_ast.Constant) for element in value.elts)
            else None
        )
        matched = actual == matcher["values"]
        return matched, int(matched)
    if relation == "callUsesListLength":
        matched = any(
            any(
                isinstance(node, _pq_ast.Call)
                and _pq_call_matches(node, "len", arg_count=1)
                and isinstance(node.args[0], _pq_ast.Name)
                and node.args[0].id == matcher["list"]
                for node in _pq_ast.walk(call)
            )
            for call in _pq_calls(tree, matcher["call"])
        )
        return matched, int(matched)
    if relation == "callsUseListSubscripts":
        found = []
        for call in _pq_calls(tree, matcher["call"]):
            for node in _pq_ast.walk(call):
                if (
                    isinstance(node, _pq_ast.Subscript)
                    and _pq_target_text(node.value) == matcher["list"]
                ):
                    if isinstance(node.slice, _pq_ast.Constant):
                        found.append(node.slice.value)
                    elif (
                        isinstance(node.slice, _pq_ast.UnaryOp)
                        and isinstance(node.slice.op, _pq_ast.USub)
                        and isinstance(node.slice.operand, _pq_ast.Constant)
                    ):
                        found.append(-node.slice.operand.value)
        matched = all(index in found for index in matcher["indices"])
        return matched, int(matched)
    if relation == "listAppendFromName":
        matched = any(
            _pq_call_matches(
                node, "append", True, matcher["list"], 1
            )
            and isinstance(node.args[0], _pq_ast.Name)
            and node.args[0].id == matcher["argument"]
            for node in _pq_ast.walk(tree)
            if isinstance(node, _pq_ast.Call)
        )
        return matched, int(matched)
    if relation == "forIteratesList":
        for loop in [node for node in _pq_ast.walk(tree) if isinstance(node, _pq_ast.For)]:
            if (
                _pq_target_text(loop.iter) == matcher["iterable"]
                and _pq_target_text(loop.target) == matcher["target"]
            ):
                templates = [
                    (
                        _pq_joined_template(call.args[0])
                        if isinstance(call.args[0], _pq_ast.JoinedStr)
                        else (
                            "{" + call.args[0].id + "}"
                            if isinstance(call.args[0], _pq_ast.Name)
                            else None
                        )
                    )
                    for statement in loop.body
                    for call in _pq_ast.walk(statement)
                    if isinstance(call, _pq_ast.Call)
                    and _pq_call_matches(call, "print")
                    and call.args
                ]
                if matcher["printTemplate"] in templates:
                    return True, 1
        return False, 0
    if relation == "literalCollectionAssignment":
        value, _ = _pq_assignment_value(tree, matcher["target"])
        expected_type = getattr(_pq_ast, matcher["collection"])
        if not isinstance(value, expected_type):
            return False, 0
        if isinstance(value, _pq_ast.Dict):
            actual = list(zip(value.keys, value.values))
            expected = matcher["entries"]
            matched = len(actual) == len(expected) and all(
                _pq_descriptor_matches(key, descriptor["key"])
                and _pq_descriptor_matches(item, descriptor["value"])
                for (key, item), descriptor in zip(actual, expected)
            )
        else:
            expected = matcher["elements"]
            matched = len(value.elts) == len(expected) and all(
                _pq_descriptor_matches(item, descriptor)
                for item, descriptor in zip(value.elts, expected)
            )
        return matched, int(matched)
    if relation == "dictionaryIteration":
        for loop in [node for node in _pq_ast.walk(tree) if isinstance(node, _pq_ast.For)]:
            if matcher["mode"] == "keys":
                iterable_match = _pq_target_text(loop.iter) == matcher["dictionary"]
            else:
                iterable_match = (
                    isinstance(loop.iter, _pq_ast.Call)
                    and _pq_call_matches(
                        loop.iter, "items", True, matcher["dictionary"], 0
                    )
                )
            targets_match = _pq_target_text(loop.target) == ", ".join(matcher["targets"])
            if matcher["mode"] == "keys":
                targets_match = _pq_target_text(loop.target) == matcher["targets"][0]
            if not (iterable_match and targets_match):
                continue
            templates = [
                _pq_joined_template(node).removesuffix("\n")
                for statement in loop.body
                for node in _pq_ast.walk(statement)
                if isinstance(node, _pq_ast.JoinedStr)
            ]
            if matcher["printTemplate"] in templates:
                return True, 1
            if matcher["dictionary"].startswith("self.") and any(
                isinstance(node, _pq_ast.AugAssign)
                and any(
                    isinstance(child, _pq_ast.Subscript)
                    and _pq_target_text(child) == matcher.get("valueLookup")
                    for child in _pq_ast.walk(node)
                )
                for statement in loop.body
                for node in _pq_ast.walk(statement)
            ):
                return True, 1
        return False, 0
    if relation == "unpackFeedsOperator":
        unpacked = any(
            isinstance(node, _pq_ast.Assign)
            and _pq_target_text(node.targets[0]) == ", ".join(matcher["targets"])
            and isinstance(node.value, _pq_ast.Name)
            and node.value.id == matcher["source"]
            for node in _pq_ast.walk(tree)
        )
        fed = any(
            isinstance(call, _pq_ast.Call)
            and _pq_call_matches(call, matcher["call"])
            and any(
                isinstance(node, _pq_ast.BinOp)
                and type(node.op).__name__ == matcher["operator"]
                and {
                    _pq_target_text(node.left), _pq_target_text(node.right)
                } == set(matcher["targets"])
                for node in _pq_ast.walk(call)
            )
            for call in _pq_ast.walk(tree)
        )
        matched = unpacked and fed
        return matched, int(matched)
    if relation == "scopedNode":
        nodes = _pq_scope_nodes(tree, matcher)
        count = sum(
            type(node).__name__ == matcher["node"]
            and (
                matcher["node"] != "Call"
                or _pq_call_matches(
                    node,
                    matcher["name"],
                    arg_count=matcher.get("argCount"),
                )
            )
            for node in nodes
        )
        return _pq_count_bounds(count, matcher), count
    if relation == "functionParameterDataflow":
        function = _pq_find_function(tree, matcher["function"])
        if not function:
            return False, 0
        for node in _pq_walk_scope(function):
            if matcher["container"] == "JoinedStr" and isinstance(node, _pq_ast.JoinedStr):
                if any(
                    isinstance(child, _pq_ast.FormattedValue)
                    and isinstance(child.value, _pq_ast.Name)
                    and child.value.id == matcher["parameter"]
                    for child in node.values
                ):
                    return True, 1
            if matcher["container"] == "BinOp" and isinstance(node, _pq_ast.BinOp):
                if (
                    type(node.op).__name__ == matcher["operator"]
                    and any(
                        isinstance(side, _pq_ast.Name)
                        and side.id == matcher["parameter"]
                        for side in (node.left, node.right)
                    )
                ):
                    return True, 1
            if matcher["container"] == "For" and isinstance(node, _pq_ast.For):
                if (
                    matcher["role"] == "iterable"
                    and isinstance(node.iter, _pq_ast.Name)
                    and node.iter.id == matcher["parameter"]
                ):
                    return True, 1
            if matcher["container"] == "Compare" and isinstance(node, _pq_ast.Compare):
                if not node.ops or type(node.ops[0]).__name__ != matcher["operator"]:
                    continue
                if matcher["role"] == "left":
                    candidate = node.left
                else:
                    candidate = node.comparators[0] if node.comparators else None
                if isinstance(candidate, _pq_ast.Name) and candidate.id == matcher["parameter"]:
                    return True, 1
        return False, 0
    if relation == "functionReturn":
        function = _pq_find_function(tree, matcher["function"])
        if not function:
            return False, 0
        loops = [
            node for node in function.body
            if isinstance(node, (_pq_ast.For, _pq_ast.While))
        ]
        for node in _pq_walk_scope(function):
            if not isinstance(node, _pq_ast.Return) or node.value is None:
                continue
            if type(node.value).__name__ != matcher["valueNode"]:
                continue
            if matcher["location"] == "afterLoop" and (
                not loops or node.lineno <= max(loop.end_lineno for loop in loops)
            ):
                continue
            if matcher["valueNode"] == "BinOp":
                matched = (
                    type(node.value.op).__name__ == matcher["operator"]
                    and _pq_descriptor_matches(node.value.left, matcher["operands"][0])
                    and _pq_descriptor_matches(node.value.right, matcher["operands"][1])
                )
            elif matcher["valueNode"] == "JoinedStr":
                matched = _pq_joined_template(node.value) == matcher["template"]
            else:
                matched = [
                    _pq_target_text(element) for element in node.value.elts
                ] == matcher["elements"]
            if matched:
                return True, 1
        return False, 0
    if relation == "targetedTryExcept":
        scope_nodes = _pq_scope_nodes(tree, matcher)
        tries = [node for node in scope_nodes if isinstance(node, _pq_ast.Try)]
        def protected(node):
            if matcher["protectedKind"] == "operator":
                return (
                    type(node).__name__ == matcher["protectedNode"]
                    and _pq_op_name(node) == matcher["protectedOperator"]
                )
            return (
                isinstance(node, _pq_ast.Call)
                and _pq_call_matches(node, matcher["protectedCall"])
                and [
                    argument.id
                    for argument in node.args
                    if isinstance(argument, _pq_ast.Name)
                ] == matcher["protectedArgumentNames"]
            )
        for try_node in tries:
            handler = next(
                (
                    item for item in try_node.handlers
                    if isinstance(item.type, _pq_ast.Name)
                    and item.type.id == matcher["exception"]
                ),
                None,
            )
            if not handler:
                continue
            protected_inside = any(
                protected(node)
                for statement in try_node.body
                for node in _pq_ast.walk(statement)
            )
            protected_outside = any(
                protected(node)
                and not (
                    try_node.lineno <= getattr(node, "lineno", 0)
                    <= try_node.end_lineno
                )
                for node in scope_nodes
            )
            try_returns = not matcher.get("tryReturns") or any(
                isinstance(node, _pq_ast.Return)
                for statement in try_node.body
                for node in _pq_ast.walk(statement)
            )
            if matcher.get("tryReturns") and not try_returns:
                function = (
                    _pq_find_function(tree, matcher["function"])
                    if matcher.get("scope") == "function"
                    else None
                )
                try_returns = bool(function) and any(
                    isinstance(node, _pq_ast.Return)
                    for statement in function.body
                    if statement.lineno > try_node.end_lineno
                    for node in _pq_ast.walk(statement)
                )
            handler_returns = not matcher.get("handlerReturns") or any(
                isinstance(node, _pq_ast.Return)
                for statement in handler.body
                for node in _pq_ast.walk(statement)
            )
            if protected_inside and not protected_outside and try_returns and handler_returns:
                return True, 1
        return False, 0
    if relation in {"withOpen", "withOpenReadReturn", "withOpenLineAccumulator"}:
        return _pq_match_with_open_relationship(tree, matcher)
    if relation == "guardedReturnBeforeWithOpen":
        function = _pq_find_function(tree, matcher["function"])
        if not function:
            return False, 0
        guard = None
        for node in function.body:
            if (
                isinstance(node, _pq_ast.If)
                and isinstance(node.test, _pq_ast.Compare)
                and isinstance(node.test.left, _pq_ast.Name)
                and node.test.left.id == matcher["name"]
                and node.test.ops
                and type(node.test.ops[0]).__name__ == matcher["operator"]
                and node.test.comparators
                and isinstance(node.test.comparators[0], _pq_ast.Constant)
                and node.test.comparators[0].value == matcher["value"]
                and any(
                    isinstance(child, _pq_ast.Return)
                    and isinstance(child.value, _pq_ast.Constant)
                    and child.value.value == matcher["returnValue"]
                    for child in node.body
                )
            ):
                guard = node
                break
        modes = []
        for node in function.body:
            opened = _pq_open_context(node)
            if opened and opened[0] == "name" and opened[1] == matcher["pathName"]:
                modes.append((opened[2], node.lineno))
        matched = bool(guard) and [
            mode for mode, line in modes if line > guard.end_lineno
        ][:2] == matcher["beforeModes"]
        return matched, int(matched)
    if relation == "qualifiedCallDestination":
        nodes = _pq_scope_nodes(tree, matcher)
        for node in nodes:
            if not isinstance(node, _pq_ast.Call) or not _pq_descriptor_matches(
                node,
                {
                    "kind": "call",
                    "receiver": matcher.get("receiver"),
                    "name": matcher["name"],
                    "arguments": matcher["arguments"],
                },
            ):
                continue
            parents = _pq_parent_map(tree)
            parent = parents.get(node)
            if matcher["destination"] == "return" and isinstance(parent, _pq_ast.Return):
                return True, 1
            if matcher["destination"] == "assignment" and isinstance(parent, _pq_ast.Assign):
                if any(_pq_target_text(target) == matcher["target"] for target in parent.targets):
                    return True, 1
            if matcher["destination"] == "print":
                ancestor = parent
                while ancestor is not None and not isinstance(ancestor, _pq_ast.Call):
                    ancestor = parents.get(ancestor)
                if ancestor is not None and _pq_call_matches(ancestor, "print"):
                    return True, 1
        return False, 0
    if relation == "orderedQualifiedCalls":
        function = _pq_find_function(tree, matcher["function"])
        if not function:
            return False, 0
        before = [
            node for node in _pq_walk_scope(function)
            if isinstance(node, _pq_ast.Call)
            and _pq_descriptor_matches(node, {"kind": "call", **matcher["before"]})
        ]
        after = [
            node for node in _pq_walk_scope(function)
            if isinstance(node, _pq_ast.Call)
            and _pq_descriptor_matches(node, {"kind": "call", **matcher["after"]})
        ]
        matched = bool(before and after) and before[0].lineno < after[0].lineno
        return matched, int(matched)
    if relation == "indexedTupleReturn":
        function = _pq_find_function(tree, matcher["function"])
        if not function:
            return False, 0
        selected = any(
            isinstance(node, _pq_ast.Assign)
            and _pq_target_text(node.targets[0]) == matcher["selected"]
            and isinstance(node.value, _pq_ast.Subscript)
            and _pq_target_text(node.value.value) == matcher["collection"]
            and _pq_target_text(node.value.slice) == matcher["index"]
            for node in _pq_walk_scope(function)
        )
        returned = any(
            isinstance(node, _pq_ast.Return)
            and isinstance(node.value, _pq_ast.Tuple)
            and [_pq_target_text(item) for item in node.value.elts] == matcher["elements"]
            for node in _pq_walk_scope(function)
        )
        matched = selected and returned
        return matched, int(matched)
    if relation == "functionLoopNesting":
        return _pq_match_function_loop_nesting(tree, matcher)
    return False, 0


def _pq_open_context(node):
    if not isinstance(node, _pq_ast.With) or len(node.items) != 1:
        return None
    context = node.items[0].context_expr
    if not isinstance(context, _pq_ast.Call) or not _pq_call_matches(context, "open"):
        return None
    path = context.args[0] if context.args else None
    if isinstance(path, _pq_ast.Constant) and isinstance(path.value, str):
        path_kind, path_value = "literal", path.value
    elif isinstance(path, _pq_ast.Name):
        path_kind, path_value = "name", path.id
    else:
        return None
    mode = "read"
    if len(context.args) == 2 and isinstance(context.args[1], _pq_ast.Constant):
        mode = "write" if context.args[1].value == "w" else "read"
    handle = (
        node.items[0].optional_vars.id
        if isinstance(node.items[0].optional_vars, _pq_ast.Name)
        else None
    )
    return path_kind, path_value, mode, handle


def _pq_match_with_open_relationship(tree, matcher):
    scope_nodes = _pq_scope_nodes(tree, matcher)
    parents = _pq_parent_map(tree)
    for node in scope_nodes:
        opened = _pq_open_context(node)
        if not opened:
            continue
        path_kind, path, mode, handle = opened
        if path_kind != matcher["pathKind"] or path != matcher["path"]:
            continue
        if matcher["type"] == "withOpen":
            if mode != matcher["mode"]:
                continue
            operation = matcher["bodyOperation"]
            if operation == "iterate":
                matched = any(
                    isinstance(child, _pq_ast.For)
                    and _pq_target_text(child.iter) == handle
                    for statement in node.body
                    for child in _pq_ast.walk(statement)
                )
            else:
                matched = any(
                    isinstance(child, _pq_ast.Call)
                    and _pq_call_matches(child, operation, True, handle)
                    for statement in node.body
                    for child in _pq_ast.walk(statement)
                )
            if matched:
                return True, 1
        elif matcher["type"] == "withOpenReadReturn":
            read_calls = [
                child for statement in node.body
                for child in _pq_ast.walk(statement)
                if isinstance(child, _pq_ast.Call)
                and _pq_call_matches(child, matcher["method"], True, handle, 0)
            ]
            for read_call in read_calls:
                content_expression = read_call
                parent = parents.get(content_expression)
                if (
                    isinstance(parent, _pq_ast.Attribute)
                    and parent.value is content_expression
                    and parent.attr == "strip"
                ):
                    wrapper = parents.get(parent)
                    if (
                        isinstance(wrapper, _pq_ast.Call)
                        and wrapper.func is parent
                        and not wrapper.args
                        and not wrapper.keywords
                    ):
                        content_expression = wrapper
                        parent = parents.get(content_expression)
                if isinstance(parent, _pq_ast.FormattedValue):
                    joined = parents.get(parent)
                    returned = parents.get(joined)
                    if (
                        isinstance(joined, _pq_ast.JoinedStr)
                        and isinstance(returned, _pq_ast.Return)
                        and _pq_joined_template(joined).replace(
                            "{" + _pq_expr_template(read_call) + "}", "{content}"
                        ) == matcher["template"]
                    ):
                        return True, 1
                if isinstance(parent, _pq_ast.Return) and matcher["template"] == "{content}":
                    return True, 1
        else:
            loops = [
                child for statement in node.body
                for child in _pq_ast.walk(statement)
                if isinstance(child, _pq_ast.For)
                and _pq_target_text(child.target) == matcher["lineTarget"]
                and _pq_target_text(child.iter) == handle
            ]
            for loop in loops:
                pipeline = any(
                    isinstance(child, _pq_ast.AugAssign)
                    and _pq_target_text(child.target) == matcher["accumulator"]
                    and type(child.op).__name__ == matcher["operator"]
                    and isinstance(child.value, _pq_ast.Call)
                    and _pq_call_matches(child.value, matcher["convertCall"], arg_count=1)
                    and isinstance(child.value.args[0], _pq_ast.Call)
                    and _pq_call_matches(
                        child.value.args[0],
                        matcher["stripMethod"],
                        True,
                        matcher["lineTarget"],
                        0,
                    )
                    for statement in loop.body
                    for child in _pq_ast.walk(statement)
                )
                printed = any(
                    isinstance(child, _pq_ast.Call)
                    and _pq_call_matches(child, "print")
                    and child.lineno > node.end_lineno
                    and any(
                        isinstance(descendant, _pq_ast.Name)
                        and descendant.id == matcher["accumulator"]
                        for descendant in _pq_ast.walk(child)
                    )
                    for child in _pq_ast.walk(tree)
                )
                if pipeline and printed:
                    return True, 1
    return False, 0


def _pq_match_function_loop_nesting(tree, matcher):
    function = _pq_find_function(tree, matcher["function"])
    if not function:
        return False, 0
    initializers = {}
    for node in function.body:
        if (
            isinstance(node, _pq_ast.Assign)
            and len(node.targets) == 1
            and isinstance(node.targets[0], _pq_ast.Name)
            and isinstance(node.value, _pq_ast.Constant)
        ):
            initializers[node.targets[0].id] = node.value.value
    if any(
        initializers.get(item["target"]) != item["value"]
        for item in matcher["initializers"]
    ):
        return False, 0
    for loop in function.body:
        if not (
            type(loop).__name__ == matcher["loop"]
            and _pq_target_text(loop.iter) == matcher["iterable"]
            and _pq_target_text(loop.target) == matcher["target"]
        ):
            continue
        conditional = next(
            (
                node for node in loop.body
                if isinstance(node, _pq_ast.If)
                and isinstance(node.test, _pq_ast.Compare)
                and _pq_target_text(node.test.left) == matcher["conditional"]["left"]
                and node.test.ops
                and type(node.test.ops[0]).__name__ == matcher["conditional"]["operator"]
                and node.test.comparators
                and _pq_target_text(node.test.comparators[0]) == matcher["conditional"]["right"]
            ),
            None,
        )
        if not conditional:
            continue
        def updates_match(nodes, expected):
            actual = []
            for statement in nodes:
                for node in _pq_ast.walk(statement):
                    if isinstance(node, _pq_ast.AugAssign):
                        value = (
                            {"kind": "name", "name": node.value.id}
                            if isinstance(node.value, _pq_ast.Name)
                            else {
                                "kind": "literal",
                                "value": node.value.value,
                            }
                            if isinstance(node.value, _pq_ast.Constant)
                            else None
                        )
                        actual.append({
                            "target": _pq_target_text(node.target),
                            "operator": type(node.op).__name__,
                            "value": value,
                        })
            return all(item in actual for item in expected)
        outside = [node for node in loop.body if node is not conditional]
        if updates_match(outside, matcher["unconditionalUpdates"]) and updates_match(
            conditional.body, matcher["conditionalUpdates"]
        ):
            return True, 1
    return False, 0


def _pq_matcher_satisfied(tree, matcher, source=""):
    if matcher["kind"] == "relationship":
        return _pq_match_relationship(tree, matcher)
    if matcher["kind"] == "sourceFeature":
        return _pq_source_feature_match(source, matcher)
    return _pq_simple_match(tree, matcher)


def _pq_forbidden(tree, matcher, source=""):
    satisfied, count = _pq_matcher_satisfied(tree, matcher, source)
    if matcher["kind"] in {"node", "call", "sourceFeature"} or (
        matcher["kind"] == "relationship"
        and matcher.get("type") == "scopedNode"
    ):
        if matcher.get("max") == 0:
            return count > 0
        return count >= matcher.get("min", 1)
    return satisfied


def _pq_real_import(name, globals=None, locals=None, fromlist=(), level=0):
    return _pq_builtins.__import__(name, globals, locals, fromlist, level)


def _pq_make_importer(allowed_imports):
    allowed = set(allowed_imports)

    def restricted_import(name, globals=None, locals=None, fromlist=(), level=0):
        if level != 0 or name not in allowed:
            raise ImportError(f"Import of {name!r} is unavailable")
        if name == "statistics" and tuple(fromlist) not in {(), ("mean",)}:
            raise ImportError("Only statistics.mean is available")
        return _pq_real_import(name, globals, locals, fromlist, level)

    return restricted_import


def _pq_output_module(name):
    """Expose a module's public tools without the modules it imported itself."""
    module = _pq_builtins.__import__(name)
    public = getattr(module, "__all__", None) or [
        key for key in vars(module) if not key.startswith("_")
    ]
    facade = _pq_types.ModuleType(name)
    for key in public:
        value = getattr(module, key)
        if not isinstance(value, _pq_types.ModuleType):
            setattr(facade, key, value)
    return facade


def _pq_output_builtins(print_function, input_function, open_function):
    facades = {}

    def output_import(name, globals=None, locals=None, fromlist=(), level=0):
        if level != 0 or name not in _PQ_OUTPUT_MODULES:
            raise ImportError(_PQ_OUTPUT_IMPORT_MESSAGE)
        if name not in facades:
            facades[name] = _pq_output_module(name)
        return facades[name]

    allowed = {
        name: getattr(_pq_builtins, name) for name in _PQ_OUTPUT_BUILTINS
    }
    allowed.update({
        "print": print_function,
        "input": input_function,
        "open": open_function,
        "__import__": output_import,
    })
    return allowed


def _pq_restricted_builtins(
    permitted_through_level,
    allowed_imports,
    file_access,
    print_function,
    input_function,
    open_function,
    source_features=None,
):
    atomic_features = (
        None if source_features is None else set(source_features)
    )

    def enabled(feature, legacy_unlock):
        if atomic_features is None:
            return permitted_through_level >= legacy_unlock
        return feature in atomic_features

    allowed = {"print": print_function}
    if enabled("C_INPUT", 6):
        allowed["input"] = input_function
    if enabled("C_INT_CONVERSION", 7):
        allowed["int"] = _pq_builtins.int
    if atomic_features is not None:
        for feature, name in (("C_FLOAT_CONVERSION", "float"), ("C_NUMBER_FORMAT", "format"), ("C_ROUND", "round")):
            if feature in atomic_features:
                allowed[name] = getattr(_pq_builtins, name)
    if enabled("C_TYPE", 8):
        allowed["type"] = _pq_builtins.type
    if enabled("C_STR", 8):
        allowed["str"] = _pq_builtins.str
    if enabled("C_RANGE_ONE_ARGUMENT", 12):
        allowed["range"] = _pq_builtins.range
    if enabled("C_LEN", 16):
        allowed["len"] = _pq_builtins.len
    if enabled("C_ZERO_DIVISION_ERROR", 31):
        allowed["ZeroDivisionError"] = _pq_builtins.ZeroDivisionError
        allowed["EOFError"] = _pq_builtins.EOFError
    if enabled("C_VALUE_ERROR", 32):
        allowed["ValueError"] = _pq_builtins.ValueError
    if file_access and enabled("C_WITH_OPEN", 33):
        allowed["open"] = open_function
    if allowed_imports:
        allowed["__import__"] = _pq_make_importer(allowed_imports)
    if enabled("C_CLASS_DEF", 41):
        allowed["__build_class__"] = _pq_builtins.__build_class__
        allowed["object"] = _pq_builtins.object
    return allowed


def _pq_analyze_source(payload):
    code = payload["code"]
    level = payload["level"]
    validation = payload["validation"]
    try:
        tree = _pq_ast.parse(code, filename=f"<level-{level['id']}>", mode="exec")
    except (SyntaxError, IndentationError) as error:
        error_type = type(error).__name__
        return _pq_failure(
            "syntax_error",
            "syntax_error",
            _PQ_SYNTAX_MESSAGES.get(error_type, _PQ_SYNTAX_MESSAGES["SyntaxError"]),
            error,
            error_type,
        )
    policy_data = validation["policy"]
    policy = _PQPolicy(
        tree,
        policy_data["permittedThroughLevel"],
        policy_data["allowedImports"],
        policy_data["fileAccess"],
        code,
        policy_data.get("sourceFeatures"),
    )
    if policy_data.get("grading") == "output":
        return policy.output_policy() or {
            "ok": True,
            "failureCode": None,
            "feedbackKey": None,
            "error": None,
        }
    failure = policy.global_policy()
    if failure:
        return failure
    failure = policy.concept_policy()
    if failure:
        return failure
    for matcher in validation["source"]["require"]:
        satisfied, _ = _pq_matcher_satisfied(tree, matcher, code)
        if not satisfied:
            return _pq_failure(
                "missing_requirement",
                "missing_requirement",
                "Your code is missing one structure requested by this mission. "
                "Re-read the challenge constraints.",
                tree,
            )
    for matcher in validation["source"]["forbid"]:
        if _pq_forbidden(tree, matcher, code):
            return _pq_failure(
                "forbidden_requirement",
                "forbidden_requirement",
                "This mission asks for a different structure. "
                "Remove the disallowed shortcut and try again.",
                tree,
            )
    return {
        "ok": True,
        "failureCode": None,
        "feedbackKey": None,
        "error": None,
    }


_PQ_CASE_STDOUT_BYTES = 16 * 1024
_PQ_CASE_STDERR_BYTES = 16 * 1024
_PQ_ATTEMPT_STDOUT_BYTES = 64 * 1024
_PQ_MAX_INPUT_CALLS = 16
_PQ_MAX_FILES = 8
_PQ_MAX_FILE_BYTES = 32 * 1024
_PQ_MAX_FILES_BYTES = 64 * 1024
_PQ_MAX_CASES = 6
_PQ_WORKSPACE_ROOT = "/tmp/python-quest"
_PQ_RUNTIME_MESSAGES = {
    "SyntaxError": _PQ_SYNTAX_MESSAGES["SyntaxError"],
    "IndentationError": _PQ_SYNTAX_MESSAGES["IndentationError"],
    "NameError": (
        "Python does not know that name yet. "
        "Check spelling and whether you assigned it first."
    ),
    "TypeError": (
        "These values cannot be used together in that way. "
        "Check whether text needs conversion."
    ),
    "ValueError": (
        "The value has the right general type, "
        "but Python cannot convert or use its contents."
    ),
    "IndexError": (
        "That list position does not exist. "
        "Remember that the first position is 0."
    ),
    "KeyError": (
        "That dictionary does not contain the requested key. "
        "Check its exact spelling."
    ),
    "ZeroDivisionError": "A number cannot be divided by zero.",
    "EOFError": (
        "The program asked for more input than this mission provides."
    ),
}


class HarnessError(Exception):
    pass


class ResourceLimitError(Exception):
    pass


def _pq_normalize_output(value):
    normalized = value.replace("\r\n", "\n").replace("\r", "\n")
    return normalized[:-1] if normalized.endswith("\n") else normalized


def _pq_forgiving_output(value):
    """Ignore invisible differences: line-end spaces and outer blank lines."""
    lines = [line.rstrip() for line in _pq_normalize_output(value).split("\n")]
    return "\n".join(lines).strip("\n")


def _pq_output_mismatch(assertion, stdout, safe_files):
    """Return None when the output matches, otherwise what to show for it."""
    expected = assertion.get("value")
    if not isinstance(expected, str):
        raise HarnessError("expected output must be a string")
    path = None
    if assertion["type"] == "fileExact":
        path = assertion.get("path")
        try:
            actual = safe_files.read_bytes(path).decode("utf-8")
        except FileNotFoundError:
            return {"path": path, "expected": expected, "actual": None}
        matched = _pq_forgiving_output(actual) == _pq_forgiving_output(expected)
    else:
        actual = stdout.normalized()
        matched = _pq_forgiving_output(actual) == _pq_forgiving_output(expected)
        if not matched and assertion["type"] == "stdoutNumeric":
            matched = _pq_numeric_output_equal(
                _pq_forgiving_output(actual), assertion
            )
    if matched:
        return None
    return {"path": path, "expected": expected, "actual": actual}


def _pq_utf8_prefix(value, byte_limit):
    encoded = value.encode("utf-8")
    if len(encoded) <= byte_limit:
        return value, len(encoded), False
    prefix = encoded[:max(0, byte_limit)]
    while prefix:
        try:
            return prefix.decode("utf-8"), len(prefix), True
        except UnicodeDecodeError as error:
            prefix = prefix[:error.start]
    return "", 0, True


class _PQLimitedStream:
    def __init__(self, byte_limit):
        self.byte_limit = max(0, byte_limit)
        self.byte_count = 0
        self.parts = []
        self.capture_stack = []
        self.truncated = False

    def write(self, value):
        text = value if isinstance(value, str) else str(value)
        remaining = self.byte_limit - self.byte_count
        accepted, accepted_bytes, truncated = _pq_utf8_prefix(
            text, remaining
        )
        target = (
            self.capture_stack[-1]
            if self.capture_stack
            else self.parts
        )
        if accepted:
            target.append(accepted)
        self.byte_count += accepted_bytes
        self.truncated = self.truncated or truncated
        return len(text)

    def flush(self):
        return None

    def push_capture(self):
        capture = []
        self.capture_stack.append(capture)
        return capture

    def pop_capture(self, capture):
        if not self.capture_stack or self.capture_stack[-1] is not capture:
            raise HarnessError("stdout capture stack became inconsistent")
        self.capture_stack.pop()
        return _pq_normalize_output("".join(capture))

    def normalized(self):
        return _pq_normalize_output("".join(self.parts))

    def clear_visible(self):
        self.parts.clear()


class _PQInputQueue:
    def __init__(self, values):
        if not isinstance(values, list) or not all(
            isinstance(value, str) for value in values
        ):
            raise HarnessError("case inputs must be strings")
        self.values = values
        self.index = 0
        self.records = []

    def __call__(self, prompt=""):
        if (
            self.index >= len(self.values)
            or self.index >= _PQ_MAX_INPUT_CALLS
        ):
            raise EOFError(
                "The program asked for more input than this mission provides."
            )
        prompt_text = prompt if isinstance(prompt, str) else str(prompt)
        answer = self.values[self.index]
        self.index += 1
        self.records.append({
            "prompt": prompt_text,
            "answer": answer,
        })
        return answer


def _pq_safe_component(value, label):
    if not isinstance(value, str) or not _pq_re.fullmatch(
        r"[A-Za-z0-9_-]+", value
    ):
        raise HarnessError(f"{label} must be a safe path component")
    return value


class _PQQuotaWriter:
    def __init__(self, manager, path, handle, existing_bytes=0):
        self.manager = manager
        self.path = path
        self.handle = handle
        self.written_bytes = existing_bytes

    def write(self, value):
        if not isinstance(value, str):
            raise TypeError("write() argument must be str")
        added = len(value.encode("utf-8"))
        prospective = self.written_bytes + added
        if prospective > _PQ_MAX_FILE_BYTES:
            raise ResourceLimitError(
                "A learner file exceeded the 32 KiB limit."
            )
        other_bytes = self.manager.total_bytes(exclude=self.path)
        if other_bytes + prospective > _PQ_MAX_FILES_BYTES:
            raise ResourceLimitError(
                "Learner files exceeded the 64 KiB combined limit."
            )
        result = self.handle.write(value)
        self.handle.flush()
        self.written_bytes = prospective
        return result

    def flush(self):
        return self.handle.flush()

    def close(self):
        return self.handle.close()

    def __enter__(self):
        return self

    def __exit__(self, error_type, error, traceback):
        self.close()
        return False


class _PQSafeFiles:
    def __init__(self, root):
        self.root = _pq_os.path.realpath(root)
        self.handles = []

    def resolve(self, path):
        if not _pq_safe_path(path):
            raise ResourceLimitError(
                "File paths must stay inside the mission workspace."
            )
        candidate = _pq_os.path.normpath(
            _pq_os.path.join(self.root, *path.split("/"))
        )
        if _pq_os.path.commonpath([self.root, candidate]) != self.root:
            raise ResourceLimitError(
                "File paths must stay inside the mission workspace."
            )
        current = self.root
        for part in path.split("/"):
            current = _pq_os.path.join(current, part)
            if _pq_os.path.lexists(current) and _pq_os.path.islink(current):
                raise ResourceLimitError(
                    "Symbolic links are unavailable in the mission workspace."
                )
        return candidate

    def files(self):
        found = []
        for directory, directories, filenames in _pq_os.walk(
            self.root, followlinks=False
        ):
            for name in list(directories) + list(filenames):
                candidate = _pq_os.path.join(directory, name)
                if _pq_os.path.islink(candidate):
                    raise ResourceLimitError(
                        "Symbolic links are unavailable in the mission workspace."
                    )
            for filename in filenames:
                found.append(_pq_os.path.join(directory, filename))
        return found

    def total_bytes(self, exclude=None):
        return sum(
            _pq_os.path.getsize(path)
            for path in self.files()
            if path != exclude
        )

    def enforce_workspace_quota(self):
        files = self.files()
        if len(files) > _PQ_MAX_FILES:
            raise ResourceLimitError(
                "The mission workspace exceeded the 8-file limit."
            )
        total = 0
        for path in files:
            size = _pq_os.path.getsize(path)
            if size > _PQ_MAX_FILE_BYTES:
                raise ResourceLimitError(
                    "A learner file exceeded the 32 KiB limit."
                )
            total += size
        if total > _PQ_MAX_FILES_BYTES:
            raise ResourceLimitError(
                "Learner files exceeded the 64 KiB combined limit."
            )

    def seed(self, seed_files):
        if not isinstance(seed_files, dict):
            raise HarnessError("seedFiles must be an object")
        for path, contents in seed_files.items():
            if not isinstance(contents, str):
                raise HarnessError("seed file contents must be strings")
            resolved = self.resolve(path)
            parent = _pq_os.path.dirname(resolved)
            _pq_os.makedirs(parent, exist_ok=True)
            with _pq_builtins.open(
                resolved, "w", encoding="utf-8", newline=""
            ) as handle:
                handle.write(contents)
        self.enforce_workspace_quota()

    def open(self, path, mode="r"):
        if mode not in {"r", "w", "a"}:
            raise ResourceLimitError(
                "Only read, write, and append text modes are available."
            )
        resolved = self.resolve(path)
        if mode == "r":
            handle = _pq_builtins.open(
                resolved, "r", encoding="utf-8", newline=""
            )
            self.handles.append(handle)
            return handle
        exists = _pq_os.path.exists(resolved)
        if not exists and len(self.files()) >= _PQ_MAX_FILES:
            raise ResourceLimitError(
                "The mission workspace exceeded the 8-file limit."
            )
        existing_bytes = _pq_os.path.getsize(resolved) if mode == "a" and exists else 0
        handle = _pq_builtins.open(
            resolved, mode, encoding="utf-8", newline=""
        )
        writer = _PQQuotaWriter(self, resolved, handle, existing_bytes)
        self.handles.append(writer)
        return writer

    def read_bytes(self, path):
        resolved = self.resolve(path)
        with _pq_builtins.open(resolved, "rb") as handle:
            return handle.read()

    def exists(self, path):
        return _pq_os.path.isfile(self.resolve(path))

    def close_all(self):
        for handle in reversed(self.handles):
            try:
                handle.close()
            except Exception:
                pass
        self.handles.clear()


def _pq_plain(value, seen=None):
    if seen is None:
        seen = set()
    if value is None or isinstance(value, (str, bool, int)):
        return value
    if isinstance(value, float):
        if not _pq_math.isfinite(value):
            raise HarnessError("value is not JSON-safe")
        return value
    identity = id(value)
    if identity in seen:
        raise HarnessError("value is cyclic and cannot be inspected")
    if isinstance(value, (list, tuple)):
        seen.add(identity)
        try:
            return [_pq_plain(item, seen) for item in value]
        finally:
            seen.remove(identity)
    if isinstance(value, dict):
        if not all(isinstance(key, str) for key in value):
            raise HarnessError("dictionary keys must be strings")
        seen.add(identity)
        try:
            return {
                key: _pq_plain(item, seen)
                for key, item in value.items()
            }
        finally:
            seen.remove(identity)
    raise HarnessError(
        f"{type(value).__name__} cannot be converted to plain data"
    )


def _pq_copy_plain(value):
    return _pq_json.loads(
        _pq_json.dumps(_pq_plain(value), separators=(",", ":"))
    )


def _pq_is_reference(value):
    return (
        isinstance(value, dict)
        and set(value) == {"ref"}
        and isinstance(value["ref"], str)
    )


def _pq_public_segment(segment):
    if not segment or segment.startswith("_"):
        raise HarnessError("private reference paths are unavailable")
    return segment


def _pq_resolve_path(root, path):
    if not isinstance(path, str) or not path:
        raise HarnessError("reference path must be a non-empty string")
    segments = path.split(".")
    current = root
    for index, raw_segment in enumerate(segments):
        segment = _pq_public_segment(raw_segment)
        if index == 0 and isinstance(current, dict):
            if segment not in current:
                raise HarnessError(f"unknown reference {path}")
            current = current[segment]
            continue
        if isinstance(current, dict):
            if segment not in current:
                raise HarnessError(f"unknown reference {path}")
            current = current[segment]
        elif isinstance(current, (list, tuple)) and segment.isdigit():
            position = int(segment)
            if position >= len(current):
                raise HarnessError(f"unknown reference {path}")
            current = current[position]
        else:
            if not hasattr(current, segment):
                raise HarnessError(f"unknown reference {path}")
            current = getattr(current, segment)
    return current


def _pq_resolve_reference(reference, bindings):
    if not _pq_is_reference(reference):
        raise HarnessError("expected a binding reference")
    return _pq_resolve_path(bindings, reference["ref"])


def _pq_resolve_argument(value, bindings):
    if _pq_is_reference(value):
        return _pq_resolve_reference(value, bindings)
    if isinstance(value, list):
        return [_pq_resolve_argument(item, bindings) for item in value]
    if isinstance(value, dict):
        return {
            key: _pq_resolve_argument(item, bindings)
            for key, item in value.items()
        }
    if value is None or isinstance(value, (str, bool, int, float)):
        return value
    raise HarnessError("setup arguments must contain only plain data")


def _pq_add_binding(bindings, name, value):
    if name is None:
        return
    if not isinstance(name, str) or not _pq_re.fullmatch(
        r"[A-Za-z_][A-Za-z0-9_]*", name
    ):
        raise HarnessError("setup binding name is invalid")
    if name in bindings:
        raise HarnessError(f"duplicate setup binding {name}")
    bindings[name] = value


def _pq_require_public_name(name, label):
    if (
        not isinstance(name, str)
        or not _pq_re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", name)
        or name.startswith("_")
    ):
        raise HarnessError(f"{label} must be a public name")
    return name


def _pq_namespace_symbol(namespace, name, expected_type=None):
    name = _pq_require_public_name(name, "symbol")
    if name not in namespace:
        raise HarnessError(f"unknown learner symbol {name}")
    value = namespace[name]
    if expected_type is None:
        return value
    predicates = {
        "function": lambda item: isinstance(
            item, _pq_types.FunctionType
        ),
        "class": lambda item: isinstance(item, type),
        "string": lambda item: isinstance(item, str),
        "number": lambda item: (
            isinstance(item, (int, float))
            and not isinstance(item, bool)
        ),
        "list": lambda item: isinstance(item, list),
        "tuple": lambda item: isinstance(item, tuple),
        "dictionary": lambda item: isinstance(item, dict),
        "set": lambda item: isinstance(item, set),
        "instance": lambda item: not isinstance(
            item,
            (
                str, bool, int, float, list, tuple, dict, set,
                _pq_types.FunctionType, type,
            ),
        ),
    }
    predicate = predicates.get(expected_type)
    if predicate is None:
        raise HarnessError(f"unknown symbol type {expected_type}")
    return value if predicate(value) else None


def _pq_seeded_rand_int(seed):
    return _pq_random.Random(seed).randint(1, 6)


def _pq_ceil_mean_and_seeded_index(values, seed):
    if not isinstance(values, (list, tuple)) or not values:
        raise HarnessError(
            "ceilMeanAndSeededIndex requires a non-empty sequence"
        )
    rounded_average = _pq_math.ceil(sum(values) / len(values))
    index = _pq_random.Random(seed).randint(0, len(values) - 1)
    return [rounded_average, values[index]]


def _pq_trusted_reference(name, args):
    canonical_name = (
        "seededRandInt" if name == "seededRandint" else name
    )
    references = {
        "seededRandInt": _pq_seeded_rand_int,
        "ceilMeanAndSeededIndex": _pq_ceil_mean_and_seeded_index,
    }
    function = references.get(canonical_name)
    if function is None:
        raise HarnessError(f"unknown trusted reference {name}")
    return function(*args)


def _pq_capture_call(stdout, function, args):
    capture = stdout.push_capture()
    try:
        result = function(*args)
    finally:
        captured = stdout.pop_capture(capture)
    return result, captured


def _pq_execute_setup(
    operation,
    namespace,
    bindings,
    stdout,
):
    if not isinstance(operation, dict):
        raise HarnessError("setup operation must be an object")
    kind = operation.get("op")
    if kind == "bindValue":
        _pq_add_binding(
            bindings,
            operation.get("bind"),
            _pq_copy_plain(operation.get("value")),
        )
        return
    if kind == "construct":
        class_name = _pq_require_public_name(
            operation.get("className"), "className"
        )
        constructor = _pq_namespace_symbol(
            namespace, class_name, "class"
        )
        if constructor is None:
            raise HarnessError(f"{class_name} is not a class")
        args = [
            _pq_resolve_argument(argument, bindings)
            for argument in operation.get("args", [])
        ]
        _pq_add_binding(
            bindings, operation.get("bind"), constructor(*args)
        )
        return
    if kind == "callFunction":
        function_name = _pq_require_public_name(
            operation.get("function"), "function"
        )
        function = _pq_namespace_symbol(
            namespace, function_name, "function"
        )
        if function is None:
            raise HarnessError(f"{function_name} is not a function")
        args = [
            _pq_resolve_argument(argument, bindings)
            for argument in operation.get("args", [])
        ]
        if operation.get("captureStdoutAs") is not None:
            result, captured = _pq_capture_call(
                stdout, function, args
            )
            _pq_add_binding(
                bindings,
                operation.get("captureStdoutAs"),
                captured,
            )
        else:
            result = function(*args)
        _pq_add_binding(bindings, operation.get("bind"), result)
        return
    if kind == "callMethod":
        target = _pq_resolve_reference(
            operation.get("target"), bindings
        )
        method_name = _pq_require_public_name(
            operation.get("method"), "method"
        )
        method = getattr(target, method_name, None)
        if not callable(method):
            raise HarnessError(f"unknown learner method {method_name}")
        args = [
            _pq_resolve_argument(argument, bindings)
            for argument in operation.get("args", [])
        ]
        _pq_add_binding(
            bindings, operation.get("bind"), method(*args)
        )
        return
    if kind == "snapshot":
        value = _pq_resolve_reference(
            operation.get("target"), bindings
        )
        _pq_add_binding(
            bindings,
            operation.get("bind"),
            _pq_copy_plain(value),
        )
        return
    if kind == "instrumentFunctions":
        names = operation.get("names")
        if not isinstance(names, list) or not names:
            raise HarnessError(
                "instrumentFunctions names must be non-empty"
            )
        trace = []
        for name in names:
            function_name = _pq_require_public_name(
                name, "instrumented function"
            )
            original = _pq_namespace_symbol(
                namespace, function_name, "function"
            )
            if original is None:
                raise HarnessError(
                    f"{function_name} is not a function"
                )

            def wrapper(*args, __name=function_name,
                        __function=original, **kwargs):
                trace.append(__name)
                return __function(*args, **kwargs)

            wrapper.__name__ = original.__name__
            wrapper.__doc__ = original.__doc__
            wrapper.__module__ = original.__module__
            namespace[function_name] = wrapper
        _pq_add_binding(bindings, operation.get("bind"), trace)
        return
    raise HarnessError(f"unknown setup operation {kind}")


def _pq_expected_value(expectation, bindings):
    if _pq_is_reference(expectation):
        return _pq_resolve_reference(expectation, bindings)
    return _pq_resolve_argument(expectation, bindings)


def _pq_values_equal(actual, expected):
    return _pq_plain(actual) == _pq_plain(expected)


def _pq_numeric_output_equal(actual, assertion):
    expected = assertion.get("value")
    if not isinstance(expected, str):
        raise HarnessError("stdoutNumeric value must be a string")
    tolerances = [assertion.get("absoluteTolerance", 1e-9), assertion.get("relativeTolerance", 1e-9)]
    if any(isinstance(value, bool) or not isinstance(value, (int, float)) or not _pq_math.isfinite(value) or value < 0 for value in tolerances):
        raise HarnessError("stdoutNumeric tolerances must be finite non-negative numbers")
    pattern = r"([+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?)"
    actual_parts = _pq_re.split(pattern, actual)
    expected_parts = _pq_re.split(pattern, expected)
    if len(actual_parts) != len(expected_parts) or actual_parts[::2] != expected_parts[::2]:
        return False
    for actual_token, expected_token in zip(actual_parts[1::2], expected_parts[1::2]):
        actual_number, expected_number = float(actual_token), float(expected_token)
        if not _pq_math.isfinite(actual_number) or not _pq_math.isfinite(expected_number):
            return False
        if not _pq_math.isclose(actual_number, expected_number, abs_tol=tolerances[0], rel_tol=tolerances[1]):
            return False
    return True


def _pq_class_scenario(assertion, namespace, bindings):
    class_name = _pq_require_public_name(
        assertion.get("className"), "className"
    )
    constructor = _pq_namespace_symbol(
        namespace, class_name, "class"
    )
    if constructor is None:
        raise HarnessError(f"{class_name} is not a class")
    args = [
        _pq_resolve_argument(argument, bindings)
        for argument in assertion.get("args", [])
    ]
    instance = constructor(*args)
    scenario_bindings = dict(bindings)
    for step in assertion.get("steps", []):
        kind = step.get("op")
        if kind == "call":
            method_name = _pq_require_public_name(
                step.get("method"), "scenario method"
            )
            method = getattr(instance, method_name, None)
            if not callable(method):
                raise HarnessError(
                    f"unknown scenario method {method_name}"
                )
            step_args = [
                _pq_resolve_argument(argument, scenario_bindings)
                for argument in step.get("args", [])
            ]
            _pq_add_binding(
                scenario_bindings,
                step.get("bind"),
                method(*step_args),
            )
        elif kind == "inspectAttribute":
            attribute = _pq_require_public_name(
                step.get("attribute"), "scenario attribute"
            )
            if not hasattr(instance, attribute):
                raise HarnessError(
                    f"unknown scenario attribute {attribute}"
                )
            _pq_add_binding(
                scenario_bindings,
                step.get("bind"),
                getattr(instance, attribute),
            )
        elif kind == "inspectReturn":
            _pq_resolve_reference(
                step.get("actual"), scenario_bindings
            )
        else:
            raise HarnessError(
                f"unknown classScenario step {kind}"
            )
    for expectation in (
        assertion.get("returns", [])
        + assertion.get("attributes", [])
    ):
        actual = _pq_resolve_reference(
            expectation.get("actual"), scenario_bindings
        )
        if "value" in expectation:
            expected = _pq_expected_value(
                expectation["value"], scenario_bindings
            )
        elif "expected" in expectation:
            expected = _pq_resolve_reference(
                expectation["expected"], scenario_bindings
            )
        else:
            raise HarnessError(
                "classScenario expectation has no expected value"
            )
        if not _pq_values_equal(actual, expected):
            return False
    return True


def _pq_evaluate_assertion(
    assertion,
    namespace,
    bindings,
    stdout,
    stderr,
    input_queue,
    safe_files,
):
    if not isinstance(assertion, dict):
        raise HarnessError("assertion must be an object")
    kind = assertion.get("type")
    if kind == "stdoutExact":
        return stdout.normalized() == assertion.get("value")
    if kind == "stdoutNumeric":
        return _pq_numeric_output_equal(stdout.normalized(), assertion)
    if kind == "stderrExact":
        return stderr.normalized() == assertion.get("value")
    if kind == "inputsConsumed":
        return input_queue.index == assertion.get("count")
    if kind == "symbolExists":
        name = _pq_require_public_name(assertion.get("symbol"), "symbol")
        if name not in namespace:
            return False
        return _pq_namespace_symbol(
            namespace,
            name,
            assertion.get("symbolType"),
        ) is not None
    if kind == "namespaceValue":
        path = assertion.get("path")
        root = path.split(".", 1)[0] if isinstance(path, str) else ""
        scope = bindings if root in bindings else namespace
        actual = _pq_resolve_path(scope, path)
        return _pq_values_equal(actual, assertion.get("value"))
    if kind == "callReturn":
        function_name = _pq_require_public_name(
            assertion.get("function"), "function"
        )
        function = _pq_namespace_symbol(
            namespace, function_name, "function"
        )
        if function is None:
            raise HarnessError(f"{function_name} is not a function")
        args = [
            _pq_resolve_argument(argument, bindings)
            for argument in assertion.get("args", [])
        ]
        actual = function(*args)
        if "reference" in assertion:
            expected = _pq_trusted_reference(
                assertion["reference"], args
            )
        elif "value" in assertion:
            expected = assertion["value"]
        else:
            raise HarnessError(
                "callReturn requires value or reference"
            )
        return _pq_values_equal(actual, expected)
    if kind == "callStdout":
        function_name = _pq_require_public_name(
            assertion.get("function"), "function"
        )
        function = _pq_namespace_symbol(
            namespace, function_name, "function"
        )
        if function is None:
            raise HarnessError(f"{function_name} is not a function")
        args = [
            _pq_resolve_argument(argument, bindings)
            for argument in assertion.get("args", [])
        ]
        _, captured = _pq_capture_call(stdout, function, args)
        return captured == assertion.get("value")
    if kind == "classScenario":
        return _pq_class_scenario(
            assertion, namespace, bindings
        )
    if kind == "fileExact":
        expected = assertion.get("value")
        if not isinstance(expected, str):
            raise HarnessError("fileExact value must be a string")
        try:
            actual = safe_files.read_bytes(assertion.get("path"))
        except FileNotFoundError:
            return False
        return actual == expected.encode("utf-8")
    if kind == "fileAbsent":
        return not safe_files.exists(assertion.get("path"))
    if kind == "fileCountAtMost":
        return len(safe_files.files()) <= assertion.get("count")
    if kind == "bindingValue":
        actual = _pq_resolve_reference(
            assertion.get("actual"), bindings
        )
        expected = _pq_expected_value(
            assertion.get("value"), bindings
        )
        return _pq_values_equal(actual, expected)
    if kind == "sameIdentity":
        left = _pq_resolve_reference(
            assertion.get("left"), bindings
        )
        right = _pq_resolve_reference(
            assertion.get("right"), bindings
        )
        return left is right
    if kind == "notMutated":
        actual = _pq_resolve_reference(
            assertion.get("actual"), bindings
        )
        before = _pq_resolve_reference(
            assertion.get("before"), bindings
        )
        return _pq_values_equal(actual, before)
    if kind == "callOrder":
        trace = _pq_resolve_reference(
            assertion.get("trace"), bindings
        )
        return _pq_values_equal(trace, assertion.get("names"))
    if kind == "referenceEqual":
        actual = _pq_resolve_path(
            namespace, assertion.get("actualPath")
        )
        args = [
            _pq_resolve_argument(argument, bindings)
            for argument in assertion.get("args", [])
        ]
        expected = _pq_trusted_reference(
            assertion.get("reference"), args
        )
        return _pq_values_equal(actual, expected)
    raise HarnessError(f"unknown assertion type {kind}")


def _pq_error_details(error, stderr):
    raw_traceback = "".join(
        _pq_traceback.format_exception(
            type(error), error, error.__traceback__
        )
    )
    stderr.write(raw_traceback)
    normalized = stderr.normalized()
    lines = normalized.splitlines()
    technical = "\n".join(lines[-6:])
    error_type = type(error).__name__
    message = _PQ_RUNTIME_MESSAGES.get(
        error_type,
        str(error) or "Python execution stopped with an error.",
    )
    return {
        "type": error_type,
        "message": message,
        "traceback": technical,
    }


def _pq_case_result(
    outcome,
    stdout,
    stderr,
    input_queue,
    started_at,
    error=None,
    failed_assertion=None,
    mismatch=None,
):
    return {
        "outcome": outcome,
        "stdoutBytes": stdout.byte_count,
        "failedAssertion": failed_assertion,
        "mismatch": mismatch,
        "visible": {
            "stdout": stdout.normalized(),
            "stderr": stderr.normalized(),
            "inputs": input_queue.records,
            "error": error,
            "durationMs": max(
                0, (_pq_time.perf_counter() - started_at) * 1000
            ),
            "truncated": stdout.truncated or stderr.truncated,
        },
    }


def _pq_prepare_workspace(request_id, case_id):
    safe_request = _pq_safe_component(
        request_id, "requestId"
    )
    safe_case = _pq_safe_component(case_id, "case id")
    attempt_root = _pq_os.path.join(
        _PQ_WORKSPACE_ROOT, safe_request
    )
    workspace = _pq_os.path.join(attempt_root, safe_case)
    if _pq_os.path.lexists(workspace):
        if _pq_os.path.islink(workspace):
            raise ResourceLimitError(
                "Symbolic links are unavailable in the mission workspace."
            )
        _pq_shutil.rmtree(workspace)
    _pq_os.makedirs(workspace, exist_ok=False)
    return attempt_root, workspace


def _pq_run_case(payload):
    started_at = _pq_time.perf_counter()
    test_case = payload.get("case")
    if not isinstance(test_case, dict):
        raise HarnessError("case must be an object")
    case_id = test_case.get("id")
    stdout_limit = payload.get(
        "stdoutLimit", _PQ_CASE_STDOUT_BYTES
    )
    if (
        not isinstance(stdout_limit, int)
        or stdout_limit < 0
        or stdout_limit > _PQ_CASE_STDOUT_BYTES
    ):
        raise HarnessError("stdout limit is invalid")
    stdout = _PQLimitedStream(stdout_limit)
    stderr = _PQLimitedStream(_PQ_CASE_STDERR_BYTES)
    input_queue = _PQInputQueue(test_case.get("inputs", []))
    attempt_root = None
    workspace = None
    safe_files = None
    previous_directory = _pq_os.getcwd()
    try:
        attempt_root, workspace = _pq_prepare_workspace(
            payload.get("requestId"), case_id
        )
        safe_files = _PQSafeFiles(workspace)
        safe_files.seed(test_case.get("seedFiles", {}))
        _pq_os.chdir(workspace)
        level = payload.get("level")
        validation = payload.get("validation")
        if not isinstance(level, dict) or not isinstance(
            validation, dict
        ):
            raise HarnessError("case payload is invalid")
        policy = validation.get("policy")
        if not isinstance(policy, dict):
            raise HarnessError("validation policy is invalid")

        def print_function(*values, sep=" ", end="\n",
                           file=None, flush=False):
            if file is not None:
                raise TypeError(
                    "print file redirection is unavailable"
                )
            stdout.write(sep.join(str(value) for value in values))
            stdout.write(end)
            if flush:
                stdout.flush()

        output_grading = policy.get("grading") == "output"
        restricted = _pq_output_builtins(
            print_function, input_queue, safe_files.open
        ) if output_grading else _pq_restricted_builtins(
            policy.get("permittedThroughLevel"),
            policy.get("allowedImports", []),
            policy.get("fileAccess", False),
            print_function,
            input_queue,
            safe_files.open,
            policy.get("sourceFeatures"),
        )
        namespace = {
            "__builtins__": restricted,
            "__name__": "__main__",
        }
        code = payload.get("code")
        filename = f"<level-{level.get('id')}>"
        tree = _pq_ast.parse(code, filename=filename, mode="exec")
        compiled = _pq_builtins.compile(
            tree, filename=filename, mode="exec"
        )
        _pq_builtins.exec(compiled, namespace, namespace)
        bindings = {}
        setup = test_case.get("setup", [])
        assertions = test_case.get("assertions", [])
        if not isinstance(setup, list) or not isinstance(
            assertions, list
        ):
            raise HarnessError(
                "case setup and assertions must be arrays"
            )
        if test_case.get("visibility") == "hidden" and setup:
            stdout.clear_visible()
        for operation in setup:
            _pq_execute_setup(
                operation, namespace, bindings, stdout
            )
        if stdout.truncated:
            return _pq_case_result(
                "output_limit",
                stdout,
                stderr,
                input_queue,
                started_at,
                error={
                    "type": "ResourceLimitError",
                    "message": (
                        "Captured output exceeded the allowed limit."
                    ),
                    "traceback": "",
                },
            )
        if output_grading:
            for assertion in assertions:
                # Later file checks describe what a hidden function call would
                # have written. Output grading never makes those calls.
                if assertion.get("type") in {
                    "callReturn", "callStdout", "classScenario"
                }:
                    break
                if assertion.get("type") not in _PQ_OUTPUT_ASSERTIONS:
                    continue
                mismatch = _pq_output_mismatch(assertion, stdout, safe_files)
                if mismatch:
                    return _pq_case_result(
                        "assertion_failed",
                        stdout,
                        stderr,
                        input_queue,
                        started_at,
                        failed_assertion=assertion.get("type"),
                        mismatch=mismatch,
                    )
            assertions = []
        for assertion in assertions:
            if not _pq_evaluate_assertion(
                assertion,
                namespace,
                bindings,
                stdout,
                stderr,
                input_queue,
                safe_files,
            ):
                return _pq_case_result(
                    "assertion_failed",
                    stdout,
                    stderr,
                    input_queue,
                    started_at,
                    failed_assertion=assertion.get("type"),
                )
            if stdout.truncated:
                return _pq_case_result(
                    "output_limit",
                    stdout,
                    stderr,
                    input_queue,
                    started_at,
                    error={
                        "type": "ResourceLimitError",
                        "message": (
                            "Captured output exceeded the allowed limit."
                        ),
                        "traceback": "",
                    },
                )
        safe_files.enforce_workspace_quota()
        return _pq_case_result(
            "passed",
            stdout,
            stderr,
            input_queue,
            started_at,
        )
    except HarnessError as error:
        details = _pq_error_details(error, stderr)
        return _pq_case_result(
            "harness_error",
            stdout,
            stderr,
            input_queue,
            started_at,
            error=details,
        )
    except Exception as error:
        details = _pq_error_details(error, stderr)
        return _pq_case_result(
            "runtime_error",
            stdout,
            stderr,
            input_queue,
            started_at,
            error=details,
        )
    finally:
        if safe_files is not None:
            safe_files.close_all()
        try:
            _pq_os.chdir(previous_directory)
        finally:
            if workspace and _pq_os.path.lexists(workspace):
                if _pq_os.path.islink(workspace):
                    _pq_os.unlink(workspace)
                else:
                    _pq_shutil.rmtree(workspace)
            if (
                attempt_root
                and _pq_os.path.isdir(attempt_root)
                and not _pq_os.listdir(attempt_root)
            ):
                _pq_os.rmdir(attempt_root)


def _pq_run_case_json(payload_json):
    payload = _pq_json.loads(payload_json)
    return _pq_json.dumps(
        _pq_run_case(payload), separators=(",", ":")
    )


def _pq_analyze_source_json(payload_json):
    payload = _pq_json.loads(payload_json)
    return _pq_json.dumps(_pq_analyze_source(payload), separators=(",", ":"))
