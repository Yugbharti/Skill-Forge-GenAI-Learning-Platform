import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import RoadmapForm from './pages/RoadmapForm';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';
import ChatBot from './components/ChatBot';
import Auth from './pages/Auth';
import UserDashboard from './pages/UserDashboard';

function App() {
  const [isDark, setIsDark] = useState(() => {
    return document.documentElement.classList.contains('dark') || true;
  });

  const [theme, setTheme] = useState('forest');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    
    // Remote old themes
    root.classList.remove('theme-forest', 'theme-nether', 'theme-ocean', 'theme-desert');
    root.classList.add(`theme-${theme}`);
  }, [isDark, theme]);

  const toggleTheme = () => setIsDark(!isDark);
  
  const cycleColorTheme = () => {
    const themes = ['forest', 'nether', 'ocean', 'desert'];
    const nextIndex = (themes.indexOf(theme) + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col font-vt323 text-xl pb-10">
          <Navbar 
            isDark={isDark} 
            toggleTheme={toggleTheme} 
            cycleColorTheme={cycleColorTheme} 
            currentTheme={theme} 
          />
          <main className="flex-grow max-w-7xl mx-auto w-full px-4 pt-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<UserDashboard />} />
              <Route path="/create" element={<RoadmapForm />} />
              <Route path="/roadmap/:id" element={<Dashboard />} />
            </Routes>
          </main>
          <ChatBot />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
