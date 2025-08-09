import { Routes, Route } from "react-router-dom";
import Login from "./Auth/Login";
import RecuiterLogin from "./Auth/RecuiterLogin";
import SignUpStudent from "./Auth/SignUpStudent";
import SignUpRecruiter from "./Auth/SignUpRecruiter";
import RecruiterPanel from "./RecruiterPanel/RecruiterPanel";
import JobSeekerHome from "./CandidatePanel/JobSeekerHome";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/recruiter" element={<RecuiterLogin />} />
      <Route path="/sign-up-candidate" element={<SignUpStudent />} />
      <Route path="/sign-up-recruiter" element={<SignUpRecruiter />} />
      <Route path="/recruiter-dashboard" element={<RecruiterPanel />} />
      <Route path="/jobs" element={<JobSeekerHome />} />
    </Routes>
  );
}

export default App;
