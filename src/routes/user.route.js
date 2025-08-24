import express from "express";
import {
  createUser,
  loginUser,
  updateUser,
  getUser,
  changePassword,
} from "../controllers/user.controller.js";
import upload from "../utils/multer.js";
import { authentication } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/createUser", upload.single("profilePic"), createUser);
router.post("/login", loginUser);
router.put(
  "/updateUser",
  authentication,
  upload.single("profilePic"),
  updateUser
);
router.get("/getUser", authentication, getUser);
router.put("/changePassword", authentication, changePassword);

export default router;
