"use client";

import { useEffect, useState } from "react";
import { Search, Sun, Moon } from "lucide-react";
import AddTaskModal from "@/components/task/AddTaskModal";

interface NavbarProps {
  onAddTask: (task: any) => void;
}

export default function Navbar({ onAddTask }: NavbarProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = stored === "dark" || (!stored && prefersDark);
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header
      className="sticky top-0 z-40 flex h-[52px] items-center justify-between px-6 apple-blur"
      style={{
        background: "var(--sidebar)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="relative w-full max-w-[280px]">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5"
          style={{ color: "var(--muted-foreground)" }}
        />
        <input
          type="text"
          placeholder="Search tasks…"
          className="w-full rounded-lg py-1.5 pl-8 pr-3 text-sm outline-none transition-all"
          style={{
            background: "var(--input)",
            color: "var(--foreground)",
            border: "1px solid transparent",
            letterSpacing: "-0.01em",
          }}
          onFocus={(e) => {
            e.target.style.border = "1px solid var(--apple-blue)";
            e.target.style.background = "var(--card)";
          }}
          onBlur={(e) => {
            e.target.style.border = "1px solid transparent";
            e.target.style.background = "var(--input)";
          }}
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="flex h-8 w-8 items-center justify-center rounded-full transition-all"
          style={{ background: "var(--input)", color: "var(--muted-foreground)" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "var(--accent)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--foreground)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "var(--input)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-foreground)";
          }}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <AddTaskModal onAddTask={onAddTask} />
      </div>
    </header>
  );
}