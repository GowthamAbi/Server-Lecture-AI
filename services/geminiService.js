
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// ==========================================
// Summary
// ==========================================

export const generateSummary = async (text) => {

    const response = await openai.chat.completions.create({

        model: "gpt-4.1-mini",

        messages: [

            {
                role: "system",
                content: "You are an AI lecture assistant."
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

    return response.choices[0].message.content;

};

// ==========================================
// Chatbot
// ==========================================

export const askLectureQuestion = async (
    context,
    question
) => {

    const response =
        await openai.chat.completions.create({

            model: "gpt-4.1-mini",

            messages: [

                {
                    role: "system",
                    content:
                        "Answer ONLY from the lecture."
                },

                {
                    role: "user",
                    content:
`
Lecture:

${context}

Question:

${question}
`
                }

            ]

        });

    return response.choices[0].message.content;

};

// ==========================================
// Quiz
// ==========================================

export const generateQuiz = async (text) => {

    const response =
        await openai.chat.completions.create({

            model: "gpt-4.1-mini",

            messages: [

                {
                    role: "user",
                    content:
`
Generate 10 MCQs.

Return ONLY JSON.

Lecture:

${text}
`
                }

            ]

        });

    return response.choices[0].message.content;

};

// ==========================================
// Flashcards
// ==========================================

export const generateFlashcards = async (text) => {

    const response =
        await openai.chat.completions.create({

            model: "gpt-4.1-mini",

            messages: [

                {
                    role: "user",
                    content:
`
Generate flashcards.

Return ONLY JSON.

Lecture:

${text}
`
                }

            ]

        });

    return response.choices[0].message.content;

};

