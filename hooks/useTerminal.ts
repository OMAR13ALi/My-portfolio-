"use client";

import { useCallback, useReducer } from "react";

import {
  createTerminalState,
  terminalReducer,
} from "@/lib/terminal/history";
import { parseTerminalCommand } from "@/lib/terminal/parser";

export function useTerminal() {
  const [state, dispatch] = useReducer(
    terminalReducer,
    undefined,
    createTerminalState,
  );

  const setDraft = useCallback((value: string) => {
    dispatch({ type: "set-draft", value });
  }, []);

  const submit = useCallback((input: string) => {
    dispatch({
      type: "submit",
      input,
      result: parseTerminalCommand(input),
    });
  }, []);

  const showPrevious = useCallback(() => {
    dispatch({ type: "history-previous" });
  }, []);

  const showNext = useCallback(() => {
    dispatch({ type: "history-next" });
  }, []);

  return { state, setDraft, submit, showPrevious, showNext } as const;
}
