import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import { useParams } from "react-router-dom";

function TakeQuiz() {
  const { quizId } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [responses, setResponses] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    axios.get(`/quizzes/one/${quizId}`)
      .then(res => setQuiz(res.data));
  }, [quizId]);

  if (!quiz) return <div>Loading...</div>;

  const handleSelect = (qIdx, optIdx) => {
    const newResponses = [...responses];
    newResponses[qIdx] = optIdx;
    setResponses(newResponses);
  };

  const handleSubmit = () => {
    // Replace with actual studentId from auth context
    axios.post("/results", {
      quiz: quizId,
      student: "dummy-student-id",
      score: quiz.questions.reduce((acc, q, idx) => acc + (responses[idx] === q.answer ? 1 : 0), 0),
      responses
    }).then(() => setSubmitted(true));
  };

  return (
    <div>
      <h2>{quiz.title}</h2>
      {quiz.questions.map((q, idx) => (
        <div key={idx}>
          <p>{q.question}</p>
          {q.options.map((opt, oIdx) => (
            <label key={oIdx}>
              <input
                type="radio"
                name={`question-${idx}`}
                checked={responses[idx] === oIdx}
                onChange={() => handleSelect(idx, oIdx)}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}
      {!submitted ? (
        <button onClick={handleSubmit}>Submit Quiz</button>
      ) : (
        <p>Quiz submitted! Check your results in Results.</p>
      )}
    </div>
  );
}

export default TakeQuiz;