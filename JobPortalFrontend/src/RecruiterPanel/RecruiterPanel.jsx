import React, { useState } from "react";
import NewPostForm from "./NewPostForm";
import { FaBars } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const RecruiterDashboard = () => {
  const [activeTab, setActiveTab] = useState("joblist");
  const [showForm, setShowForm] = useState(false);
  const [Active, setActive] = useState(false);
  const location = useLocation();
  const { recruiter } = location.state || {};
  console.log(recruiter);
  const navigate = useNavigate();

  const handleShowForm = () => {
    setActiveTab("");
    setShowForm(true);
  };

  const handleLogout = () => {
    console.log("Logging out...");
    navigate("/recruiter");
    setActive(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 via-purple-700 to-blue-800">
      {/* Header */}
      <header className="  bg-blue-500 p-3 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-semibold ">
          Job. <span className="text-white">Seeker</span>
        </h1>
        <div className="flex gap-4 items-center">
          <p className="font-semibold text-white">
            Hello, {recruiter.recruiterName} 👋{" "}
          </p>
          <FaBars
            onClick={() => {
              setActive((prev) => !prev);
            }}
          />
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex justify-between px-6 py-2">
          <div className="flex gap-4">
            <button
              onClick={() => {
                setActiveTab("joblist");
                setShowForm(false);
              }}
              className={`py-2 font-medium ${
                activeTab === "joblist"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600"
              }`}
            >
              Job List
            </button>
            <button
              onClick={() => {
                setActiveTab("candidates");
                setShowForm(false);
              }}
              className={`py-2 font-medium ${
                activeTab === "candidates"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600"
              }`}
            >
              Candidates
            </button>
          </div>
          <button
            className="bg-blue-200 text-blue-600 font-semibold px-4 py-2 rounded hover:bg-blue-500 hover:text-white"
            onClick={() => handleShowForm(true)}
          >
            Create Job
          </button>
        </div>
      </nav>

      {/* Content Section */}
      <main className="p-6">
        {activeTab === "joblist" && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Job List</h2>
            <p>Here are the jobs you’ve posted.</p>
            //yha list aayegi
          </div>
        )}
        {activeTab === "candidates" && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Candidates</h2>
            <p>List of candidates who applied.</p>
          </div>
        )}
      </main>

      {/* Create Job Modal */}
      {showForm && (
        <section className="px-6 pb-6 text-white ">
          <div className=" p-6 rounded-md shadow-md mt-4 bg-[#000066]">
            <div className="flex justify-between items-center mb-4 ">
              <h2 className="text-lg font-semibold ">Create New Job</h2>
            </div>
            <NewPostForm />
          </div>
        </section>
      )}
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

export default RecruiterDashboard;
