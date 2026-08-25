import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

describe("UI primitives", () => {
  it("renders buttons as typed controls or links", () => {
    render(
      <>
        <Button type="button">Run</Button>
        <Button href="#work" variant="secondary">
          View work
        </Button>
      </>,
    );

    expect(screen.getByRole("button", { name: "Run" })).toHaveAttribute(
      "type",
      "button",
    );
    expect(screen.getByRole("link", { name: "View work" })).toHaveAttribute(
      "href",
      "#work",
    );
  });

  it("keeps domain meaning visible in badge text", () => {
    render(<Badge variant="network">Networks</Badge>);

    expect(screen.getByText("Networks")).toHaveClass("badge--network");
  });

  it("applies safe external-link behavior and communicates the new tab", () => {
    render(
      <ExternalLink href="https://example.com">Documentation</ExternalLink>,
    );

    const link = screen.getByRole("link", {
      name: /Documentation.*opens in a new tab/,
    });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("associates a numeric marker with a semantic heading", () => {
    render(
      <SectionHeading
        id="systems-heading"
        number="03"
        title="Systems"
        description="A concise description."
      />,
    );

    expect(screen.getByRole("heading", { level: 2, name: "Systems" })).toHaveAttribute(
      "id",
      "systems-heading",
    );
    expect(screen.getByText("03")).toHaveAttribute("aria-hidden", "true");
  });
});
