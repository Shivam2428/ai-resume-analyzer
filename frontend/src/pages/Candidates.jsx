import { useEffect, useState } from "react";
import axios from "axios";

import CandidateCard from "../components/CandidateCard";
import Loader from "../components/Loader";

function Candidates() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCandidates = async () => {
    try {
      const res = await axios.get(
        "https://ai-resume-backend-w4q1.onrender.com/api/candidates"
      );

      setCandidates(res.data);

      setLoading(false);
    } catch (error) {
      console.log(error);

      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="page">
      <div className="container">
        <h1 className="title">All Candidates</h1>

        <div className="grid">
          {candidates.map((candidate) => (
            <CandidateCard
              key={candidate._id}
              candidate={candidate}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Candidates;