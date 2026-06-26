
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    getHistory,
    deleteHistory
} from "../controllers/historyController.js";

const router = express.Router();

// ==========================================
// Get Lecture History
// GET /api/history
// ==========================================

router.get(
    "/",
    authMiddleware,
    getHistory
);

// ==========================================
// Delete History
// DELETE /api/history/:id
// ==========================================

router.delete(
    "/:id",
    authMiddleware,
    deleteHistory
);

export default router;

