import { describe, expect, it } from "vitest";

import { terminalCommands, terminalContent } from "@/content/terminal";
import { parseTerminalCommand } from "@/lib/terminal/parser";

describe("parseTerminalCommand", () => {
  it("trims whitespace and matches commands without case sensitivity", () => {
    expect(parseTerminalCommand("  PrOjEcTs  ")).toEqual({
      kind: "render",
      command: "projects",
      content: terminalContent.projects,
    });
  });

  it.each(
    terminalCommands.filter((command) => command.action === "render"),
  )("returns typed local content for $name", (command) => {
    expect(parseTerminalCommand(command.name)).toEqual({
      kind: "render",
      command: command.name,
      content: terminalContent[command.contentKey],
    });
  });

  it("accepts the documented project and skill aliases", () => {
    expect(parseTerminalCommand("show projects")).toEqual({
      kind: "render",
      command: "projects",
      content: terminalContent.projects,
    });
    expect(parseTerminalCommand("SHOW SKILLS")).toEqual({
      kind: "render",
      command: "skills",
      content: terminalContent.skills,
    });
  });

  it("returns a helpful local error for unknown input", () => {
    expect(parseTerminalCommand("rm -rf /")).toEqual({
      kind: "unknown",
      input: "rm -rf /",
      message: "Command not found: rm -rf /. Type help to list available commands.",
    });
  });

  it("returns a status for blank input without creating output", () => {
    expect(parseTerminalCommand("   ")).toEqual({
      kind: "blank",
      message: "Enter a command or choose a suggestion.",
    });
  });

  it("returns a clear status action", () => {
    expect(parseTerminalCommand("CLEAR")).toEqual({
      kind: "clear",
      command: "clear",
      message: "Terminal history cleared.",
    });
  });
});
