// src/types/task.ts
export interface Task {
  id: number;
  title: string;
  status: "todo" | "done" | "in-progress";
}
