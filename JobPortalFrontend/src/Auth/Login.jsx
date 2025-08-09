import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCandidateContext } from "../Context/CandidateContext";

import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { candidate, loading } = useCandidateContext();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // console.log(candidate);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (loading) {
      setError("Still loading candidate data...");
      return;
    }
    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }

    const matchedUser = candidate?.find(
      (user) =>
        user.emailId === email.trim() && user.password === password.trim()
    );

    if (matchedUser) {
      setSuccess(`Welcome ${matchedUser.name}`);
      console.log("Login successful", matchedUser);
      console.log(email);
      console.log(password);

      navigate("/jobs", {
        state: {
          candidate: matchedUser,
          success: `Welcome ${matchedUser.name}`,
        },
      });
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="relative bg-gradient-to-r from-blue-600 via-purple-700 to-blue-800 h-screen w-full">
      {/* Top-left logo */}
      <h1 className="absolute top-5 left-8 text-white text-2xl font-bold">
        Job.<span className="text-blue-300">Seeker</span>
      </h1>

      {/* Centered login card */}
      <div className="flex items-center justify-center h-full">
        <div className="bg-[#000066] h-[19rem] w-[26vw] rounded-[10px] mt-2">
          <h2 className="text-white font-bold text-center mt-3 text-xl">
            Job Seeker Login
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="outline-none border border-blue-400 rounded-sm pl-2 h-10 text-sm w-[90%] text-white placeholder-gray-400 bg-transparent"
            />
            <button
              disabled={loading}
              className={`font-medium rounded-sm h-10 text-sm w-[90%] text-white ${
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500"
              }`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Footer links */}
          <div className="flex flex-col items-center mt-4 text-sm">
            <p className="text-gray-400">
              Don't have an account?{" "}
              <Link to="/sign-up-candidate" className="text-blue-400">
                Sign Up
              </Link>
            </p>
            <Link to="/recruiter" className="text-blue-400 mt-1">
              Login as Recruiter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
