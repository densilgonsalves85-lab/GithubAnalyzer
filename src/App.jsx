import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Profile from './pages/Profile';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-github-darker text-github-text font-sans antialiased selection:bg-primary-500/30">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user/:username" element={<Profile />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
