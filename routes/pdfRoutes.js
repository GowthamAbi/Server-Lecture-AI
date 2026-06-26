
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    downloadPDF
} from "../controllers/pdfController.js";

const router = express.Router();

// ==========================================
// Download PDF Notes
// GET /api/pdf/download/:id
// ==========================================

router.get(
    "/download/:id",
    authMiddleware,
    downloadPDF
);

export default router;

