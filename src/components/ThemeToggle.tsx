"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { motion, AnimatePresence } from "framer-motion";
import type { Locale } from "@/lib/i18n";

const LABELS: Record<Locale, { toLight: string; toDark: string }> = {
  tr: { toLight: "Açık temaya geç", toDark: "Koyu temaya geç" },
  en: { toLight: "Switch to light theme", toDark: "Switch to dark theme" },
  de: { toLight: "Zum hellen Design wechseln", toDark: "Zum dunklen Design wechseln" },
  ar: { toLight: "التبديل إلى الوضع الفاتح", toDark: "التبديل إلى الوضع الداكن" },
};

export function ThemeToggle({
  className = "",
  locale = "tr",
}: {
  className?: string;
  locale?: Locale;
}) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? LABELS[locale].toLight : LABELS[locale].toDark}
      title={isDark ? LABELS[locale].toLight : LABELS[locale].toDark}
      className={`relative w-9 h-9 flex items-center justify-center rounded-md text-[var(--fg-muted)] hover:text-[var(--accent)] hover:bg-[var(--bg-card)] transition-colors ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex"
        >
          {isDark ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
