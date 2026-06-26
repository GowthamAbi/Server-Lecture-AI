
import Analytics from "../models/Analytics.js";
import Lecture from "../models/Lecture.js";
import Chat from "../models/Chat.js";

// ==========================================
// Get User Analytics
// ==========================================

export const getAnalytics = async (req, res) => {

    try {

        let analytics = await Analytics.findOne({

            user: req.user._id

        });

        if (!analytics) {

            analytics = await Analytics.create({

                user: req.user._id,

                totalQuestions: 0,

                studyTime: 0

            });

        }

        const totalLectures = await Lecture.countDocuments({

            user: req.user._id

        });

        const totalChats = await Chat.countDocuments({

            user: req.user._id

        });

        return res.status(200).json({

            success: true,

            analytics: {

                totalLectures,

                totalQuestions: analytics.totalQuestions,

                totalChats,

                studyTime: analytics.studyTime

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
