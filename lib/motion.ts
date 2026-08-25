export const motionTokens = {
  micro: 150,
  standard: 260,
  section: 520,
  diagram: 960,
  stagger: 70,
  ease: [0.2, 0.8, 0.2, 1] as const,
} as const;

export const bootSequence = {
  storageKey: "omar-portfolio:boot-complete",
  duration: 2300,
  lines: [
    "INITIALIZING ENGINEERING PROFILE...",
    "> loading software modules...",
    "> network interfaces detected...",
    "> AI engine online...",
    "SYSTEM READY",
  ],
} as const;

export type BootSessionState = "first-visit" | "replay" | "unavailable";
export type BootMode = "play" | "ready";

interface SessionStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function claimBootSession(
  storage: SessionStorageLike | null,
): BootSessionState {
  if (!storage) {
    return "unavailable";
  }

  try {
    if (storage.getItem(bootSequence.storageKey) === "true") {
      return "replay";
    }

    storage.setItem(bootSequence.storageKey, "true");
    return "first-visit";
  } catch {
    return "unavailable";
  }
}

export function resolveBootMode({
  prefersReducedMotion,
  sessionState,
}: {
  readonly prefersReducedMotion: boolean;
  readonly sessionState: BootSessionState;
}): BootMode {
  return !prefersReducedMotion && sessionState === "first-visit"
    ? "play"
    : "ready";
}
