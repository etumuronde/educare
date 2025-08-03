import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import { useParams, Link } from "react-router-dom";

function QuizList() {
  const { classId } = useParams();
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    axios.get(`/quizzes/${classId}`)
      .then(res => setQuizzes(res.data));
  }, [classId]);

  return (
    <div>
      <h2>Quizzes</h2>
      <ul>
        {quizzes.map(q => (
          <li key={q._id}>
            {q.title} <Link to={`/take-quiz/${q._id}`}>Take Quiz</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuizList;