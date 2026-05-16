const axios = require("axios");

const analyzeResume = async (req, res) => {
  try {
    const { candidate, requiredSkills, minExperience } =
      req.body;

    const prompt = `
Analyze this candidate.

Required Skills:
${requiredSkills.join(", ")}

Minimum Experience:
${minExperience}

Candidate Skills:
${candidate.skills.join(", ")}

Candidate Experience:
${candidate.experience}

Resume:
${candidate.resumeText}

Give:
1. Resume Score out of 100
2. Missing Skills
3. Hiring Recommendation
4. 5 Interview Questions
`;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },

      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,

          "HTTP-Referer": "http://localhost:5173",

          "X-Title": "AI Resume Analyzer",

          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log(
      error.response?.data || error.message
    );

    res.status(500).json({
      message: "AI Analysis Failed",
    });
  }
};

module.exports = {
  analyzeResume,
};