import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ExamCategories from './components/ExamCategories';
import SmartFilters from './components/SmartFilters';
import ExamCalendar from './components/ExamCalendar';
import NotificationCenter from './components/NotificationCenter';
import TrendingSection from './components/TrendingSection';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme) {
      setDarkMode(JSON.parse(savedTheme));
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', JSON.stringify(newDarkMode));
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main>
        <ExamCategories darkMode={darkMode} />
        <SmartFilters darkMode={darkMode} />
        <TrendingSection darkMode={darkMode} />
        <ExamCalendar darkMode={darkMode} />
        <NotificationCenter darkMode={darkMode} />
      </main>
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;