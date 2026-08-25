import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import {
  TerminalDialogProvider,
  TerminalDialogTrigger,
} from "@/components/terminal/TerminalDialog";

describe("TerminalDialog", () => {
  it("opens with focus inside, traps focus, closes on Escape, and restores focus", async () => {
    const user = userEvent.setup();
    render(
      <TerminalDialogProvider>
        <TerminalDialogTrigger>Open terminal</TerminalDialogTrigger>
      </TerminalDialogProvider>,
    );

    const trigger = screen.getByRole("button", { name: "Open terminal" });
    await user.click(trigger);

    const dialog = screen.getByRole("dialog", { name: "Portfolio terminal" });
    expect(dialog).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: "Terminal command" }),
    ).toHaveFocus();

    await user.tab({ shift: true });
    expect(screen.getByRole("button", { name: "Close terminal" })).toHaveFocus();
    await user.tab();
    expect(
      screen.getByRole("textbox", { name: "Terminal command" }),
    ).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(dialog).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
