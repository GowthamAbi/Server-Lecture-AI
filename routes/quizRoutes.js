
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    generateQuizController,
    getQuiz
} from "../controllers/quizController.js";

const router = express.Router();

// ==========================================
// Generate Quiz
// POST /api/quiz/generate/:id
// ==========================================

router.post(
    "/generate/:id",
    authMiddleware,
    generateQuizController
);

// ==========================================
// Get Quiz
// GET /api/quiz/:id
// ==========================================

router.get(
    "/:id",
    authMiddleware,
    getQuiz
);

export default router;

