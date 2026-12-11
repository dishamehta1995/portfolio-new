"use client";

import { IconButton } from "@/components/ui/IconButton";
import { toggleThemePreference } from "../lib/theme";

export function ThemeToggle() {
  return (
    <IconButton
      className="theme-toggle"
      label="Toggle color theme"
      onClick={toggleThemePreference}
    >
      <svg className="theme-toggle__icon--moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.6 8.6 0 1 0 20.2 15.2Z" />
      </svg>
      <svg className="theme-toggle__icon--sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="3.8" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l-1.42 1.42m11.3-11.3-1.42 1.42" />
      </svg>
    </IconButton>
  );
}
