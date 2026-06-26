
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import connectDB from "./config/db.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import lectureRoutes from "./routes/lectureRoutes.js";
import notesRoutes from "./routes/notesRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
import flashcardRoutes from "./routes/flashcardRoutes.js";
import chatbotRoutes from "./routes/chatbotRoutes.js";
import pdfRoutes from "./routes/pdfRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

// Middleware
import errorMiddleware from "./middleware/errorMiddleware.js";

// ==========================================
// Database
// ==========================================

connectDB();

const app = express();

// ==========================================
// Middlewares
// ==========================================

app.use(
  cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174",
        "https://smartlecture.netlify.app/api"
    ],
    credentials: true,
  })
);

app.use(express.json({
    limit: "50mb"
}));

app.use(express.urlencoded({
    extended: true,
    limit: "50mb"
}));

// ==========================================
// Static Folders
// ==========================================

app.use(
    "/uploads",
    express.static("uploads")
);

app.use(
    "/generated",
    express.static("generated")
);

// ==========================================
// API Routes
// ==========================================

app.use("/api/auth", authRoutes);

app.use("/api/lectures", lectureRoutes);

app.use("/api/notes", notesRoutes);

app.use("/api/quiz", quizRoutes);

app.use("/api/flashcards", flashcardRoutes);

app.use("/api/chatbot", chatbotRoutes);

app.use("/api/pdf", pdfRoutes);

app.use("/api/analytics", analyticsRoutes);

app.use("/api/history", historyRoutes);

// ==========================================
// Home Route
// ==========================================

app.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        message: "Smart Lecture Assistant API Running 🚀"

    });

});

app.use("/api/dashboard", dashboardRoutes);

// ==========================================
// 404
// ==========================================

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "Route Not Found"

    });

});

// ==========================================
// Error Middleware
// ==========================================

app.use(errorMiddleware);

// ==========================================
// Server
// ==========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log("================================");
    console.log(`Server Running : ${PORT}`);
    console.log(`Environment : ${process.env.NODE_ENV || "development"}`);
    console.log("================================");

});

