function CandidateCard({ candidate }) {
  return (
    <div className="card">
      <h2
        style={{
          color: "#38bdf8",
          marginBottom: "15px",
        }}
      >
        {candidate.name}
      </h2>

      <p>📧 {candidate.email}</p>

      <p style={{ marginTop: "10px" }}>
        💼 Experience:
        {" "}
        {candidate.experience} Years
      </p>

      <p style={{ marginTop: "10px" }}>
        🎓 {candidate.education}
      </p>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        {candidate.skills.map((skill, index) => (
          <span
            key={index}
            style={{
              background: "#38bdf8",
              color: "#000",
              padding: "8px 14px",
              borderRadius: "20px",
              fontSize: "14px",
              fontWeight: "bold",
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default CandidateCard;