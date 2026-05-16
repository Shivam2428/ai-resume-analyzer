import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">
        AI Resume Analyzer
      </h1>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/add">Add Candidate</Link>

        <Link to="/candidates">Candidates</Link>

        <Link to="/analyze">Analyze</Link>
      </div>
    </nav>
  );
}

export default Navbar;