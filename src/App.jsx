import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Roadmap from './pages/Roadmap';
import Stats from './pages/Stats';
import Settings from './pages/Settings';
import Lesson from './pages/Lesson'; // <--- Import Lesson

function App() {
  const [currentPage, setCurrentPage] = useState('Home');
  const [isLearning, setIsLearning] = useState(false); // <--- New State for Lesson Mode

  // Function to start the lesson
  const startLesson = () => {
    setIsLearning(true);
  };

  // Function to exit the lesson
  const exitLesson = () => {
    setIsLearning(false);
  };

  // If user is learning, show ONLY the Lesson page (No Sidebar)
  if (isLearning) {
    return <Lesson onExit={exitLesson} />;
  }

  return (
    <div className="flex min-h-screen bg-[#020617] text-slate-200 font-sans">
      <Sidebar activePage={currentPage} setActivePage={setCurrentPage} />

      <main className="flex-1 ml-20">
        {/* Pass startLesson to Home so the buttons work */}
        {currentPage === 'Home' && <Home startLesson={startLesson} />}
        
        {currentPage === 'Roadmap' && <Roadmap />}
        {currentPage === 'Stats' && <Stats />}
        {currentPage === 'Profile' && <Profile />}
        {currentPage === 'Settings' && <Settings />}
      </main>
    </div>
  );
}

export default App;