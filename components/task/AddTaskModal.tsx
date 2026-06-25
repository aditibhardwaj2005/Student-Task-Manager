"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

export default function AddTaskModal({
  onAddTask,
  taskToEdit,
  onClose,
}: {
  onAddTask: (task: any) => void;
  taskToEdit?: any;
  onClose?: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title || "");
      setDescription(taskToEdit.description || "");
      setPriority(taskToEdit.priority || "Medium");
      setDueDate(taskToEdit.dueDate === "No date set" ? "" : taskToEdit.dueDate || "");
      setIsOpen(true);
    } else {
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");
    }
  }, [taskToEdit]);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open && onClose) {
      onClose();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: taskToEdit ? taskToEdit.id : Date.now(),
      title,
      description,
      priority,
      dueDate: dueDate || "No date set",
      completed: taskToEdit ? taskToEdit.completed : false,
    };

    onAddTask(newTask);

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setIsOpen(false);
    if (onClose) {
      onClose();
    }
  };

  const inputStyle = {
    background: "var(--input)",
    border: "1px solid var(--border)",
    borderRadius: "10px",
    color: "var(--foreground)",
    fontSize: "14px",
    letterSpacing: "-0.01em",
    transition: "border-color 0.15s ease, background 0.15s ease",
  };

  const labelStyle = {
    fontSize: "11px",
    fontWeight: 600,
    letterSpacing: "0.04em",
    textTransform: "uppercase" as const,
    color: "var(--muted-foreground)",
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      {!taskToEdit && (
        <DialogTrigger
          className="apple-button-primary flex items-center gap-1.5"
          style={{ display: "inline-flex", alignItems: "center" }}
        >
          <Plus className="h-3.5 w-3.5" />
          New Task
        </DialogTrigger>
      )}

      <DialogContent
        className="sm:max-w-[420px] p-0 overflow-hidden"
        style={{
          borderRadius: "20px",
          border: "1px solid var(--border)",
          background: "var(--card)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15), 0 4px 20px rgba(0,0,0,0.08)",
        }}
      >
        <div className="px-6 pt-6 pb-4" style={{ borderBottom: "1px solid var(--border)" }}>
          <DialogHeader>
            <DialogTitle
              className="text-lg font-semibold"
              style={{ color: "var(--foreground)", letterSpacing: "-0.025em" }}
            >
              {taskToEdit ? "Edit Task" : "New Task"}
            </DialogTitle>
            <p className="text-sm mt-0.5" style={{ color: "var(--muted-foreground)" }}>
              {taskToEdit ? "Update your assignment details" : "Add a new assignment to your workspace"}
            </p>
          </DialogHeader>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div className="space-y-1.5">
            <label style={labelStyle}>Title</label>
            <Input
              placeholder="e.g., Study for Math Test"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={inputStyle}
              onFocus={(e) => {
                (e.target as HTMLInputElement).style.borderColor = "var(--primary)";
                (e.target as HTMLInputElement).style.background = "var(--card)";
              }}
              onBlur={(e) => {
                (e.target as HTMLInputElement).style.borderColor = "var(--border)";
                (e.target as HTMLInputElement).style.background = "var(--input)";
              }}
            />
          </div>

          <div className="space-y-1.5">
            <label style={labelStyle}>Description</label>
            <Input
              placeholder="Brief description of requirements"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={inputStyle}
              onFocus={(e) => {
                (e.target as HTMLInputElement).style.borderColor = "var(--primary)";
                (e.target as HTMLInputElement).style.background = "var(--card)";
              }}
              onBlur={(e) => {
                (e.target as HTMLInputElement).style.borderColor = "var(--border)";
                (e.target as HTMLInputElement).style.background = "var(--input)";
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label style={labelStyle}>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full h-9 px-3 text-sm outline-none cursor-pointer"
                style={{
                  ...inputStyle,
                  appearance: "none",
                  WebkitAppearance: "none",
                }}
                onFocus={(e) => {
                  (e.target as HTMLSelectElement).style.borderColor = "var(--primary)";
                }}
                onBlur={(e) => {
                  (e.target as HTMLSelectElement).style.borderColor = "var(--border)";
                }}
              >
                <option value="High">🔴 High</option>
                <option value="Medium">🟡 Medium</option>
                <option value="Low">🟢 Low</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label style={labelStyle}>Due Date</label>
              <Input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                style={inputStyle}
                onFocus={(e) => {
                  (e.target as HTMLInputElement).style.borderColor = "var(--primary)";
                  (e.target as HTMLInputElement).style.background = "var(--card)";
                }}
                onBlur={(e) => {
                  (e.target as HTMLInputElement).style.borderColor = "var(--border)";
                  (e.target as HTMLInputElement).style.background = "var(--input)";
                }}
              />
            </div>
          </div>

          <div
            className="flex justify-end gap-2 pt-2"
            style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem" }}
          >
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
              style={{ background: "var(--accent)", color: "var(--foreground)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "var(--secondary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "var(--accent)";
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="apple-button-primary"
            >
              {taskToEdit ? "Save Changes" : "Add Task"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}