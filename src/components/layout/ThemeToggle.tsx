"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle, ready } = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={
        "grid size-9 place-items-center rounded-full border border-line text-muted " +
        "transition-colors duration-200 hover:border-line-strong hover:text-ink " +
        (className ?? "")
      }
    >
      {/* Rendered only once mounted so SSR markup matches the client. */}
      {ready ? (
        theme === "dark" ? (
          <Sun className="size-[1.05rem]" aria-hidden="true" />
        ) : (
          <Moon className="size-[1.05rem]" aria-hidden="true" />
        )
      ) : (
        <span className="size-[1.05rem]" />
      )}
    </button>
  );
}
