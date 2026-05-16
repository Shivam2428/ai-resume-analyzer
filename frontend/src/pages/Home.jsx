function Home() {
  return (
    <div className="page">
      <div className="container">
        <div className="hero">
          <h1>
            Smart <span>AI Resume</span> Analyzer
          </h1>

          <p>
            Analyze candidate resumes intelligently,
            generate interview questions, and get
            AI-powered hiring recommendations instantly.
          </p>
        </div>

        <div className="features">
          <div className="feature-box">
            <h3>🤖 AI Analysis</h3>

            <p>
              Analyze resumes using advanced AI
              models and rank candidates smartly.
            </p>
          </div>

          <div className="feature-box">
            <h3>📄 Resume Scoring</h3>

            <p>
              Get resume score, missing skills,
              and hiring recommendations instantly.
            </p>
          </div>

          <div className="feature-box">
            <h3>🎯 Interview Questions</h3>

            <p>
              AI automatically generates interview
              questions for candidates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;