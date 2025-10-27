"use client";

import { useTheme } from "@/app/theme-provider";
// Fixed theme-toggle edge cases


export function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    const icon = theme === "dark" ? "☀️" : "🌙";
    const label = theme === "dark" ? "Light" : "Dark";

    return (
        <button
            onClick={toggleTheme}
            className="rounded-lg border-2 border-black bg-white px-4 py-2 text-sm font-black text-black shadow-brutalist transition-all hover:bg-gray-100 hover:shadow-brutalist-lg"
            aria-label={`Switch to ${label} mode`}
        >
            <span aria-hidden className="text-lg">{icon}</span>
            <span className="ml-2 hidden sm:inline font-black">{label.toUpperCase()}</span>
        </button>
    );
}


