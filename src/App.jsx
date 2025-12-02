import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Chapter from './pages/Chapter';
import AiTutor from './pages/AiTutor';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chapter/:id" element={<Chapter />} />
          <Route path="/ai-tutor" element={<AiTutor />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
