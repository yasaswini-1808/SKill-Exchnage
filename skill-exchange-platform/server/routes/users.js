import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  getUserProfile,
  updateUserProfile,
  addSkills,
  removeSkill,
  getAllUsers,
  getUserById,
} from "../controllers/userController.js";

const router = express.Router();

// Get all users (must come before /:id)
router.get("/", getAllUsers);

// Get current user profile (must come before /:id)
router.get("/profile", authMiddleware, getUserProfile);

// Update user profile
router.put("/profile", authMiddleware, updateUserProfile);

// Add skills
router.post("/skills", authMiddleware, addSkills);

// Remove skill
router.delete("/skills", authMiddleware, removeSkill);

// Get user by ID
router.get("/:id", getUserById);

export default router;
