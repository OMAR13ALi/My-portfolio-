import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Terminal } from "@/components/terminal/Terminal";
import { projects } from "@/content/projects";

describe("Terminal", () => {
  it("submits a command and renders typed output", async () => {
    const user = userEvent.setup();
    render(<Terminal label="Portfolio terminal" />);

    const input = screen.getByRole("textbox", { name: "Terminal command" });
    await user.type(input, "help{Enter}");

    const history = screen.getByLabelText("Terminal history");
    expect(within(history).getByText("omar@portfolio:~$ help")).toBeInTheDocument();
    expect(within(history).getByText("projects")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("announces blank input without adding a history entry", async () => {
    const user = userEvent.setup();
    render(<Terminal label="Portfolio terminal" />);

    await user.type(
      screen.getByRole("textbox", { name: "Terminal command" }),
      "   {Enter}",
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      "Enter a command or choose a suggestion.",
    );
    expect(screen.getByLabelText("Terminal history")).toBeEmptyDOMElement();
  });

  it("runs a tappable suggestion and keeps long output links reachable", async () => {
    const user = userEvent.setup();
    render(<Terminal label="Portfolio terminal" />);

    await user.click(screen.getByRole("button", { name: "Run projects" }));
    for (const project of projects) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }

    await user.click(screen.getByRole("button", { name: "Run contact" }));
    expect(screen.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/OMAR13ALi",
    );
  });

  it("supports Up and Down command traversal with draft restoration", async () => {
    const user = userEvent.setup();
    render(<Terminal label="Portfolio terminal" />);

    const input = screen.getByRole("textbox", { name: "Terminal command" });
    await user.type(input, "help{Enter}projects{Enter}who");
    await user.keyboard("{ArrowUp}");
    expect(input).toHaveValue("projects");
    await user.keyboard("{ArrowUp}");
    expect(input).toHaveValue("help");
    await user.keyboard("{ArrowDown}{ArrowDown}");
    expect(input).toHaveValue("who");
  });

  it("clears visual history and announces only the new status", async () => {
    const user = userEvent.setup();
    render(<Terminal label="Portfolio terminal" />);

    const input = screen.getByRole("textbox", { name: "Terminal command" });
    await user.type(input, "whoami{Enter}");
    expect(screen.getByRole("status")).toHaveTextContent("whoami output ready.");

    await user.type(input, "clear{Enter}");
    expect(screen.getByLabelText("Terminal history")).toBeEmptyDOMElement();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Terminal history cleared.",
    );
  });
});
