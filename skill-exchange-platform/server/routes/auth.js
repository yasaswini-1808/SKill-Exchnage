import express from "express";
import { register, login } from "../controllers/authController.js";
import { validateUserInput } from "../middleware/validation.js";

const router = express.Router();

router.post("/register", validateUserInput, register);
router.post("/login", validateUserInput, login);

export default router;
