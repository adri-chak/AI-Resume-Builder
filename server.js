const express = require("express");
const cors = require("cors");
require("dotenv").config();

const {
  GoogleGenerativeAI
} = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json());

const genAI =
  new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
  );

app.post("/generate-resume", async (req, res) => {

  try {

    const { userInput } = req.body;

    const model =
      genAI.getGenerativeModel({
        model: "gemini-2.0-flash"
      });

    const prompt = `
Generate a professional resume using this information:

${userInput}

Include:
- Professional Summary
- Skills
- Projects
- Education
- Career Objective
`;

    const result =
      await model.generateContent(prompt);

    const text =
        result.response.text();

    console.log(text);

    res.json({
      resume: String(text)
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "AI generation failed"
    });
  }
});

app.listen(3000, () => {
  console.log(
    "Server running on http://localhost:3000"
  );
});