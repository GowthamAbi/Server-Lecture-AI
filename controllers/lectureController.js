
import Lecture from "../models/Lecture.js";
import fs from "fs";

// ==========================================
// Upload Lecture
// ==========================================

export const uploadLecture = async (req, res) => {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Please upload an audio file."

            });

        }

        const allowedTypes = [

            "audio/mpeg",
            "audio/mp3",
            "audio/wav",
            "audio/x-wav",
            "audio/mp4",
            "audio/x-m4a",
            "audio/webm"

        ];

        if (!allowedTypes.includes(req.file.mimetype)) {

            if (fs.existsSync(req.file.path)) {

                fs.unlinkSync(req.file.path);

            }

            return res.status(400).json({

                success: false,

                message: "Only audio files are allowed."

            });

        }

        const lecture = await Lecture.create({

            title: req.file.originalname,

            audio: req.file.path,

            transcript: "",

            summary: "",

            user: req.user._id

        });

        return res.status(201).json({

            success: true,

            message: "Lecture uploaded successfully.",

            lecture: {

                _id: lecture._id,

                title: lecture.title,

                audio: lecture.audio,

                transcript: lecture.transcript,

                summary: lecture.summary,

                createdAt: lecture.createdAt

            },

            file: {

                name: req.file.originalname,

                size: req.file.size,

                type: req.file.mimetype

            }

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
// Get All Lectures
// ==========================================

export const getLectures = async (req, res) => {

    try {

        const lectures = await Lecture.find({

            user: req.user._id

        })

        .sort({

            createdAt: -1

        })

        .lean();

        return res.status(200).json({

            success: true,

            count: lectures.length,

            lectures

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
// Get Single Lecture
// ==========================================

export const getLectureById = async (req, res) => {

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

            lecture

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
// Delete Lecture
// ==========================================

export const deleteLecture = async (req, res) => {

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

        if (

            lecture.audio &&

            fs.existsSync(lecture.audio)

        ) {

            fs.unlinkSync(

                lecture.audio

            );

        }

        await lecture.deleteOne();

        return res.status(200).json({

            success: true,

            message: "Lecture deleted successfully."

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

