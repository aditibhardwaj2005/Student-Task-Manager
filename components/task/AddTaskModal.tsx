"use client"; 

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AddTaskModal({ onAddTask }: { onAddTask: (task: any) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title,
      description,
      priority,
      dueDate: dueDate || "No date set",
      completed: false
    };

    onAddTask(newTask);

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {/* We REMOVED asChild here so DialogTrigger builds its own clean, un-nested clickable button layer natively */}
      <DialogTrigger className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-sm h-10 px-4 py-2 rounded-md text-sm transition-colors">
        + Add New Task
      </DialogTrigger>
      
      <DialogContent className="bg-white sm:max-w-[425px] rounded-xl p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-800">Create New Task</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase">Task Title</label>
            <Input 
              placeholder="e.g., Study for Math Test" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              className="border-slate-200 focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase">Description</label>
            <Input 
              placeholder="Brief description of requirements" 
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              className="border-slate-200 focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase">Priority</label>
              <select 
                value={priority} 
                onChange={(e) => setPriority(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-slate-200 bg-white text-sm focus:outline-none focus:border-indigo-500"
              >
                <option value="High">🔴 High</option>
                <option value="Medium">🟡 Medium</option>
                <option value="Low">🟢 Low</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase">Due Date</label>
              <Input 
                type="date" 
                value={dueDate} 
                onChange={(e) => setDueDate(e.target.value)}
                className="border-slate-200 focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-indigo-600 text-white hover:bg-indigo-700">
              Save Task
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}