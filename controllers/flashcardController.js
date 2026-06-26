
import Lecture from "../models/Lecture.js";
import Flashcard from "../models/Flashcard.js";

import {
    generateFlashcards
} from "../services/openaiService.js";

// ==========================================
// Generate Flashcards
// ==========================================

export const generateFlashcardsController = async (req, res) => {

    try {

        const lecture = await Lecture.findById(req.params.id);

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

        let cards = await generateFlashcards(

            lecture.summary

        );

        if (typeof cards === "string") {

            cards = cards
                .replace(/```json/g, "")
                .replace(/```/g, "")
                .trim();

            cards = JSON.parse(cards);

        }

        let flashcard = await Flashcard.findOne({

            lecture: lecture._id

        });

        if (!flashcard) {

            flashcard = await Flashcard.create({

                lecture: lecture._id,

                cards

            });

        } else {

            flashcard.cards = cards;

            await flashcard.save();

        }

        return res.status(200).json({

            success: true,

            flashcards: flashcard.cards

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
// Get Flashcards
// ==========================================

export const getFlashcards = async (req, res) => {

    try {

        const flashcard = await Flashcard.findOne({

            lecture: req.params.id

        });

        if (!flashcard) {

            return res.status(404).json({

                success: false,

                message: "Flashcards not found."

            });

        }

        return res.status(200).json({

            success: true,

            flashcards: flashcard.cards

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

