// src/components/TaskCard.tsx
import type { Task } from "../types/task";

interface Props {
  task: Task;
  onMove: (id: number, status: string) => void;
  onDelete: (id: number) => void;
}

const TaskCard = ({ task, onMove, onDelete }: Props) => {
  return (
    <div className="card">
      <p>{task.title}</p>

      <button onClick={() =>
        onMove(task.id, task.status === "todo" ? "done" : "todo")
      }>
        Move
      </button>

      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
};

export default TaskCard;
