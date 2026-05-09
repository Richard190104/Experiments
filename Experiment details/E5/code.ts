type NodeKind =
  | "Program"
  | "FunctionDeclaration"
  | "BlockStatement"
  | "IfStatement"
  | "ForStatement"
  | "WhileStatement"
  | "DoWhileStatement"
  | "SwitchStatement"
  | "TryStatement"
  | "ReturnStatement"
  | "ThrowStatement"
  | "BreakStatement"
  | "ContinueStatement"
  | "ExpressionStatement"
  | "VariableDeclaration"
  | "CallExpression"
  | "AwaitExpression"
  | "AssignmentExpression";

type ParentKind =
  | "None"
  | "Program"
  | "FunctionDeclaration"
  | "BlockStatement"
  | "IfStatement"
  | "Loop"
  | "SwitchStatement"
  | "TryBlock"
  | "CatchBlock"
  | "FinallyBlock";

type DiagramMode = "BASIC" | "DETAILED" | "DEBUG";
type Complexity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

type AstNodeInput = {
  nodeKind: NodeKind;
  parentKind: ParentKind;
  diagramMode: DiagramMode;
  complexity: Complexity;

  depth: number;
  childCount: number;
  siblingIndex: number;
  branchCount: number;
  loopDepth: number;
  estimatedStatements: number;

  isAsyncFunction: boolean;
  isExported: boolean;
  isNestedFunction: boolean;
  isConditionConstant: boolean;
  conditionValue: boolean | null;

  hasElseBranch: boolean;
  hasDefaultCase: boolean;
  hasCatchBlock: boolean;
  hasFinallyBlock: boolean;
  hasReturnValue: boolean;
  hasSideEffects: boolean;
  hasAwait: boolean;
  hasRecursiveCall: boolean;
  hasUnreachableCodeAfter: boolean;

  isGeneratedCode: boolean;
  isTestFile: boolean;
  shouldInlineSmallBlocks: boolean;
  shouldCollapseTrivialNodes: boolean;
  shouldShowExceptions: boolean;
  shouldPreserveDebugNodes: boolean;
};

