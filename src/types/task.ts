export type Priority = "Low" | "Medium" | "High";
export type TaskStatus = "All" | "Active" | "Completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
}