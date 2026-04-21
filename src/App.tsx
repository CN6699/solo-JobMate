import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import JDAnalysis from './pages/JDAnalysis';
import CareerPlanning from './pages/CareerPlanning';
import ResumeOptimization from './pages/ResumeOptimization';
import MockInterview from './pages/MockInterview';
import QnA from './pages/QnA';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jd-analysis" element={<JDAnalysis />} />
        <Route path="/career-planning" element={<CareerPlanning />} />
        <Route path="/resume-optimization" element={<ResumeOptimization />} />
        <Route path="/mock-interview" element={<MockInterview />} />
        <Route path="/qna" element={<QnA />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;