"use client";
import { useSyncExternalStore } from "react";

function subscribe(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

const getSnapshot = () =>
  document.documentElement.classList.contains("dark-mode");

const getServerSnapshot = () => false;

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const next = !dark;
    const root = document.documentElement;
    root.classList.toggle("dark-mode", next);
    root.classList.toggle("light-mode", !next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      onClick={toggle}
      className="btn btn--outline !px-3 !py-2"
      aria-label="Toggle theme"
      suppressHydrationWarning
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}