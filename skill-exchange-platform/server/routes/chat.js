import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  getConversations,
  getMessagesByRequest,
  sendMessage,
} from "../controllers/chatController.js";

const router = express.Router();

router.get("/conversations", authMiddleware, getConversations);
router.get("/:requestId/messages", authMiddleware, getMessagesByRequest);
router.post("/:requestId/messages", authMiddleware, sendMessage);

export default router;
