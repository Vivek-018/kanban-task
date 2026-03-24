// import "./App.css";

// function App() {
//   return (
//     <>
//       <div>Mini Kanban Task Manager</div>
//     </>
//   );
// }

// export default App;


// src/App.tsx
import { useEffect, useState } from "react";
import type { Task } from "./types/task";
import { getTasks, createTask, updateTask, deleteTask } from "./services/api";
import Column from "./components/Column";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await getTasks();
    console.log(res.data);
    setTasks(res.data.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async () => {
    await createTask(title);
    setTitle("");
    fetchTasks();
  };

  const handleMove = async (id: number, status: string) => {
    // update the status of the task

    await updateTask(id, status);
    fetchTasks();
  };


  const handleDelete = async (id: number) => {
    await deleteTask(id);
    fetchTasks();
  };

  console.log("tasks", tasks);
  const todoTasks =  tasks.length ? tasks.filter(t  => t.status === "todo"): [];
  const doneTasks = tasks.filter(t => t.status === "done");
  const inProgessTasks = tasks.filter(t => t.status === "in-progress");

  return (
    <div>
      <h1>Mini Kanban</h1>

      <input value={title} onChange={e => setTitle(e.target.value)} />
      <button onClick={handleAdd}>Add</button>

      <div style={{ display: "flex", gap: "20px" }}>
        <Column title="To Do" tasks={todoTasks} onMove={handleMove} onDelete={handleDelete} />
        <Column title="Done" tasks={doneTasks} onMove={handleMove} onDelete={handleDelete} />
        <Column title="In Progress" tasks={inProgessTasks} onMove={handleMove} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
