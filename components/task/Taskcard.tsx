"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2, Edit2, Calendar } from "lucide-react";

interface TaskCardProps {
  task: any;
  onDelete: (id: number) => void;
  onToggleComplete: (id: number) => void;
  onEdit: () => void;
}

const priorityConfig = {
  High: {
    label: "High",
    bg: "rgba(255, 59, 48, 0.1)",
    color: "#ff3b30",
    dot: "#ff3b30",
  },
  Medium: {
    label: "Medium",
    bg: "rgba(255, 149, 0, 0.1)",
    color: "#ff9500",
    dot: "#ff9500",
  },
  Low: {
    label: "Low",
    bg: "rgba(52, 199, 89, 0.1)",
    color: "#34c759",
    dot: "#34c759",
  },
};

export default function TaskCard({ task, onDelete, onToggleComplete, onEdit }: TaskCardProps) {
  const priority = priorityConfig[task.priority as keyof typeof priorityConfig] || priorityConfig.Medium;

  return (
    <div
      className="apple-card flex flex-col gap-0 overflow-hidden"
      style={{
        opacity: task.completed ? 0.55 : 1,
        transition: "opacity 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 flex-1 min-w-0">
            <Checkbox
              checked={task.completed}
              onCheckedChange={() => onToggleComplete(task.id)}
              className="mt-0.5 shrink-0"
            />
            <p
              className="text-sm font-semibold leading-snug"
              style={{
                color: task.completed ? "var(--muted-foreground)" : "var(--foreground)",
                textDecoration: task.completed ? "line-through" : "none",
                letterSpacing: "-0.015em",
              }}
            >
              {task.title}
            </p>
          </div>

          <span
            className="shrink-0 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium"
            style={{ background: priority.bg, color: priority.color }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full shrink-0"
              style={{ background: priority.dot }}
            />
            {priority.label}
          </span>
        </div>

        {task.description && (
          <p
            className="mt-2.5 text-[13px] leading-relaxed ml-[1.375rem]"
            style={{ color: "var(--muted-foreground)" }}
          >
            {task.description}
          </p>
        )}
      </div>

      <div
        className="flex items-center justify-between px-4 py-2.5"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div
          className="flex items-center gap-1.5 text-[12px]"
          style={{ color: "var(--muted-foreground)" }}
        >
          <Calendar className="h-3 w-3 shrink-0" />
          <span>{task.dueDate || "No date"}</span>
        </div>

        <div className="flex items-center gap-0.5">
          <button
            onClick={onEdit}
            className="flex h-7 w-7 items-center justify-center rounded-lg transition-all"
            style={{ color: "var(--muted-foreground)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "var(--accent)";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--foreground)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-foreground)";
            }}
            aria-label="Edit task"
          >
            <Edit2 className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={() => onDelete(task.id)}
            className="flex h-7 w-7 items-center justify-center rounded-lg transition-all"
            style={{ color: "var(--muted-foreground)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(255, 59, 48, 0.1)";
              (e.currentTarget as HTMLButtonElement).style.color = "#ff3b30";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--muted-foreground)";
            }}
            aria-label="Delete task"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}