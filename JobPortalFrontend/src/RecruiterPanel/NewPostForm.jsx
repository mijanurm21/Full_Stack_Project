import React, { useState } from "react";
import { useContext } from "react";
import { JobContext } from "../Context/JobContext";
import { useNavigate } from "react-router-dom";

const NewPostForm = () => {
  const [form, setForm] = useState({
    jobTitle: "",
    company: "",
    type: "In-office",
    description: "",
    skills: "",
    experience: "",
  });

  const navigate = useNavigate();

  const { addJobs } = useContext(JobContext);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newjob = {
      jobTitle: form.jobTitle,
      company: form.company,
      description: form.description,
      skills: form.skills,
      type: form.type,
      experience: form.experience,
      created: new Date().toISOString(),
    };

    addJobs(newjob);

    console.log("Posted:", newjob);
    alert("Job Posted!");

    setForm({
      jobTitle: "",
      company: "",
      type: "In-office",
      description: "",
      skills: "",
      experience: "",
    });
    navigate("/recruiter-dashboard");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-white">
      <input
        type="text"
        name="jobTitle"
        placeholder="Job Title"
        value={form.jobTitle}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-md"
      />
      <input
        type="text"
        name="company"
        placeholder="Company"
        value={form.company}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-md"
      />
      <select
        name="type"
        value={form.type}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-md bg-black"
      >
        <option value="In-office">In-office</option>
        <option value="Hybrid">Hybrid</option>
        <option value="Remote">Remote</option>
      </select>
      <input
        type="text"
        name="skills"
        placeholder="Skills"
        value={form.skills}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-md"
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-md"
      />
      <input
        type="text"
        name="experience"
        placeholder="Experience"
        value={form.experience}
        onChange={handleChange}
        className="w-full px-4 py-2 border rounded-md"
      />
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
      >
        Post Job
      </button>
    </form>
  );
};

export default NewPostForm;
