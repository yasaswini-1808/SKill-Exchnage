import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  sendRequest,
  getReceivedRequests,
  getSentRequests,
  acceptRequest,
  rejectRequest,
  completeRequest,
} from "../controllers/requestController.js";

const router = express.Router();

// Send exchange request
router.post("/", authMiddleware, sendRequest);

// Get received requests
router.get("/received", authMiddleware, getReceivedRequests);

// Get sent requests
router.get("/sent", authMiddleware, getSentRequests);

// Accept request
router.put("/:requestId/accept", authMiddleware, acceptRequest);

// Reject request
router.put("/:requestId/reject", authMiddleware, rejectRequest);

// Complete request
router.put("/:requestId/complete", authMiddleware, completeRequest);

export default router;
