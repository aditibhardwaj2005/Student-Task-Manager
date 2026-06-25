"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import Navbar from "@/components/dashboard/Navbar";
import TaskCard from "@/components/task/Taskcard";
import AddTaskModal from "@/components/task/AddTaskModal";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [currentFilter, setCurrentFilter] = useState("all");

  useEffect(() => {
    const savedTasks = localStorage.getItem("student_tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("student_tasks", JSON.stringify(tasks));
    }
  }, [tasks, mounted]);

  const addTask = (newTask: any) => {
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id: number) => {
    setTasks(tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const saveEdit = (updatedTask: any) => {
    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
    setEditingTask(null);
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = tasks.filter((t) => !t.completed).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "pending") return !task.completed;
    return true;
  });

  if (!mounted) return null;

  return (
    <div
      className="flex h-screen w-screen overflow-hidden"
      style={{ background: "var(--background)" }}
    >
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar onAddTask={addTask} />

        <main className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-5xl mx-auto">

            <div className="mb-7">
              <h1
                className="text-2xl font-semibold"
                style={{ color: "var(--foreground)", letterSpacing: "-0.03em" }}
              >
                My Workspace
              </h1>
              <p
                className="mt-0.5 text-sm"
                style={{ color: "var(--muted-foreground)" }}
              >
                {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 mb-7">
              <div className="widget-card">
                <p
                  className="text-[11px] font-semibold uppercase tracking-widest mb-2"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Total
                </p>
                <p
                  className="text-3xl font-semibold"
                  style={{ color: "var(--foreground)", letterSpacing: "-0.04em" }}
                >
                  {totalTasks}
                </p>
                <p
                  className="mt-1 text-[12px]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  assignments
                </p>
              </div>

              <div
                className="widget-card"
                style={{ borderLeft: "3px solid #34c759" }}
              >
                <p
                  className="text-[11px] font-semibold uppercase tracking-widest mb-2"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Completed
                </p>
                <p
                  className="text-3xl font-semibold"
                  style={{ color: "#34c759", letterSpacing: "-0.04em" }}
                >
                  {completedTasks}
                </p>
                <p
                  className="mt-1 text-[12px]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {completionRate}% completion rate
                </p>
              </div>

              <div
                className="widget-card"
                style={{ borderLeft: "3px solid #ff9500" }}
              >
                <p
                  className="text-[11px] font-semibold uppercase tracking-widest mb-2"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Pending
                </p>
                <p
                  className="text-3xl font-semibold"
                  style={{ color: "#ff9500", letterSpacing: "-0.04em" }}
                >
                  {pendingTasks}
                </p>
                <p
                  className="mt-1 text-[12px]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  awaiting completion
                </p>
              </div>
            </div>

            <div className="mb-5 flex items-center justify-between gap-4">
              <p
                className="text-[13px] font-medium"
                style={{ color: "var(--muted-foreground)" }}
              >
                {filteredTasks.length} {filteredTasks.length === 1 ? "task" : "tasks"}
              </p>

              <div
                className="inline-flex rounded-[10px] p-[3px]"
                style={{ background: "var(--input)" }}
              >
                {(["all", "pending", "completed"] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setCurrentFilter(filter)}
                    className="px-3 py-1 text-sm font-medium rounded-[8px] transition-all capitalize"
                    style={{
                      background: currentFilter === filter ? "var(--card)" : "transparent",
                      color: currentFilter === filter ? "var(--foreground)" : "var(--muted-foreground)",
                      boxShadow: currentFilter === filter ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {filter === "all" ? "All" : filter === "pending" ? "Pending" : "Completed"}
                  </button>
                ))}
              </div>
            </div>

            {filteredTasks.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-20 rounded-[18px]"
                style={{
                  background: "var(--card)",
                  border: "1px dashed var(--border)",
                }}
              >
                <div
                  className="h-14 w-14 rounded-2xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: "var(--muted)" }}
                >
                  {currentFilter === "completed" ? "✅" : currentFilter === "pending" ? "⏳" : "📋"}
                </div>
                <p
                  className="text-[15px] font-medium"
                  style={{ color: "var(--foreground)", letterSpacing: "-0.02em" }}
                >
                  {currentFilter === "completed"
                    ? "No completed tasks yet"
                    : currentFilter === "pending"
                    ? "All caught up!"
                    : "No tasks yet"}
                </p>
                <p
                  className="mt-1 text-sm"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {currentFilter === "all" ? "Add your first task to get started" : "Switch filters to see other tasks"}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onDelete={deleteTask}
                    onToggleComplete={toggleComplete}
                    onEdit={() => setEditingTask(task)}
                  />
                ))}
              </div>
            )}
          </div>
        </main>

        {editingTask && (
          <AddTaskModal
            onAddTask={saveEdit}
            taskToEdit={editingTask}
            onClose={() => setEditingTask(null)}
          />
        )}
      </div>
    </div>
  );
}