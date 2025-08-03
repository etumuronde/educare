import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";

function CourseContent() {
  const { classId } = useParams();
  const [classObj, setClassObj] = useState(null);

  useEffect(() => {
    axios.get(`/classes/${classId}`)
      .then(res => setClassObj(res.data));
  }, [classId]);

  if (!classObj) return <div>Loading...</div>;

  return (
    <div>
      <h2>Course Content: {classObj.title}</h2>
      {classObj.materials && classObj.materials.length > 0 ? (
        <ul>
          {classObj.materials.map((mat, idx) => (
            <li key={idx}>{mat}</li>
          ))}
        </ul>
      ) : (
        <p>No course materials available.</p>
      )}
    </div>
  );
}

export default CourseContent;