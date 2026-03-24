// src/services/api.ts
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/tasks",
});

export const getTasks = () => API.get("/");
export const createTask = (title: string) => API.post("/", { title });
export const updateTask = (id: number, status: string) =>
  API.patch(`/${id}`, { status });
export const deleteTask = (id: number) => API.delete(`/${id}`);
