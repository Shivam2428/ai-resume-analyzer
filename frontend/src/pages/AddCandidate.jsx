import { useState } from "react";
import axios from "axios";

function AddCandidate() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skills: "",
    experience: "",
    education: "",
    resumeText: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(","),
      };

      await axios.post(
        "https://ai-resume-backend-w4q1.onrender.com/api/candidates",
        payload
      );

      alert("Candidate Added Successfully");

      setFormData({
        name: "",
        email: "",
        skills: "",
        experience: "",
        education: "",
        resumeText: "",
      });
    } catch (error) {
      console.log(error);

      alert("Error Adding Candidate");
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="title">Add Candidate</h1>

        <form
          onSubmit={handleSubmit}
          className="card"
        >
          <input
            type="text"
            placeholder="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            placeholder="Skills (React, Node.js)"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            placeholder="Experience"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            placeholder="Education"
            name="education"
            value={formData.education}
            onChange={handleChange}
          />

          <textarea
            rows="6"
            placeholder="Resume Text"
            name="resumeText"
            value={formData.resumeText}
            onChange={handleChange}
          />

          <button type="submit">
            Add Candidate
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddCandidate;