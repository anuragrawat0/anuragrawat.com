import { useSyncExternalStore } from "react";

const STORAGE_KEY = "sound-muted";
const listeners = new Set<() => void>();
let muted: boolean | undefined;

/** Whether the visitor has switched off every sound on the site. */
export function isSoundMuted() {
  if (muted === undefined) {
    try {
      muted = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      muted = false;
    }
  }
  return muted;
}

export function setSoundMuted(next: boolean) {
  muted = next;
  try {
    localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
  } catch {
    // Storage is blocked: the choice lasts until the page is closed
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useSoundMuted() {
  return useSyncExternalStore(subscribe, isSoundMuted, () => false);
}
