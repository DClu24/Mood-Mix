import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Mix from './pages/Mix';
import Results from './pages/Results';
import Favorites from './pages/Favorites';
import About from './pages/About';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/mix" element={<Mix />} />
              <Route path="/results" element={<Results />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
          <footer className="bg-white/50 backdrop-blur-sm border-t-2 border-orange-300 py-6 mt-12">
            <div className="max-w-7xl mx-auto px-4 text-center text-gray-600">
              <p>© 2026 MoodMix. Built with React, Node.js, and lots of 🔥</p>
            </div>
          </footer>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
