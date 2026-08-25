import type { TerminalParseResult } from "@/lib/terminal/parser";

export const TERMINAL_HISTORY_LIMIT = 20;

export type TerminalOutputResult = Extract<
  TerminalParseResult,
  { readonly kind: "render" | "unknown" }
>;

export interface TerminalHistoryEntry {
  readonly id: number;
  readonly input: string;
  readonly result: TerminalOutputResult;
}

export interface TerminalState {
  readonly entries: readonly TerminalHistoryEntry[];
  readonly commandHistory: readonly string[];
  readonly draft: string;
  readonly historyIndex: number | null;
  readonly historyDraft: string;
  readonly announcement: string;
  readonly nextEntryId: number;
}

export type TerminalAction =
  | {
      readonly type: "submit";
      readonly input: string;
      readonly result: TerminalParseResult;
    }
  | { readonly type: "set-draft"; readonly value: string }
  | { readonly type: "history-previous" }
  | { readonly type: "history-next" };

export function createTerminalState(): TerminalState {
  return {
    entries: [],
    commandHistory: [],
    draft: "",
    historyIndex: null,
    historyDraft: "",
    announcement: "",
    nextEntryId: 1,
  };
}

function appendCommand(
  commandHistory: readonly string[],
  input: string,
): readonly string[] {
  return [...commandHistory, input.trim()].slice(-TERMINAL_HISTORY_LIMIT);
}

export function terminalReducer(
  state: TerminalState,
  action: TerminalAction,
): TerminalState {
  if (action.type === "set-draft") {
    return {
      ...state,
      draft: action.value,
      historyIndex: null,
      historyDraft: "",
    };
  }

  if (action.type === "history-previous") {
    if (state.commandHistory.length === 0) {
      return state;
    }

    const nextIndex =
      state.historyIndex === null
        ? state.commandHistory.length - 1
        : Math.max(0, state.historyIndex - 1);

    return {
      ...state,
      historyIndex: nextIndex,
      historyDraft:
        state.historyIndex === null ? state.draft : state.historyDraft,
      draft: state.commandHistory[nextIndex] ?? state.draft,
    };
  }

  if (action.type === "history-next") {
    if (state.historyIndex === null) {
      return state;
    }

    const nextIndex = state.historyIndex + 1;
    if (nextIndex >= state.commandHistory.length) {
      return {
        ...state,
        historyIndex: null,
        draft: state.historyDraft,
        historyDraft: "",
      };
    }

    return {
      ...state,
      historyIndex: nextIndex,
      draft: state.commandHistory[nextIndex] ?? state.draft,
    };
  }

  const { input, result } = action;

  if (result.kind === "blank") {
    return {
      ...state,
      draft: "",
      historyIndex: null,
      historyDraft: "",
      announcement: result.message,
    };
  }

  const commandHistory = appendCommand(state.commandHistory, input);

  if (result.kind === "clear") {
    return {
      ...state,
      entries: [],
      commandHistory,
      draft: "",
      historyIndex: null,
      historyDraft: "",
      announcement: result.message,
    };
  }

  const announcement =
    result.kind === "unknown"
      ? result.message
      : `${result.command} output ready.`;

  return {
    ...state,
    entries: [
      ...state.entries,
      { id: state.nextEntryId, input: input.trim(), result },
    ].slice(-TERMINAL_HISTORY_LIMIT),
    commandHistory,
    draft: "",
    historyIndex: null,
    historyDraft: "",
    announcement,
    nextEntryId: state.nextEntryId + 1,
  };
}
