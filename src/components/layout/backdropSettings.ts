import { useSyncExternalStore } from "react";

// Backdrop animation preferences, kept in localStorage and shared by the navbar picker and the backdrop.
export type BackdropSettings = { paws: "wander" | "drift"; raccoon: boolean };

const KEY = "backdrop";
const DEFAULT: BackdropSettings = { paws: "wander", raccoon: true };
const listeners = new Set<() => void>();

let raw: string | null = null;
let cached = DEFAULT;

// Re-parse only when the stored string changes, so the snapshot stays referentially stable.
function read(): BackdropSettings {
    const next = localStorage.getItem(KEY);
    if (next !== raw) {
        raw = next;
        try {
            const s = JSON.parse(next ?? "{}");
            cached = { paws: s.paws === "drift" ? "drift" : "wander", raccoon: s.raccoon !== false };
        } catch {
            cached = DEFAULT;
        }
    }
    return cached;
}

function subscribe(fn: () => void) {
    listeners.add(fn);
    window.addEventListener("storage", fn); // other tabs
    return () => { listeners.delete(fn); window.removeEventListener("storage", fn); };
}

export function useBackdropSettings() {
    return useSyncExternalStore(subscribe, read, () => DEFAULT);
}

export function setBackdropSettings(patch: Partial<BackdropSettings>) {
    localStorage.setItem(KEY, JSON.stringify({ ...read(), ...patch }));
    listeners.forEach((fn) => fn());
}
