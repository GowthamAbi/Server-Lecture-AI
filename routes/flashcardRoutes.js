
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    generateFlashcardsController,
    getFlashcards
} from "../controllers/flashcardController.js";

const router = express.Router();

// ==========================================
// Generate Flashcards
// POST /api/flashcards/generate/:id
// ==========================================

router.post(
    "/generate/:id",
    authMiddleware,
    generateFlashcardsController
);

// ==========================================
// Get Flashcards
// GET /api/flashcards/:id
// ==========================================

router.get(
    "/:id",
    authMiddleware,
    getFlashcards
);

export default router;

