"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2, Edit2 } from "lucide-react"; // Import beautiful lucide cleaning icons

interface TaskCardProps {
  task: any;
  onDelete: (id: number) => void;
  onToggleComplete: (id: number) => void;
  onEdit: () => void;
}

export default function TaskCard({ task, onDelete, onToggleComplete, onEdit }: TaskCardProps) {
  return (
    <Card className={`transition-all ${task.completed ? "opacity-60 bg-slate-100" : "bg-white"}`}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="flex items-center space-x-2">
          {/* Complete Toggle Checkbox */}
          <Checkbox 
            checked={task.completed} 
            onCheckedChange={() => onToggleComplete(task.id)} 
          />
          <CardTitle className={`text-base font-semibold ${task.completed ? "line-through text-slate-400" : "text-slate-800"}`}>
            {task.title}
          </CardTitle>
        </div>
        
        {/* Priority Level Color Tags */}
        <Badge variant={task.priority === "High" ? "destructive" : task.priority === "Medium" ? "default" : "secondary"}>
          {task.priority}
        </Badge>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-slate-500">{task.description || "No description provided."}</p>
      </CardContent>
      
      <CardFooter className="flex items-center justify-between pt-2 border-t text-xs text-slate-400">
        <span>Due: {task.dueDate || "No Date"}</span>
        
        <div className="flex space-x-1">
          {/* Edit Pencil Icon Button */}
          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500" onClick={onEdit}>
            <Edit2 className="h-4 w-4" />
          </Button>
          
          {/* Delete Trash Can Icon Button */}
          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => onDelete(task.id)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}