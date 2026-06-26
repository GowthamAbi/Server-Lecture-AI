
import Lecture from "../models/Lecture.js";

// ==========================================
// Get Lecture Context
// ==========================================

export const getLectureContext = async (lectureId) => {

    try {

        const lecture = await Lecture.findById(lectureId);

        if (!lecture) {

            throw new Error("Lecture Not Found");

        }

        if (!lecture.transcript || lecture.transcript.trim() === "") {

            throw new Error("Transcript Not Found");

        }

        return lecture.transcript;

    }

    catch (error) {

        console.log(error);

        throw new Error("RAG Context Failed");

    }

};

// ==========================================
// Search Context
// (Future FAISS / Pinecone Upgrade)
// ==========================================

export const searchRelevantContext = async (

    lectureId,

    question

) => {

    try {

        const lecture = await Lecture.findById(lectureId);

        if (!lecture) {

            throw new Error("Lecture Not Found");

        }

        return lecture.transcript;

    }

    catch (error) {

        console.log(error);

        throw new Error("Context Search Failed");

    }

};

