import express from "express";

import {
  createHabit,
  deleteHabit,
  getHabits,
  updateHabit,
  reorderHabits,
  archiveHabit,
} from "../controllers/habitController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();
router.use(protect);

router.get("/", getHabits);
router.post("/", createHabit);
router.put("/reorder", reorderHabits);
router.delete("/:id", deleteHabit);
router.put("/:id", updateHabit);
router.patch("/:id/archive", archiveHabit);
export default router;
