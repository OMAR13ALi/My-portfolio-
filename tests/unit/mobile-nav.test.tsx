import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { MobileNav } from "@/components/layout/MobileNav";

describe("MobileNav", () => {
  it("opens with an explicit close control and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<MobileNav />);

    const trigger = screen.getByRole("button", {
      name: "Open navigation menu",
    });
    await user.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("dialog", { name: "Navigation menu" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Close navigation menu" }),
    ).toHaveFocus();

    await user.keyboard("{Escape}");

    expect(
      screen.queryByRole("dialog", { name: "Navigation menu" }),
    ).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("traps keyboard focus within the open menu", async () => {
    const user = userEvent.setup();
    render(<MobileNav />);

    await user.click(
      screen.getByRole("button", { name: "Open navigation menu" }),
    );

    const close = screen.getByRole("button", {
      name: "Close navigation menu",
    });
    const contact = screen.getByRole("link", { name: "Contact Omar" });

    expect(close).toHaveFocus();
    await user.tab({ shift: true });
    expect(contact).toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus();
  });

  it("closes after an in-page navigation choice", async () => {
    const user = userEvent.setup();
    render(<MobileNav />);

    await user.click(
      screen.getByRole("button", { name: "Open navigation menu" }),
    );
    await user.click(screen.getByRole("link", { name: "Work" }));

    expect(
      screen.queryByRole("dialog", { name: "Navigation menu" }),
    ).not.toBeInTheDocument();
  });
});
