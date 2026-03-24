// src/routes/task.routes.ts
import express from "express";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "../controllers/task.controller";
import { validateCreateTask, validateStatus } from "../middleware/validateTask";

const router = express.Router();

router.get("/", getTasks);
router.post("/", validateCreateTask, createTask);
router.patch("/:id", validateStatus, updateTask);
router.delete("/:id", deleteTask);

export default router;