function classifyAstNodeForActivityDiagram(input: AstNodeInput): string {
  if (input.depth < 0) {
    return "INVALID_DEPTH";
  }

  if (input.childCount < 0 || input.branchCount < 0 || input.estimatedStatements < 0) {
    return "INVALID_AST_COUNTS";
  }

  if (input.loopDepth < 0) {
    return "INVALID_LOOP_DEPTH";
  }

  if (input.isGeneratedCode && input.diagramMode !== "DEBUG") {
    return "SKIP_GENERATED_CODE";
  }

  if (input.isTestFile && input.diagramMode === "BASIC") {
    return "SKIP_TEST_HELPER_FLOW";
  }

  if (input.depth > 12) {
    if (input.diagramMode === "DEBUG") {
      return "DEBUG_DEEP_NODE";
    }

    return "COLLAPSE_TOO_DEEP";
  }

  if (input.complexity === "CRITICAL") {
    if (
      input.diagramMode === "DEBUG" &&
      input.shouldPreserveDebugNodes
    ) {
      return "DEBUG_CRITICAL_NODE";
    }

    return "REQUIRE_MANUAL_DIAGRAM_REVIEW";
  }

  if (input.nodeKind === "Program") {
    if (input.childCount === 0) {
      return "EMPTY_PROGRAM";
    }

    if (input.estimatedStatements > 200) {
      if (input.diagramMode === "DETAILED") {
        return "PROGRAM_SPLIT_INTO_SUBDIAGRAMS";
      }

      return "PROGRAM_SUMMARY_NODE";
    }

    return "PROGRAM_ENTRY";
  }

  if (input.nodeKind === "FunctionDeclaration") {
    if (input.isNestedFunction) {
      if (input.diagramMode === "BASIC") {
        return "COLLAPSE_NESTED_FUNCTION";
      }

      if (input.hasRecursiveCall) {
        return "NESTED_RECURSIVE_FUNCTION_REVIEW";
      }

      return "NESTED_FUNCTION_SUBFLOW";
    }

    if (input.isAsyncFunction) {
      if (input.hasAwait) {
        return "ASYNC_FUNCTION_WITH_AWAIT_FLOW";
      }

      return "ASYNC_FUNCTION_NO_AWAIT_WARNING";
    }

    if (input.isExported && input.diagramMode !== "BASIC") {
      return "EXPORTED_FUNCTION_ENTRY";
    }

    return "FUNCTION_ENTRY";
  }

  if (input.nodeKind === "BlockStatement") {
    if (input.childCount === 0) {
      return "EMPTY_BLOCK_NODE";
    }

    if (
      input.shouldInlineSmallBlocks &&
      input.childCount <= 2 &&
      input.complexity === "LOW"
    ) {
      return "INLINE_SMALL_BLOCK";
    }

    if (input.childCount > 20) {
      return "BLOCK_SPLIT_REQUIRED";
    }

    return "BLOCK_SEQUENCE";
  }

  if (input.nodeKind === "IfStatement") {
    if (input.isConditionConstant) {
      if (input.conditionValue === true) {
        return "CONSTANT_TRUE_BRANCH_ONLY";
      }

      if (input.conditionValue === false) {
        return "CONSTANT_FALSE_BRANCH_ONLY";
      }

      return "CONSTANT_CONDITION_UNKNOWN";
    }

    if (!input.hasElseBranch) {
      if (
        input.shouldCollapseTrivialNodes &&
        input.estimatedStatements <= 1
      ) {
        return "COLLAPSE_SIMPLE_IF";
      }

      return "IF_WITHOUT_ELSE";
    }

    if (input.branchCount > 4) {
      return "COMPLEX_IF_BRANCH_REVIEW";
    }

    return "IF_ELSE_DECISION";
  }

  if (
    input.nodeKind === "ForStatement" ||
    input.nodeKind === "WhileStatement" ||
    input.nodeKind === "DoWhileStatement"
  ) {
    if (input.loopDepth >= 3) {
      if (input.diagramMode === "DEBUG") {
        return "DEBUG_NESTED_LOOP";
      }

      return "NESTED_LOOP_COLLAPSED";
    }

    if (input.hasUnreachableCodeAfter) {
      return "LOOP_WITH_UNREACHABLE_FOLLOWUP";
    }

    if (
      input.nodeKind === "DoWhileStatement" &&
      input.isConditionConstant &&
      input.conditionValue === false
    ) {
      return "DO_WHILE_RUNS_ONCE";
    }

    if (
      input.isConditionConstant &&
      input.conditionValue === true
    ) {
      return "POTENTIAL_INFINITE_LOOP";
    }

    return "LOOP_NODE";
  }

  if (input.nodeKind === "SwitchStatement") {
    if (input.branchCount === 0) {
      return "EMPTY_SWITCH";
    }

    if (!input.hasDefaultCase) {
      if (input.branchCount > 3) {
        return "SWITCH_MISSING_DEFAULT_REVIEW";
      }

      return "SWITCH_WITHOUT_DEFAULT";
    }

    if (input.branchCount > 8) {
      return "SWITCH_SPLIT_REQUIRED";
    }

    return "SWITCH_DECISION";
  }

  if (input.nodeKind === "TryStatement") {
    if (!input.shouldShowExceptions) {
      return "COLLAPSE_EXCEPTION_FLOW";
    }

    if (!input.hasCatchBlock && !input.hasFinallyBlock) {
      return "INVALID_TRY_WITHOUT_HANDLER";
    }

    if (input.hasCatchBlock && input.hasFinallyBlock) {
      return "TRY_CATCH_FINALLY_FLOW";
    }

    if (input.hasCatchBlock) {
      return "TRY_CATCH_FLOW";
    }

    return "TRY_FINALLY_FLOW";
  }

  if (input.nodeKind === "ReturnStatement") {
    if (input.parentKind === "FinallyBlock") {
      return "RETURN_IN_FINALLY_WARNING";
    }

    if (input.hasUnreachableCodeAfter) {
      return "RETURN_TERMINATES_WITH_UNREACHABLE_CODE";
    }

    if (input.hasReturnValue) {
      return "RETURN_VALUE_EXIT";
    }

    return "RETURN_EXIT";
  }

  if (input.nodeKind === "ThrowStatement") {
    if (!input.shouldShowExceptions) {
      return "THROW_COLLAPSED";
    }

    if (input.parentKind === "CatchBlock") {
      return "RETHROW_EXCEPTION_FLOW";
    }

    return "THROW_EXCEPTION_FLOW";
  }

  if (input.nodeKind === "BreakStatement") {
    if (input.parentKind === "SwitchStatement") {
      return "SWITCH_BREAK_EXIT";
    }

    if (input.parentKind === "Loop") {
      return "LOOP_BREAK_EXIT";
    }

    return "BREAK_OUT_OF_CONTEXT_WARNING";
  }

  if (input.nodeKind === "ContinueStatement") {
    if (input.parentKind === "Loop") {
      return "LOOP_CONTINUE_EDGE";
    }

    return "CONTINUE_OUT_OF_CONTEXT_WARNING";
  }

  if (input.nodeKind === "VariableDeclaration") {
    if (
      input.shouldCollapseTrivialNodes &&
      !input.hasSideEffects &&
      input.diagramMode === "BASIC"
    ) {
      return "COLLAPSE_TRIVIAL_DECLARATION";
    }

    if (input.hasSideEffects) {
      return "DECLARATION_WITH_SIDE_EFFECTS";
    }

    return "VARIABLE_DECLARATION_NODE";
  }

  if (input.nodeKind === "ExpressionStatement") {
    if (
      input.shouldCollapseTrivialNodes &&
      !input.hasSideEffects
    ) {
      return "COLLAPSE_TRIVIAL_EXPRESSION";
    }

    if (input.hasAwait) {
      return "EXPRESSION_AWAIT_NODE";
    }

    if (input.hasSideEffects) {
      return "EXPRESSION_ACTION_NODE";
    }

    return "EXPRESSION_NODE";
  }

  if (input.nodeKind === "CallExpression") {
    if (input.hasRecursiveCall) {
      return "RECURSIVE_CALL_NODE";
    }

    if (input.hasAwait) {
      return "AWAITED_CALL_NODE";
    }

    if (input.hasSideEffects) {
      return "CALL_ACTION_NODE";
    }

    return "PURE_CALL_COLLAPSED";
  }

  if (input.nodeKind === "AwaitExpression") {
    if (!input.isAsyncFunction) {
      return "AWAIT_OUTSIDE_ASYNC_WARNING";
    }

    return "AWAIT_ASYNC_STEP";
  }

  if (input.nodeKind === "AssignmentExpression") {
    if (input.hasSideEffects) {
      return "ASSIGNMENT_ACTION_NODE";
    }

    return "ASSIGNMENT_NODE";
  }

  return "UNKNOWN_AST_NODE";
}