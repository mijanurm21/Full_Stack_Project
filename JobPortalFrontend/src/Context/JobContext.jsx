import { createContext, useEffect, useState } from "react";

export const JobContext = createContext(null);

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchjobs() {
    try {
      const res = await fetch("https://localhost:7295/api/Jobs");
      const data = await res.json();
      setJobs(data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    }
  }

  async function addJobs(newJob) {
    try {
      const res = await fetch("https://localhost:7295/api/Jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/JSON",
        },
        body: JSON.stringify(newJob),
      });

      if (!res.ok) throw new error("Job not Added");

      const data = await res.json();
      setJobs((prev) => [...prev, data]);
      return data;
    } catch (error) {}
  }
  useEffect(() => {
    fetchjobs();
  }, []);
  return (
    <JobContext.Provider value={{ jobs, loading, addJobs }}>
      {children}
    </JobContext.Provider>
  );
};
