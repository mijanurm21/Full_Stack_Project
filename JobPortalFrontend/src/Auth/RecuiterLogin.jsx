import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { RecruiterContext } from "../Context/RecuiterContext";
import { useNavigate } from "react-router-dom";

const RecuiterLogin = () => {
  const { recruiters } = useContext(RecruiterContext);
  const navigate = useNavigate();
  console.log(recruiters);

  const [email, setEmail] = useState("");
  const [Password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email);
    console.log(Password);

    if (!email || !Password) {
      alert("Fill both Email and Password");
      return;
    }

    const matchUser = recruiters.find(
      (user) =>
        user?.emailId?.trim().toLowerCase() === email.trim().toLowerCase() &&
        user?.password?.trim() === Password.trim()
    );

    if (matchUser) {
      navigate("/recruiter-dashboard", {
        state: {
          recruiter: matchUser,
        },
      });
    } else {
      alert("Invalid email or password.");
    }
  };

  return (
    <>
      <div className="absolute bg-gradient-to-r from-blue-600 via-purple-700 to-blue-800 h-screen w-full flex items-center justify-center">
        {/* Job.Seeker top-left */}
        <div className="absolute top-4 left-6 text-white font-bold text-xl">
          Job.<span className="text-yellow-300">Seeker</span>
        </div>

        <div className="bg-[#000066] w-[26vw] rounded-[10px] mt-2 pb-5">
          <h2 className="text-white font-medium font-bold text-center mt-3 text-xl">
            Recruiter Login
          </h2>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 items-center mt-7"
          >
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="outline-none border border-blue-400 rounded-sm pl-2 h-10 text-sm w-[90%] text-white placeholder-gray-400 bg-transparent"
            />
            <input
              type="password"
              placeholder="Password"
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
              className="outline-none border border-blue-400 rounded-sm pl-2 h-10 text-sm w-[90%] text-white placeholder-gray-400 bg-transparent"
            />
            <button className="font-medium rounded-sm h-10 text-sm w-[90%] text-white bg-blue-500">
              Login
            </button>
          </form>
          <div className="flex flex-col items-center mt-4 text-sm">
            <p className="text-gray-400">
              Don't have an account?
              <Link to="/sign-up-recruiter" className="text-blue-400 ml-1">
                Sign Up
              </Link>
            </p>
            <Link to="/login" className="text-blue-400 mt-1">
              Login as Candidate
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default RecuiterLogin;
