
import Lecture from "../models/Lecture.js";
import Quiz from "../models/Quiz.js";

import {
    generateQuiz
} from "../services/openaiService.js";

// ==========================================
// Generate Quiz
// ==========================================

export const generateQuizController = async (req, res) => {

    try {

        const lecture = await Lecture.findById(

            req.params.id

        );

        if (!lecture) {

            return res.status(404).json({

                success: false,

                message: "Lecture not found."

            });

        }

        if (

            lecture.user.toString() !==

            req.user._id.toString()

        ) {

            return res.status(403).json({

                success: false,

                message: "Access denied."

            });

        }

        if (!lecture.summary) {

            return res.status(400).json({

                success: false,

                message: "Generate notes first."

            });

        }

        let questions = await generateQuiz(

            lecture.summary

        );

        if (typeof questions === "string") {

            questions = questions
                .replace(/```json/g, "")
                .replace(/```/g, "")
                .trim();

            questions = JSON.parse(questions);

        }

        let quiz = await Quiz.findOne({

            lecture: lecture._id

        });

        if (!quiz) {

            quiz = await Quiz.create({

                lecture: lecture._id,

                questions

            });

        } else {

            quiz.questions = questions;

            await quiz.save();

        }

        return res.status(200).json({

            success: true,

            quiz: quiz.questions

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

// ==========================================
// Get Quiz
// ==========================================

export const getQuiz = async (req, res) => {

    try {

        const quiz = await Quiz.findOne({

            lecture: req.params.id

        });

        if (!quiz) {

            return res.status(404).json({

                success: false,

                message: "Quiz not found."

            });

        }

        return res.status(200).json({

            success: true,

            quiz: quiz.questions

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

