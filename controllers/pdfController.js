
import Lecture from "../models/Lecture.js";
import { generatePDF } from "../services/pdfService.js";
import fs from "fs";

// ==========================================
// Download PDF
// ==========================================

export const downloadPDF = async (req, res) => {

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

        const pdfPath = await generatePDF(

            lecture,

            lecture.summary

        );

        if (!fs.existsSync(pdfPath)) {

            return res.status(404).json({

                success: false,

                message: "PDF not found."

            });

        }

        return res.download(

            pdfPath,

            `${lecture.title}.pdf`

        );

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

