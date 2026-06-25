"use client";

import { LayoutDashboard, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside
      className="hidden md:flex flex-col w-60 h-full shrink-0 apple-blur"
      style={{
        background: "var(--sidebar)",
        borderRight: "1px solid var(--sidebar-border)",
      }}
    >
      <div
        className="flex items-center gap-2.5 px-5 py-4"
        style={{ borderBottom: "1px solid var(--sidebar-border)" }}
      >
        <div
          className="flex h-8 w-8 items-center justify-center rounded-[10px] text-sm font-bold text-white shrink-0"
          style={{
            background: "linear-gradient(145deg, #0071e3 0%, #42a5f5 100%)",
            boxShadow: "0 2px 8px rgba(0,113,227,0.35)",
          }}
        >
          S
        </div>
        <div>
          <p
            className="text-sm font-semibold leading-tight"
            style={{ color: "var(--foreground)", letterSpacing: "-0.02em" }}
          >
            Study Planner
          </p>
          <p
            className="text-[11px] leading-tight"
            style={{ color: "var(--muted-foreground)" }}
          >
            Workspace
          </p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        <p
          className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-widest"
          style={{ color: "var(--muted-foreground)" }}
        >
          Menu
        </p>

        <a
          href="#"
          className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-sm font-medium transition-all"
          style={{
            background: "rgba(0, 113, 227, 0.1)",
            color: "var(--apple-blue, #0071e3)",
          }}
        >
          <LayoutDashboard className="h-4 w-4 shrink-0" />
          Dashboard
        </a>

        <a
          href="#"
          className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-sm font-medium transition-all"
          style={{ color: "var(--muted-foreground)" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "var(--sidebar-accent)";
            (e.currentTarget as HTMLAnchorElement).style.color = "var(--foreground)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
            (e.currentTarget as HTMLAnchorElement).style.color = "var(--muted-foreground)";
          }}
        >
          <Settings className="h-4 w-4 shrink-0" />
          Settings
        </a>
      </nav>

      <div
        className="px-4 py-4 flex items-center gap-3"
        style={{ borderTop: "1px solid var(--sidebar-border)" }}
      >
        <div
          className="h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold text-white"
          style={{ background: "linear-gradient(135deg, #6e6e73 0%, #3a3a3c 100%)" }}
        >
          S
        </div>
        <div className="min-w-0">
          <p
            className="text-sm font-medium truncate"
            style={{ color: "var(--foreground)", letterSpacing: "-0.01em" }}
          >
            Student Account
          </p>
          <p
            className="text-[11px] truncate"
            style={{ color: "var(--muted-foreground)" }}
          >
            Workspace View
          </p>
        </div>
      </div>
    </aside>
  );
}