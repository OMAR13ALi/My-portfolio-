"use client";

import { Terminal } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import { navigationItems, terminalNavigationItem } from "@/lib/navigation";

const observedSectionIds = [
  ...navigationItems.map((item) => item.id),
  terminalNavigationItem.id,
];

export function DesktopNav() {
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveId(visibleEntry.target.id);
        }
      },
      { rootMargin: "-30% 0px -55%", threshold: [0, 0.25, 0.5, 0.75] },
    );

    for (const id of observedSectionIds) {
      const section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="desktop-nav" aria-label="Primary navigation">
      <ul className="nav-list">
        {navigationItems.map((item) => (
          <li key={item.id}>
            <a
              className="nav-link"
              href={item.href}
              aria-current={activeId === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav-actions">
        <Button
          href={terminalNavigationItem.href}
          variant="ghost"
          data-active={activeId === terminalNavigationItem.id}
          aria-label={terminalNavigationItem.label}
        >
          <Terminal aria-hidden="true" size={16} strokeWidth={1.75} />
          &gt;_
        </Button>
        <Button href="#contact" variant="primary">
          Contact
        </Button>
      </div>
    </nav>
  );
}
