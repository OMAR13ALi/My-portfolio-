import { describe, expect, it } from "vitest";

import { parseTerminalCommand } from "@/lib/terminal/parser";
import {
  createTerminalState,
  TERMINAL_HISTORY_LIMIT,
  terminalReducer,
} from "@/lib/terminal/history";

describe("terminal history reducer", () => {
  it("traverses command history within its boundaries and restores the draft", () => {
    let state = createTerminalState();

    state = terminalReducer(state, {
      type: "submit",
      input: "help",
      result: parseTerminalCommand("help"),
    });
    state = terminalReducer(state, {
      type: "submit",
      input: "projects",
      result: parseTerminalCommand("projects"),
    });
    state = terminalReducer(state, { type: "set-draft", value: "who" });

    state = terminalReducer(state, { type: "history-previous" });
    expect(state.draft).toBe("projects");
    state = terminalReducer(state, { type: "history-previous" });
    expect(state.draft).toBe("help");
    state = terminalReducer(state, { type: "history-previous" });
    expect(state.draft).toBe("help");

    state = terminalReducer(state, { type: "history-next" });
    expect(state.draft).toBe("projects");
    state = terminalReducer(state, { type: "history-next" });
    expect(state.draft).toBe("who");
    state = terminalReducer(state, { type: "history-next" });
    expect(state.draft).toBe("who");
  });

  it("keeps only the most recent bounded output and command entries", () => {
    let state = createTerminalState();

    for (let index = 0; index < TERMINAL_HISTORY_LIMIT + 5; index += 1) {
      const input = index % 2 === 0 ? "help" : "projects";
      state = terminalReducer(state, {
        type: "submit",
        input,
        result: parseTerminalCommand(input),
      });
    }

    expect(state.entries).toHaveLength(TERMINAL_HISTORY_LIMIT);
    expect(state.commandHistory).toHaveLength(TERMINAL_HISTORY_LIMIT);
    expect(state.entries[0]?.id).toBe(6);
  });

  it("does not record blank input", () => {
    const state = terminalReducer(createTerminalState(), {
      type: "submit",
      input: "  ",
      result: parseTerminalCommand("  "),
    });

    expect(state.entries).toEqual([]);
    expect(state.commandHistory).toEqual([]);
    expect(state.announcement).toBe("Enter a command or choose a suggestion.");
  });

  it("clears rendered entries while retaining the concise status announcement", () => {
    let state = terminalReducer(createTerminalState(), {
      type: "submit",
      input: "help",
      result: parseTerminalCommand("help"),
    });

    state = terminalReducer(state, {
      type: "submit",
      input: "clear",
      result: parseTerminalCommand("clear"),
    });

    expect(state.entries).toEqual([]);
    expect(state.announcement).toBe("Terminal history cleared.");
    expect(state.commandHistory.at(-1)).toBe("clear");
  });
});
