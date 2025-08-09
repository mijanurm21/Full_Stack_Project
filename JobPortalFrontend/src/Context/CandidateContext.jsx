import { createContext, useContext, useEffect, useState } from "react";

export const candidateContext = createContext(null);

const CandidateProvider = ({ children }) => {
  const [candidate, setCandidate] = useState([]);
  const [loading, setLoading] = useState(true);

  //  Fetch all candidates
  const fetchCandidates = async () => {
    try {
      const res = await fetch("https://localhost:7295/api/Candidates");
      const data = await res.json();
      setCandidate(data);
    } catch (error) {
      console.error("Failed to fetch candidates:", error);
    } finally {
      setLoading(false);
    }
  };

  // Add a new candidate
  const addCandidate = async (newCandidate) => {
    try {
      setLoading(true);
      const res = await fetch("https://localhost:7295/api/Candidates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCandidate),
      });

      if (!res.ok) throw new Error("Failed to post candidate");

      const data = await res.json();

      setCandidate((prev) => [...prev, data]);

      return data;
    } catch (error) {
      console.error("Failed to add candidate:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  return (
    <candidateContext.Provider
      value={{ candidate, loading, addCandidate, fetchCandidates }}
    >
      {children}
    </candidateContext.Provider>
  );
};

export default CandidateProvider;

export const useCandidateContext = () => useContext(candidateContext);
