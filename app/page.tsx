"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import Navbar from "@/components/dashboard/Navbar";
import TaskCard from "@/components/task/Taskcard";
import AddTaskModal from "@/components/task/AddTaskModal";
// Day 6: Import shadcn Tabs structure for layout filtering
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
  // --- STATE SETUPS ---
  const [tasks, setTasks] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  
  // Day 6: Filter State Tracker (Defaults to showing "all" assignments)
  const [currentFilter, setCurrentFilter] = useState("all");

  // --- DAY 4: LIFECYCLES ---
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

  // --- DAY 3 & 5: CRUD ACTIONS ---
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

  // --- DAY 6: DERIVED STATE CALCULATIONS ---
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = tasks.filter((t) => !t.completed).length;

  // --- DAY 6: DYNAMIC FILTER CONDITIONAL ---
  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "pending") return !task.completed;
    return true; // "all"
  });

  if (!mounted) return null;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-y-auto">
        {/* Your missing + Add Task button lives directly inside this Navbar components layer! */}
        <Navbar onAddTask={addTask} />

        <main className="p-6">
          {/* Day 6: Statistics Scoreboard UI Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Assignments</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">{totalTasks}</h3>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm border-l-4 border-l-emerald-500">
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Completed</p>
              <h3 className="text-2xl font-bold text-emerald-600 mt-1">{completedTasks}</h3>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm border-l-4 border-l-amber-500">
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Pending Review</p>
              <h3 className="text-2xl font-bold text-amber-600 mt-1">{pendingTasks}</h3>
            </div>
          </div>

          {/* Day 6: Filtering View Tabs Layout Control */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h1 className="text-2xl font-bold text-slate-800">My Workspace</h1>
            
            <Tabs defaultValue="all" onValueChange={(value) => setCurrentFilter(value)}>
              <TabsList className="bg-slate-200/60 p-1">
                <TabsTrigger value="all">All Tasks</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Render Loop using Filtered Tasks instead of Raw Tasks */}
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400 bg-white border border-dashed rounded-xl">
              <p className="text-base font-medium">No assignments found in this view! 🎉</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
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
        </main>

        {/* DAY 5 & 6 EDIT MODAL: Moved safely inside the parent layout column wrapper */}
        {editingTask && (
          <AddTaskModal
            onAddTask={saveEdit}
          />
        )}
      </div>
    </div>
  );
}