import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import AddCandidate from "./pages/AddCandidate";
import Candidates from "./pages/Candidates";
import Analyze from "./pages/Analyze";
import Results from "./pages/Results";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/add" element={<AddCandidate />} />

        <Route path="/candidates" element={<Candidates />} />

        <Route path="/analyze" element={<Analyze />} />

        <Route path="/results" element={<Results />} />
      </Routes>
    </>
  );
}

export default App;