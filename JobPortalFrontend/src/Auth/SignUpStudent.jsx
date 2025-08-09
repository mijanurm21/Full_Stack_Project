import React, { useState } from "react";
import { useCandidateContext } from "../Context/CandidateContext";
import { useNavigate } from "react-router-dom";

const SignUpStudent = () => {
  const [formData, setFormData] = useState({
    name: "",
    emailId: "",
    password: "",
    ResumeLink: "NA",
  });
  const navigate = useNavigate();
  const { addCandidate, candidate } = useCandidateContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const candidateToSend = {
      CandidateName: formData.name,
      EmailId: formData.emailId,
      Password: formData.password,
      ResumeLink: formData.ResumeLink,
    };

    const emailExists = candidate?.some(
      (c) => c.emailId.toLowerCase() === formData.emailId.toLowerCase()
    );

    if (emailExists) {
      alert("Email already exists");
      return;
    }

    try {
      const result = await addCandidate(candidateToSend);
      console.log("Candidate added:", result);
      navigate("/login");
    } catch (error) {
      alert("Error adding candidate");
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 via-purple-700 to-blue-800 h-screen w-full flex items-center justify-center">
      <div className="absolute top-4 left-6 text-white text-2xl font-bold tracking-wide">
        Job.<span className="text-blue-300">Seeker</span>
      </div>

      <div className="bg-[#000066] h-[22rem] w-[26vw] rounded-[10px] mt-2">
        <h2 className="text-white font-bold text-center mt-3 text-xl">
          Recruiter Sign Up
        </h2>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 items-center mt-6"
        >
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="outline-none border border-blue-400 rounded-sm pl-2 h-10 text-sm w-[90%] text-white placeholder-gray-400 bg-transparent"
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.emailId}
            onChange={(e) =>
              setFormData({ ...formData, emailId: e.target.value })
            }
            className="outline-none border border-blue-400 rounded-sm pl-2 h-10 text-sm w-[90%] text-white placeholder-gray-400 bg-transparent"
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            className="outline-none border border-blue-400 rounded-sm pl-2 h-10 text-sm w-[90%] text-white placeholder-gray-400 bg-transparent"
          />
          <button
            type="submit"
            className="font-medium outline-none rounded-sm pl-2 h-10 text-sm w-[90%] text-white bg-blue-500"
          >
            Sign Up
          </button>
        </form>
        <div className="flex justify-center mt-4 text-sm text-gray-300">
          Already have an account?
          <a href="/login" className="text-blue-400 ml-1">
            Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default SignUpStudent;
