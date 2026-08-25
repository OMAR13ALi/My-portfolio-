import { terminalCommands, terminalContent } from "@/content/terminal";
import type {
  TerminalCommandName,
  TerminalContentKey,
  TerminalContentRegistry,
} from "@/types/content";

export type TerminalRenderResult = {
  [Command in TerminalContentKey]: {
    readonly kind: "render";
    readonly command: Command;
    readonly content: TerminalContentRegistry[Command];
  };
}[TerminalContentKey];

export type TerminalParseResult =
  | TerminalRenderResult
  | {
      readonly kind: "clear";
      readonly command: "clear";
      readonly message: string;
    }
  | {
      readonly kind: "blank";
      readonly message: string;
    }
  | {
      readonly kind: "unknown";
      readonly input: string;
      readonly message: string;
    };

const commandByInput = new Map<string, TerminalCommandName>();

for (const command of terminalCommands) {
  commandByInput.set(command.name, command.name);
  for (const alias of command.aliases) {
    commandByInput.set(alias, command.name);
  }
}

function createRenderResult<Command extends TerminalContentKey>(
  command: Command,
): Extract<TerminalRenderResult, { readonly command: Command }> {
  return {
    kind: "render",
    command,
    content: terminalContent[command],
  } as Extract<TerminalRenderResult, { readonly command: Command }>;
}

export function parseTerminalCommand(input: string): TerminalParseResult {
  const normalizedInput = input.trim().toLowerCase();

  if (!normalizedInput) {
    return {
      kind: "blank",
      message: "Enter a command or choose a suggestion.",
    };
  }

  const commandName = commandByInput.get(normalizedInput);

  if (!commandName) {
    return {
      kind: "unknown",
      input: input.trim(),
      message: `Command not found: ${input.trim()}. Type help to list available commands.`,
    };
  }

  if (commandName === "clear") {
    return {
      kind: "clear",
      command: "clear",
      message: "Terminal history cleared.",
    };
  }

  return createRenderResult(commandName);
}
