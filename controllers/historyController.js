import Lecture from "../models/Lecture.js";
import fs from "fs";

// ==========================================
// Get History
// ==========================================

export const getHistory = async (req, res) => {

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
// Delete History
// ==========================================

export const deleteHistory = async (req, res) => {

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

            message: "History deleted successfully."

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

