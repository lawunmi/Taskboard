import express from "express";
import {
  createTask,
  updateTask,
  deleteTask,
  getTasks,
  getTask,
  getTasksByCategory,
  updateTaskStatus,
} from "../controllers/task.controller.js";
import { authentication } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/newTask", authentication, createTask);
router.put("/updateTask/:id", authentication, updateTask);
router.delete("/deleteTask/:id", authentication, deleteTask);
router.get("/getTasks", authentication, getTasks);
router.get("/getTask/:id", authentication, getTask);
router.get("/getTasksByCategory/:id", authentication, getTasksByCategory);
router.patch("/updateTaskStatus/:id", authentication, updateTaskStatus);

export default router;
