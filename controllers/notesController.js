
import Lecture from "../models/Lecture.js";
import Transcript from "../models/Transcript.js";
import Notes from "../models/Notes.js";

import {
    transcribeAudio,
    generateSummary
} from "../services/openaiService.js";

// ==========================================
// Generate Notes
// ==========================================

export const generateNotes = async (req, res) => {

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

        let transcript = lecture.transcript;

        // ==========================
        // Generate Transcript
        // ==========================

        if (!transcript || transcript.trim() === "") {

            console.log("Generating Transcript...");

            transcript = await transcribeAudio(

                lecture.audio

            );

            if (!transcript) {

                return res.status(400).json({

                    success: false,

                    message: "Transcript generation failed."

                });

            }

            lecture.transcript = transcript;

        }

        // ==========================
        // Generate Summary
        // ==========================

        console.log("Generating Summary...");

        const summary = await generateSummary(

            transcript

        );

        lecture.summary = summary;

        await lecture.save();

        // ==========================
        // Transcript Collection
        // ==========================

        let transcriptDoc = await Transcript.findOne({

            lecture: lecture._id

        });

        if (!transcriptDoc) {

            transcriptDoc = await Transcript.create({

                lecture: lecture._id,

                content: transcript

            });

        } else {

            transcriptDoc.content = transcript;

            await transcriptDoc.save();

        }

        // ==========================
        // Notes Collection
        // ==========================

        let notes = await Notes.findOne({

            lecture: lecture._id

        });

        if (!notes) {

            notes = await Notes.create({

                lecture: lecture._id,

                transcript: transcriptDoc._id,

                summary

            });

        } else {

            notes.summary = summary;

            notes.transcript = transcriptDoc._id;

            await notes.save();

        }

        return res.status(200).json({

            success: true,

            message: "Notes generated successfully.",

            transcript,

            summary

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
// Get Notes
// ==========================================

export const getNotes = async (req, res) => {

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

        return res.status(200).json({

            success: true,

            transcript: lecture.transcript,

            summary: lecture.summary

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

