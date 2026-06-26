
import fs from "fs";
import speech from "@google-cloud/speech";

const client = new speech.SpeechClient();

export const transcribeAudio = async (audioPath) => {
  try {

    // Check if file exists
    if (!fs.existsSync(audioPath)) {
      throw new Error("Audio file not found.");
    }

    console.log("Reading audio:", audioPath);

    const file = fs.readFileSync(audioPath);

    const audioBytes = file.toString("base64");

    const request = {

      audio: {
        content: audioBytes
      },

      config: {

        // Audio Encoding
        encoding: "MP3",

        // Adjust if your audio uses another sample rate
        sampleRateHertz: 44100,

        languageCode: "en-US",

        enableAutomaticPunctuation: true

      }

    };

    const [response] =
      await client.recognize(request);

    if (
      !response.results ||
      response.results.length === 0
    ) {
      throw new Error("No speech detected.");
    }

    const transcript =
      response.results
        .map(
          result =>
            result.alternatives[0].transcript
        )
        .join("\n");

    console.log("Transcript Generated Successfully");

    return transcript;

  } catch (error) {

    console.error("Speech API Error:");

    console.error(error);

    if (error.details) {
      console.error(error.details);
    }

    throw new Error("Speech To Text Failed");

  }

};

