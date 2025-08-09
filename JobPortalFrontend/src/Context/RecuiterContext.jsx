import { createContext, useContext, useEffect, useState } from "react";

export const RecruiterContext = createContext(null);

const RecruiterProvider = ({ children }) => {
  const [recruiters, setRecruiters] = useState([]); // ✅ should be array
  const [loading, setLoading] = useState(true);

  const fetchRecruiters = async () => {
    try {
      const res = await fetch("https://localhost:7295/api/Recruiters");

      const text = await res.text(); // ✅ read as text
      const data = text ? JSON.parse(text) : []; // ✅ safe parse

      setRecruiters(data);
    } catch (error) {
      console.error("Failed to fetch recruiters:", error);
    } finally {
      setLoading(false);
    }
  };

  const addRecruiter = async (newRecruiter) => {
    try {
      const res = await fetch("https://localhost:7295/api/Recruiters", {
        method: "POST", // ✅ use uppercase POST
        headers: {
          "Content-Type": "application/json", // ✅ lowercase json
        },
        body: JSON.stringify(newRecruiter),
      });

      if (!res.ok) throw new Error("Failed to post recruiter");

      const data = await res.json();
      setRecruiters((prev) => [...prev, data]); // ✅ recruiters array
      return data;
    } catch (error) {
      console.error("Failed to add recruiter:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecruiters();
  }, []);

  return (
    <RecruiterContext.Provider value={{ recruiters, loading, addRecruiter }}>
      {children}
    </RecruiterContext.Provider>
  );
};

export default RecruiterProvider;

export const useRecruiterContext = () => useContext(RecruiterContext); // ✅ custom hook
