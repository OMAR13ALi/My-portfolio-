import type { FormEvent, KeyboardEvent, RefObject } from "react";

interface TerminalPromptProps {
  readonly id: string;
  readonly value: string;
  readonly inputRef?: RefObject<HTMLInputElement | null>;
  readonly autoFocus?: boolean;
  readonly onChange: (value: string) => void;
  readonly onSubmit: (value: string) => void;
  readonly onPrevious: () => void;
  readonly onNext: () => void;
}

export function TerminalPrompt({
  id,
  value,
  inputRef,
  autoFocus,
  onChange,
  onSubmit,
  onPrevious,
  onNext,
}: TerminalPromptProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      onPrevious();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      onNext();
    }
  };

  return (
    <form className="terminal-prompt-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor={id}>
        Terminal command
      </label>
      <span className="terminal-prompt" aria-hidden="true">
        omar@portfolio:~$
      </span>
      <input
        ref={inputRef}
        id={id}
        type="text"
        value={value}
        autoFocus={autoFocus}
        autoCapitalize="none"
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => onChange(event.currentTarget.value)}
        onKeyDown={handleKeyDown}
      />
      <button type="submit">Run</button>
    </form>
  );
}
