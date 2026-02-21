import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  findMatches,
  searchUsersBySkill,
  filterUsers,
} from "../utils/matching.js";

const router = express.Router();

// Get matches for current user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const matches = await findMatches(req.user.userId);

    res.status(200).json({
      message: "Matches retrieved successfully",
      count: matches.length,
      matches,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Search users by skill
router.get("/search", authMiddleware, async (req, res) => {
  try {
    const { skill } = req.query;

    if (!skill) {
      return res.status(400).json({ message: "Skill parameter is required" });
    }

    const users = await searchUsersBySkill(skill);

    res.status(200).json({
      message: "Users retrieved successfully",
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Filter users
router.post("/filter", authMiddleware, async (req, res) => {
  try {
    const filters = req.body;

    const users = await filterUsers(filters);

    res.status(200).json({
      message: "Users filtered successfully",
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;
