import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import type { Priority } from "../types/task";

interface TaskFormProps {
  onAdd: (title: string, description: string, priority: Priority) => void;
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    onAdd(title, description, priority);
    setTitle("");
    setDescription("");
    setPriority("Medium");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <h2>Add a task</h2>
          <p>Write down what needs to get done.</p>
        </div>
        <span className="form-icon"><Plus size={19} /></span>
      </div>
      <label htmlFor="task-title">Task name</label>
      <input
        id="task-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="e.g. Prepare project proposal"
        maxLength={90}
        required
      />
      <label htmlFor="task-description">Description <span className="optional">Optional</span></label>
      <textarea
        id="task-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Add a few details..."
        rows={3}
        maxLength={240}
      />
      <label htmlFor="task-priority">Priority</label>
      <select
        id="task-priority"
        value={priority}
        onChange={(event) => setPriority(event.target.value as Priority)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <button className="button button-primary submit-button" type="submit">
        <Plus size={17} /> Add task
      </button>
    </form>
  );
}