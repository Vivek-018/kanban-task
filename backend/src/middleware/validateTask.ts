// src/middleware/validateTask.ts
import { Request, Response, NextFunction } from "express";

export const validateCreateTask = (req: Request, res: Response, next: NextFunction) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ message: "Title is required" });
  }

  next();
};

export const validateStatus = (req: Request, res: Response, next: NextFunction) => {
  const { status } = req.body;

  if (!["todo", "done" ,"in-progress"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  next();
};
