import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Profile from './pages/Profile'; // Import the new page

function App() {
  const [currentPage, setCurrentPage] = useState('Home');

  return (
    <div className="flex min-h-screen bg-[#020617] text-slate-200 font-sans">
      <Sidebar activePage={currentPage} setActivePage={setCurrentPage} />

      <main className="flex-1 ml-20">
        {/* Page Routing Logic */}
        {currentPage === 'Home' && <Home />}
        {currentPage === 'Profile' && <Profile />}
        
        {/* Placeholder Pages */}
        {(currentPage === 'Roadmap' || currentPage === 'Stats' || currentPage === 'Settings') && (
          <div className="p-10 text-center flex flex-col items-center justify-center h-screen">
            <h1 className="text-4xl font-bold text-white mb-4">{currentPage}</h1>
            <p className="text-slate-400 max-w-md">
              This module is currently under construction by the Lead Architect.
              <br/>Check back in Phase 2.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;