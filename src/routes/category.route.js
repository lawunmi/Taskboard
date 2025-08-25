import express from "express";
import {
  createCategory,
  updateCategory,
  deleteCategory,
  getAllCategories,
  getCategory,
} from "../controllers/category.controller.js";
import { authentication } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/createCategory", authentication, createCategory);
router.put("/updateCategory/:id", authentication, updateCategory);
router.delete("/deleteCategory/:id", authentication, deleteCategory);
router.get("/getCategories", authentication, getAllCategories);
router.get("/getCategory/:id", authentication, getCategory);

export default router;
