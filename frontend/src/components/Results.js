import React, { useEffect, useState } from "react";
import axios from "../api/axios";

function Results() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Replace with actual studentId from auth context
    axios.get("/results/dummy-student-id")
      .then(res => setResults(res.data));
  }, []);

  return (
    <div>
      <h2>My Quiz Results</h2>
      <ul>
        {results.map(r => (
          <li key={r._id}>
            {r.quiz?.title || "Unknown quiz"} — Score: {r.score}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Results;