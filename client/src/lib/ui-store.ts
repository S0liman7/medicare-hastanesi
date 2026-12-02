import { useSyncExternalStore } from 'react';

/**
 * Open/closed state for app-wide overlays (command palette, MediAsistan panel),
 * so any button on the page can open them without prop drilling.
 */
type Overlay = 'palette' | 'assistant';

const open = new Set<Overlay>();
const listeners = new Set<() => void>();
let version = 0;

function emit() {
  version += 1;
  listeners.forEach((listener) => listener());
}

export function setOverlay(overlay: Overlay, isOpen: boolean): void {
  if (isOpen === open.has(overlay)) return;
  if (isOpen) open.add(overlay);
  else open.delete(overlay);
  emit();
}

export function useOverlay(overlay: Overlay): [boolean, (isOpen: boolean) => void] {
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => version,
  );
  return [open.has(overlay), (isOpen) => setOverlay(overlay, isOpen)];
}
