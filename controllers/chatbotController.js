
import { searchRelevantContext } from "../services/ragService.js";
import { askLectureQuestion } from "../services/openaiService.js";
import Chat from "../models/Chat.js";

// ==========================================
// Ask AI Question
// ==========================================

export const askQuestion = async (req, res) => {

    try {

        const {

            lectureId,

            message

        } = req.body;

        if (!lectureId || !message) {

            return res.status(400).json({

                success: false,

                message: "Lecture ID and Message are required."

            });

        }

        // ==========================
        // Get Lecture Context
        // ==========================

        const context = await searchRelevantContext(

            lectureId,

            message

        );

        // ==========================
        // OpenAI Answer
        // ==========================

        const answer = await askLectureQuestion(

            context,

            message

        );

        // ==========================
        // Save Chat
        // ==========================

        await Chat.create({

            user: req.user._id,

            lecture: lectureId,

            question: message,

            answer

        });

        return res.status(200).json({

            success: true,

            answer

        });

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

