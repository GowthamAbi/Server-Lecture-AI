import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";
import axios from "axios";
import fs from "fs";
import FormData from "form-data";

console.log("================================");
console.log("OPENAI_API_KEY Loaded:");
console.log(process.env.OPENAI_API_KEY ? "YES" : "NO");
console.log("================================");

if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is missing in .env");
}

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// ==========================================
// Speech To Text
// ==========================================

export const transcribeAudio = async (audioPath) => {

    try {

        if (!fs.existsSync(audioPath)) {
            throw new Error("Audio file not found.");
        }

        console.log("Processing Audio...");

        const formData = new FormData();

        formData.append(
            "file",
            fs.createReadStream(audioPath)
        );

        formData.append(
            "model",
            "whisper-1"
        );

        const response = await axios.post(

            "https://api.openai.com/v1/audio/transcriptions",

            formData,

            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
                    ...formData.getHeaders()
                }
            }

        );

        console.log("Transcript Success");

        return response.data.text;

    }
    catch (error) {

        console.log(error.response?.data || error.message);

        throw new Error("Transcription Failed");

    }

};

// ==========================================
// Summary
// ==========================================

export const generateSummary = async (text) => {

    try {

        const completion =
            await openai.chat.completions.create({

                model: "gpt-4.1-mini",

                messages: [

                    {
                        role: "system",
                        content: "You are an AI Lecture Assistant."
                    },

                    {
                        role: "user",
                        content: `
Summarize this lecture.

Return:

1. Overview

2. Key Concepts

3. Important Points

4. Conclusion

Lecture:

${text}
`
                    }

                ]

            });

        return completion.choices[0].message.content;

    }
    catch (error) {

        console.log(error);

        throw new Error("Summary Generation Failed");

    }

};

// ==========================================
// Chatbot
// ==========================================

export const askLectureQuestion = async (

    context,

    question

) => {

    try {

        const completion =
            await openai.chat.completions.create({

                model: "gpt-4.1-mini",

                messages: [

                    {
                        role: "system",
                        content: "Answer ONLY from the lecture."
                    },

                    {
                        role: "user",
                        content: `
Lecture:

${context}

Question:

${question}
`
                    }

                ]

            });

        return completion.choices[0].message.content;

    }
    catch (error) {

        console.log(error);

        throw new Error("Chatbot Failed");

    }

};

// ==========================================
// Quiz
// ==========================================

export const generateQuiz = async (text) => {

    try {

        const completion =
            await openai.chat.completions.create({

                model: "gpt-4.1-mini",

                messages: [

                    {
                        role: "user",
                        content: `
Generate exactly 10 MCQs.

Return ONLY valid JSON.

[
 {
   "question":"",
   "options":["","","",""],
   "answer":""
 }
]

Lecture:

${text}
`
                    }

                ]

            });

        return completion.choices[0].message.content;

    }
    catch (error) {

        console.log(error);

        throw new Error("Quiz Generation Failed");

    }

};

// ==========================================
// Flashcards
// ==========================================

export const generateFlashcards = async (text) => {

    try {

        const completion =
            await openai.chat.completions.create({

                model: "gpt-4.1-mini",

                messages: [

                    {
                        role: "user",
                        content: `
Generate flashcards.

Return ONLY valid JSON.

[
 {
   "question":"",
   "answer":""
 }
]

Lecture:

${text}
`
                    }

                ]

            });

        return completion.choices[0].message.content;

    }
    catch (error) {

        console.log(error);

        throw new Error("Flashcard Generation Failed");

    }

};