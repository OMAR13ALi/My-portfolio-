"use client";

import { X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

import { Terminal } from "@/components/terminal/Terminal";
import { Button } from "@/components/ui/Button";

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

interface TerminalDialogContextValue {
  readonly open: (trigger: HTMLElement, restoreTarget: HTMLElement) => void;
}

const TerminalDialogContext = createContext<TerminalDialogContextValue | null>(null);

export function TerminalDialogProvider({ children }: { readonly children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const restoreTargetRef = useRef<HTMLElement | null>(null);

  const open = useCallback((trigger: HTMLElement, restoreTarget: HTMLElement) => {
    restoreTargetRef.current = restoreTarget ?? trigger;
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    restoreTargetRef.current?.focus();
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [close, isOpen]);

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
    <TerminalDialogContext.Provider value={{ open }}>
      {children}
      {isOpen ? (
        <div className="terminal-dialog-backdrop" role="presentation">
          <div
            className="terminal-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio terminal"
            onKeyDown={trapFocus}
          >
            <button
              type="button"
              className="terminal-dialog__close"
              aria-label="Close terminal"
              onClick={close}
            >
              <X aria-hidden="true" size={20} strokeWidth={1.75} />
            </button>
            <Terminal label="Terminal dialog interface" autoFocus />
          </div>
        </div>
      ) : null}
    </TerminalDialogContext.Provider>
  );
}

interface TerminalDialogTriggerProps {
  readonly children: ReactNode;
  readonly variant?: "primary" | "secondary" | "ghost";
  readonly className?: string;
  readonly label?: string;
  readonly onOpen?: () => void;
  readonly restoreFocusRef?: RefObject<HTMLElement | null>;
}

export function TerminalDialogTrigger({
  children,
  variant = "secondary",
  className,
  label,
  onOpen,
  restoreFocusRef,
}: TerminalDialogTriggerProps) {
  const dialog = useContext(TerminalDialogContext);

  if (!dialog) {
    return (
      <Button
        href="#network"
        variant={variant}
        className={className}
        aria-label={label}
      >
        {children}
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant={variant}
      className={className}
      aria-label={label}
      onClick={(event) => {
        const trigger = event.currentTarget;
        dialog.open(trigger, restoreFocusRef?.current ?? trigger);
        onOpen?.();
      }}
    >
      {children}
    </Button>
  );
}
