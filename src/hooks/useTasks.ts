import { useEffect, useMemo, useState } from "react";
import type { Priority, Task } from "../types/task";
import { loadTasks, saveTasks } from "../utils/storage";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    active: tasks.filter((task) => !task.completed).length,
    completed: tasks.filter((task) => task.completed).length,
  }), [tasks]);

  function addTask(title: string, description: string, priority: Priority) {
    const task: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((current) => [task, ...current]);
  }

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function updateTask(
    id: string,
    updates: Pick<Task, "title" | "description" | "priority">
  ) {
    setTasks((current) =>
      current.map((task) => task.id === id ? { ...task, ...updates } : task)
    );
  }

  return { tasks, stats, addTask, toggleTask, deleteTask, updateTask };
}