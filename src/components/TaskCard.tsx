import { Check, Pencil, Trash2, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { Priority, Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Pick<Task, "title" | "description" | "priority">) => void;
}

export default function TaskCard({ task, onToggle, onDelete, onUpdate }: TaskCardProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [priority, setPriority] = useState<Priority>(task.priority);

  function saveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    onUpdate(task.id, { title: title.trim(), description: description.trim(), priority });
    setEditing(false);
  }

  if (editing) {
    return (
      <form className="task-card edit-card" onSubmit={saveEdit}>
        <input aria-label="Task title" value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={90} />
        <textarea aria-label="Task description" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} maxLength={240} />
        <div className="edit-actions">
          <select aria-label="Priority" value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
          <button className="button button-primary small-button" type="submit">Save</button>
          <button className="icon-button" type="button" aria-label="Cancel editing" onClick={() => setEditing(false)}><X size={17} /></button>
        </div>
      </form>
    );
  }

  return (
    <article className={`task-card ${task.completed ? "is-completed" : ""}`}>
      <button
        className={`check-button ${task.completed ? "checked" : ""}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark task as active" : "Mark task as completed"}
      >
        {task.completed && <Check size={15} />}
      </button>
      <div className="task-content">
        <div className="task-title-row">
          <h3>{task.title}</h3>
          <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
        <span className="task-date">
          Added {new Date(task.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
        </span>
      </div>
      <div className="task-actions">
        <button className="icon-button" aria-label="Edit task" onClick={() => setEditing(true)}><Pencil size={16} /></button>
        <button className="icon-button delete-button" aria-label="Delete task" onClick={() => onDelete(task.id)}><Trash2 size={16} /></button>
      </div>
    </article>
  );
}