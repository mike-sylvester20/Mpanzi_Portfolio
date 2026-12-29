"use client";
import { useSyncExternalStore } from "react";
const key = "mpanzi-motion";
const query = "(prefers-reduced-motion: reduce)";
let session: boolean | undefined;
export function allowMotion() {
  if (matchMedia(query).matches) return false;
  try {
    const saved = localStorage.getItem(key);
    if (saved !== null) return saved === "on";
  } catch {}
  return (
    session ??
    !(navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData
  );
}
export function setMotion(on: boolean) {
  session = on;
  try {
    localStorage.setItem(key, on ? "on" : "off");
  } catch {}
  window.dispatchEvent(new Event(key));
}
function listen(change: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", change);
  window.addEventListener(key, change);
  window.addEventListener("storage", change);
  return () => {
    media.removeEventListener("change", change);
    window.removeEventListener(key, change);
    window.removeEventListener("storage", change);
  };
}
export function useMotion() {
  return useSyncExternalStore(listen, allowMotion, () => false);
}
