"use client";

import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import AddTaskModal from "@/components/task/AddTaskModal";

interface NavbarProps {
  onAddTask: (task: any) => void;
}

export default function Navbar({ onAddTask }: NavbarProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6 shadow-sm">
      <div className="relative w-full max-w-xs">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search tasks..."
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div className="flex items-center space-x-4">
        <AddTaskModal onAddTask={onAddTask} />
      </div>
    </header>
  );
}