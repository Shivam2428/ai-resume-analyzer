import { useEffect, useState } from "react";
import axios from "axios";

function Analyze() {
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] =
    useState("");

  const [requiredSkills, setRequiredSkills] =
    useState("");

  const [minExperience, setMinExperience] =
    useState("");

  const [result, setResult] = useState("");

  const [loading, setLoading] = useState(false);

  // Fetch candidates
  const fetchCandidates = async () => {
    try {
      const res = await axios.get(
        "https://ai-resume-backend-w4q1.onrender.com/api/candidates"
      );

      setCandidates(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  // Analyze Resume
  const handleAnalyze = async () => {
    try {
      setLoading(true);

      const candidate = candidates.find(
        (c) => c._id === selectedCandidate
      );

      const res = await axios.post(
        "https://ai-resume-backend-w4q1.onrender.com/api/ai/analyze",
        {
          candidate,
          requiredSkills: requiredSkills.split(","),
          minExperience,
        }
      );

      const aiText =
        res.data.choices[0].message.content;

      setResult(aiText);

      setLoading(false);
    } catch (error) {
      console.log(error);

      alert("AI Analysis Failed");

      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="title">
          AI Resume Analysis
        </h1>

        <div className="card">
          <label>Select Candidate</label>

          <select
            value={selectedCandidate}
            onChange={(e) =>
              setSelectedCandidate(e.target.value)
            }
            style={{
              width: "100%",
              padding: "16px",
              marginTop: "15px",
              borderRadius: "12px",
              background: "#1e293b",
              color: "white",
              border: "none",
            }}
          >
            <option value="">
              Choose Candidate
            </option>

            {candidates.map((candidate) => (
              <option
                key={candidate._id}
                value={candidate._id}
              >
                {candidate.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Required Skills (React, Node.js)"
            value={requiredSkills}
            onChange={(e) =>
              setRequiredSkills(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Minimum Experience"
            value={minExperience}
            onChange={(e) =>
              setMinExperience(e.target.value)
            }
          />

          <button onClick={handleAnalyze}>
            {loading
              ? "Analyzing..."
              : "Analyze Resume"}
          </button>
        </div>

        {result && (
          <div
            className="card"
            style={{
              marginTop: "40px",
              whiteSpace: "pre-wrap",
              lineHeight: "1.8",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",
              }}
            >
              AI Analysis Result
            </h2>

            {result}
          </div>
        )}
      </div>
    </div>
  );
}

export default Analyze;