
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export const generatePDF = async (
    lecture,
    summary
) => {

    return new Promise((resolve, reject) => {

        try {

            const pdfDir = "generated/pdfs";

            if (!fs.existsSync(pdfDir)) {

                fs.mkdirSync(pdfDir, {
                    recursive: true
                });

            }

            const fileName = `${lecture._id}.pdf`;

            const filePath = path.join(
                pdfDir,
                fileName
            );

            const doc = new PDFDocument({

                margin: 50,

                size: "A4"

            });

            const stream =
                fs.createWriteStream(filePath);

            doc.pipe(stream);

            // ==========================
            // Title
            // ==========================

            doc
                .fontSize(24)
                .fillColor("#2563eb")
                .text(
                    "Smart Lecture Assistant",
                    {
                        align: "center"
                    }
                );

            doc.moveDown(2);

            // ==========================
            // Lecture Details
            // ==========================

            doc
                .fontSize(18)
                .fillColor("black")
                .text("Lecture Information");

            doc.moveDown();

            doc
                .fontSize(12)
                .text(`Title : ${lecture.title}`);

            doc.text(
                `Created : ${new Date(
                    lecture.createdAt
                ).toLocaleString()}`
            );

            doc.moveDown(2);

            // ==========================
            // AI Summary
            // ==========================

            doc
                .fontSize(18)
                .text("AI Generated Notes");

            doc.moveDown();

            doc
                .fontSize(12)
                .text(summary, {

                    align: "left",

                    lineGap: 5

                });

            // ==========================
            // Transcript
            // ==========================

            if (
                lecture.transcript &&
                lecture.transcript.length > 0
            ) {

                doc.addPage();

                doc
                    .fontSize(18)
                    .text("Lecture Transcript");

                doc.moveDown();

                doc
                    .fontSize(11)
                    .text(

                        lecture.transcript,

                        {

                            lineGap: 4,

                            align: "left"

                        }

                    );

            }

            // ==========================

            doc.end();

            stream.on("finish", () => {

                resolve(filePath);

            });

            stream.on("error", reject);

        }

        catch (error) {

            reject(error);

        }

    });

};

