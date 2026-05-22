import express from "express";
import {
  loginUser,
  registerUser,
  getMe,
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);
// router.put("/profile", protect, updateUser);

export default router;
