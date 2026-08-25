"use client";

import { useEffect, useId, useRef } from "react";

import { TerminalHistory } from "@/components/terminal/TerminalHistory";
import { TerminalPrompt } from "@/components/terminal/TerminalPrompt";
import { terminalCommands } from "@/content/terminal";
import { useTerminal } from "@/hooks/useTerminal";

const suggestionNames = [
  "help",
  "whoami",
  "projects",
  "network",
  "ai",
  "contact",
] as const;

const suggestions = suggestionNames.map((name) => {
  const command = terminalCommands.find((candidate) => candidate.name === name);
  if (!command) {
    throw new Error(`Missing terminal command: ${name}`);
  }
  return command;
});

interface TerminalProps {
  readonly label: string;
  readonly autoFocus?: boolean;
}

export function Terminal({ label, autoFocus = false }: TerminalProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const { state, setDraft, submit, showPrevious, showNext } = useTerminal();

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [state.entries]);

  return (
    <div
      className="terminal-window terminal-window--interactive"
      role="region"
      aria-label={label}
    >
      <div className="terminal-window__bar" aria-hidden="true">
        <span>OA / NET-01</span>
        <span>local · read only</span>
      </div>

      <div ref={outputRef} className="terminal-window__output">
        <p className="terminal-line terminal-line--muted">
          Portfolio network interface initialized. Type help to begin.
        </p>
        <TerminalHistory entries={state.entries} />
      </div>

      <TerminalPrompt
        id={inputId}
        value={state.draft}
        inputRef={inputRef}
        autoFocus={autoFocus}
        onChange={setDraft}
        onSubmit={submit}
        onPrevious={showPrevious}
        onNext={showNext}
      />

      <div
        className="terminal-command-chips"
        role="group"
        aria-label="Example commands"
      >
        {suggestions.map((command) => (
          <button
            key={command.name}
            type="button"
            aria-label={`Run ${command.name}`}
            onClick={() => {
              submit(command.name);
              inputRef.current?.focus();
            }}
          >
            {command.name}
          </button>
        ))}
      </div>

      <div className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        {state.announcement}
      </div>
    </div>
  );
}
