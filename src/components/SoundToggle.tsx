"use client";

import { bind, play, setEnabled, unlock } from "cuelume";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { makeFrogReact } from "@/lib/frogReaction";

const STORAGE_KEY = "sound";
const CHANGE_EVENT = "soundchange";

const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

const isEnabled = () => localStorage.getItem(STORAGE_KEY) !== "off";

/**
 * Turns interaction sounds on or off, and wires the elements that carry a
 * data-cuelume-* attribute. See https://github.com/danielwh2/cuelume.
 */
export default function SoundToggle({ label }: { label: string }) {
  const enabled = useSyncExternalStore(subscribe, isEnabled, () => true);

  useEffect(() => bind(), []);
  useEffect(() => setEnabled(enabled), [enabled]);

  const handleToggle = () => {
    const next = !enabled;
    localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    window.dispatchEvent(new Event(CHANGE_EVENT));
    makeFrogReact(next ? "wink" : "ears");
    if (next) {
      setEnabled(true);
      void unlock();
      play("toggle", { emphasis: "subtle" });
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      aria-pressed={enabled}
      className="flex h-9 w-9 items-center justify-center text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
    >
      {enabled ? (
        <Volume2 className="h-4 w-4" />
      ) : (
        <VolumeX className="h-4 w-4" />
      )}
    </button>
  );
}
