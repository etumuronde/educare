import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import { Link } from "react-router-dom";

function ClassList() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    axios.get("/classes").then(res => setClasses(res.data));
  }, []);

  return (
    <div>
      <h2>Classes</h2>
      <ul>
        {classes.map(c => (
          <li key={c._id}>
            <strong>{c.title}</strong> - {c.teacher?.name || "No teacher"}
            <br />
            <Link to={`/stream/${c._id}`}>Join Live Streaming</Link>
            {" | "}
            <Link to={`/videos/${c._id}`}>Video Library</Link>
            {" | "}
            <Link to={`/content/${c._id}`}>Course Content</Link>
            {" | "}
            <Link to={`/quizzes/${c._id}`}>Quizzes</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ClassList;