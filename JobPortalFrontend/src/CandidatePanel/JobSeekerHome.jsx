import React, { useState, useContext } from "react";
import { FaBars } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { JobContext } from "../Context/JobContext";

const JobSeekerHome = () => {
  const [Active, setActive] = useState(false);
  const [filters, setFilters] = useState({
    role: "",
    type: "",
    skills: "",
    location: "",
  });

  const location = useLocation();
  const navigate = useNavigate();
  const { success, candidate } = location.state || {};
  const { jobs } = useContext(JobContext);

  const handleLogout = () => {
    setActive(false);
    navigate("/login");
  };

  function getDaysAgo(dateString) {
    const createdDate = new Date(dateString);
    const today = new Date();
    const diffTime = today - createdDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return "today";
    if (diffDays === 1) return "1 day ago";
    return `${diffDays} days ago`;
  }

  const filteredJobs = jobs.filter((job) => {
    const matchesRole = filters.role
      ? job.jobTitle?.toLowerCase().includes(filters.role.toLowerCase())
      : true;
    const matchesType = filters.type
      ? job.type?.toLowerCase() === filters.type.toLowerCase()
      : true;
    const matchesSkills = filters.skills
      ? (Array.isArray(job.skills) ? job.skills.join(",") : job.skills || "")
          .toLowerCase()
          .includes(filters.skills.toLowerCase())
      : true;

    return matchesRole && matchesType && matchesSkills;
  });

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-800 via-purple-900 to-violet-950 p-6 text-white">
      {/* Header */}
      <div className="flex justify-between">
        <h1 className="text-2xl font-semibold">
          Job. <span className="text-white">Seeker</span>
        </h1>
        <div className="flex gap-4 items-center">
          <p className="font-semibold text-white">
            Hello, {candidate?.candidateName || "Guest"}👋
          </p>
          <FaBars onClick={() => setActive((prev) => !prev)} />
        </div>
      </div>

      {/* Hero Text */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold">
          Your ideal job awaits, start the search
        </h2>
        <p className="text-gray-300">
          Get latest job openings that best suits you!
        </p>
      </div>

      {/* Search Filters */}
      <div className="flex flex-wrap gap-4 justify-center mb-10">
        <input
          type="text"
          placeholder="Job Role"
          value={filters.role}
          onChange={(e) => setFilters({ ...filters, role: e.target.value })}
          className="outline-0 bg-white text-black rounded-sm pl-2"
        />
        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          className="px-2 py-2 rounded bg-white text-black"
        >
          <option value="">All Types</option>
          <option>In-Office</option>
          <option>Hybrid</option>
          <option>Remote</option>
        </select>
        <input
          type="text"
          placeholder="Skills"
          value={filters.skills}
          onChange={(e) => setFilters({ ...filters, skills: e.target.value })}
          className="outline-0 bg-white text-black rounded-sm pl-2"
        />
      </div>

      {/* Job Cards */}
      {filteredJobs.length > 0 ? (
        filteredJobs.map((job) => (
          <div key={job.id} className="space-y-6 max-w-4xl mx-auto pt-4">
            <div className="bg-white text-black rounded p-4 shadow-md">
              <div className="flex justify-between">
                <div>
                  <h3 className="font-bold text-lg">
                    {job.jobTitle || "No title provided"} ({job.company})
                  </h3>
                  <p className="text-sm text-gray-700">{job.type}</p>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {job?.skills ? (
                      (Array.isArray(job.skills)
                        ? job.skills
                        : job.skills.split(",")
                      ).map((skill, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-200 text-sm px-2 py-1 rounded"
                        >
                          {skill.trim()}
                        </span>
                      ))
                    ) : (
                      <span className="text-gray-500 text-sm">
                        No skills listed
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">
                    Posted {getDaysAgo(job.created)}
                  </p>
                  <button
                    onClick={() => alert("Applied")}
                    className="bg-blue-500 text-white px-4 py-1 rounded mt-2 cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-400">No jobs match your filters</p>
      )}

      {/* Logout Popup */}
      {Active && (
        <div className="absolute top-10 right-0 bg-white border border-gray-300 rounded shadow-md p-4 w-40 z-50">
          <p className="text-gray-800 font-medium mb-2">Are you sure?</p>
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default JobSeekerHome;
