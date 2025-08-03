import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ClassList from './components/ClassList';
import StreamingRoom from './components/StreamingRoom';
import ScheduleCalendar from './components/ScheduleCalendar';
import QuizList from './components/QuizList';
import TakeQuiz from './components/TakeQuiz';
import Results from './components/Results';
import VideoLibrary from './components/VideoLibrary';
import CourseContent from './components/CourseContent';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/classes" element={<ClassList />} />
        <Route path="/stream/:classId" element={<StreamingRoom />} />
        <Route path="/calendar" element={<ScheduleCalendar />} />
        <Route path="/quizzes/:classId" element={<QuizList />} />
        <Route path="/take-quiz/:quizId" element={<TakeQuiz />} />
        <Route path="/results" element={<Results />} />
        <Route path="/videos/:classId" element={<VideoLibrary />} />
        <Route path="/content/:classId" element={<CourseContent />} />
      </Routes>
    </>
  );
}

export default App;