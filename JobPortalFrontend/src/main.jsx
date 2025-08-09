import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { JobProvider } from "./Context/JobContext.jsx";
import RecruiterProvider from "./Context/RecuiterContext.jsx";
import CandidateProvider from "./Context/CandidateContext.jsx";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <JobProvider>
        <RecruiterProvider>
          <CandidateProvider>
            <App />
          </CandidateProvider>
        </RecruiterProvider>
      </JobProvider>
    </BrowserRouter>
  </StrictMode>
);
