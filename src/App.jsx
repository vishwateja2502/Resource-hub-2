import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import StudentYearSemester from './components/StudentYearSemester';
import OneSemI from './components/1-Sem-I';
import OneSemII from './components/1-Sem-II';
import TwoSemI from './components/2-Sem-I';
import TwoSemII from './components/2-Sem-II';
import ChooseSubjects from './components/choose_subjects';
import ThreeSemI from './components/3-Sem-I';
import ThreeSemII from './components/3-Sem-II';
import FourSemI from './components/4-Sem-I';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/student" element={<StudentYearSemester />} />
        <Route path="/1-Sem-I" element={<OneSemI />} />
        <Route path="/1-Sem-II" element={<OneSemII />} />
        <Route path="/2-Sem-I" element={<TwoSemI />} />
        <Route path="/2-Sem-II" element={<TwoSemII />} />
        <Route path="/3-Sem-I" element={<ThreeSemI />} />
        <Route path="/3-Sem-II" element={<ThreeSemII />} />
        <Route path="/4-Sem-I" element={<FourSemI />} />
        <Route path="/choose_subjects" element={<ChooseSubjects />} />
      </Routes>
    </Router>
  );
}