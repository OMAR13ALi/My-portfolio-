"use client";

import { Menu, Terminal, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { TerminalDialogTrigger } from "@/components/terminal/TerminalDialog";
import { navigationItems } from "@/lib/navigation";

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((restoreFocus = true) => {
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [closeMenu, isOpen]);

  const trapFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") {
      return;
    }

    const focusableElements = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(focusableSelector),
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements.at(-1);

    if (!firstElement || !lastElement) {
      return;
    }

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  return (
    <div className="mobile-nav">
      <button
        ref={triggerRef}
        className="mobile-menu-trigger"
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen(true)}
      >
        <Menu aria-hidden="true" size={20} strokeWidth={1.75} />
      </button>

      {isOpen ? (
        <div
          id="mobile-navigation"
          className="mobile-menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onKeyDown={trapFocus}
        >
          <div className="mobile-menu-header">
            <span className="mobile-menu-label">Navigate / index</span>
            <button
              ref={closeRef}
              className="mobile-menu-close"
              type="button"
              aria-label="Close navigation menu"
              onClick={() => closeMenu()}
            >
              <X aria-hidden="true" size={20} strokeWidth={1.75} />
            </button>
          </div>

          <nav aria-label="Mobile navigation">
            <ul className="mobile-nav-list">
              {navigationItems.map((item, index) => (
                <li key={item.id}>
                  <a
                    className="mobile-nav-link"
                    href={item.href}
                    data-index={String(index + 1).padStart(2, "0")}
                    onClick={() => closeMenu(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-menu-footer">
            <TerminalDialogTrigger
              restoreFocusRef={triggerRef}
              onOpen={() => closeMenu(false)}
            >
              <Terminal aria-hidden="true" size={16} strokeWidth={1.75} />
              Open terminal
            </TerminalDialogTrigger>
            <Button href="#contact" onClick={() => closeMenu(false)}>
              Contact Omar
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
