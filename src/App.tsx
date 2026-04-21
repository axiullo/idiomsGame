import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FillBlankGame from './pages/FillBlankGame';
import ImageIdiomGame from './pages/ImageIdiomGame';
import ResultPage from './pages/ResultPage';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/game/fill" element={<FillBlankGame />} />
        <Route path="/game/image" element={<ImageIdiomGame />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </Router>
  );
}

export default App;
