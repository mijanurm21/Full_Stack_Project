import React, { useState } from "react";
import { RecruiterContext } from "../Context/RecuiterContext";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";

const SignUpRecruiter = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { recruiters, addRecruiter } = useContext(RecruiterContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Name:", formData.name);
    console.log("Email:", formData.email);
    console.log("Password:", formData.password);

    const newRecruiter = {
      RecruiterName: formData.name,
      EmailId: formData.email,
      Password: formData.password,
    };

    const exits = recruiters.some(
      (c) => c.emailId.toLowerCase() === formData.email.toLowerCase()
    );

    if (exits) {
      alert("Email already exists");
      return;
    } else {
      try {
        const result = await addRecruiter(newRecruiter);
        navigate("/recruiter");
      } catch (error) {
        alert("failed to signUp");
      }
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
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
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
          <a href="/recruiter" className="text-blue-400 ml-1">
            Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default SignUpRecruiter;
