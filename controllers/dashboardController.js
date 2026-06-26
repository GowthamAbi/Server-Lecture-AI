import Lecture from "../models/Lecture.js";
import Notes from "../models/Notes.js";
import Quiz from "../models/Quiz.js";
import Flashcard from "../models/Flashcard.js";
import Chat from "../models/Chat.js";

// ==========================================
// Dashboard Statistics
// ==========================================

export const getDashboard = async (req, res) => {

    try {

        const userId = req.user._id;

        // Total Lectures
        const lectureCount = await Lecture.countDocuments({
            user: userId
        });

        // Get User Lecture IDs
        const lectureIds = (
            await Lecture.find({ user: userId }).select("_id")
        ).map((lecture) => lecture._id);

        // Total Notes
        const notesCount = await Notes.countDocuments({
            lecture: { $in: lectureIds }
        });

        // Total Quizzes
        const quizCount = await Quiz.countDocuments({
            lecture: { $in: lectureIds }
        });

        // Total Flashcards
        const flashcardCount = await Flashcard.countDocuments({
            lecture: { $in: lectureIds }
        });

        // Total Chat Questions
        const chatbotCount = await Chat.countDocuments({
            user: userId
        });

        // Recent Lectures
        const recentLectures = await Lecture.find({
            user: userId
        })
            .sort({ createdAt: -1 })
            .limit(5)
            .select("title createdAt summary");

        res.status(200).json({

            success: true,

            stats: {

                lectures: lectureCount,

                notes: notesCount,

                quizzes: quizCount,

                flashcards: flashcardCount,

                chatbot: chatbotCount

            },

            recentLectures

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};