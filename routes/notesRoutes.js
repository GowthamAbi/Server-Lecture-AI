
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    generateNotes,
    getNotes
} from "../controllers/notesController.js";

const router = express.Router();

// ==========================================
// Generate Notes
// POST /api/notes/generate/:id
// ==========================================

router.post(
    "/generate/:id",
    authMiddleware,
    generateNotes
);

// ==========================================
// Get Notes
// GET /api/notes/:id
// ==========================================

router.get(
    "/:id",
    authMiddleware,
    getNotes
);

export default router;

