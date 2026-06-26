
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    getAnalytics
} from "../controllers/analyticsController.js";

const router = express.Router();

// ==========================================
// User Analytics
// GET /api/analytics
// ==========================================

router.get(
    "/",
    authMiddleware,
    getAnalytics
);

export default router;

