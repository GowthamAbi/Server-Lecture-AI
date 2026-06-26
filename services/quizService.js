
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({

    apiKey: process.env.GEMINI_API_KEY

});

export const generateQuizFromText = async (text) => {

    try {

        const response = await ai.models.generateContent({

            model: "gemini-2.5-flash",

            contents: `
Generate exactly 10 MCQ questions.

Return ONLY valid JSON.

Format:

[
  {
    "question":"Question",
    "options":[
      "Option A",
      "Option B",
      "Option C",
      "Option D"
    ],
    "answer":"Correct Option"
  }
]

Lecture Content:

${text}
`

        });

        let result = response.text;

        result = result
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        return JSON.parse(result);

    }

    catch (error) {

        console.error(error);

        throw new Error("Quiz Generation Failed");

    }

};

