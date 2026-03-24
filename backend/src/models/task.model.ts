// src/models/task.model.ts
export type TaskStatus = "todo" | "done" | "in-progress";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

