// src/controllers/task.controller.ts
import { Request, Response } from "express";
import { tasks, currentId } from "../data/taskStore";
import { Task } from "../models/task.model";

export const getTasks = (req: Request, res: Response) => {
  res.json({status: "200", data: tasks});
};

export const createTask = (req: Request, res: Response) => {
  const { title } = req.body;

  const newTask: Task = {
    id: tasks.length + 1,
    title,
    status: "todo",
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
};

export const updateTask = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  task.status = status;
  res.json(task);
};

export const deleteTask = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  // find the id for the task which we have to delete from the db.
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ message: "Task not found" });

  tasks.splice(index, 1);

  res.status(204).send();
};
