// src/components/Column.tsx
import type { Task } from "../types/task";
import TaskCard from "./TaskCard";

interface Props {
  title: string;
  tasks: Task[];
  onMove: any;
  onDelete: any;
}

const Column = ({ title, tasks, onMove, onDelete }: Props) => {
  return (
    <div>
      <h2>{title}</h2>
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onMove={onMove}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default Column;
