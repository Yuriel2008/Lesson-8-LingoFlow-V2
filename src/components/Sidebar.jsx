import React from 'react';
import { Home, Map, BarChart2, User, Settings, Zap } from 'lucide-react';

const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { icon: Home, label: 'Home' },
    { icon: Map, label: 'Roadmap' },
    { icon: BarChart2, label: 'Stats' },
    { icon: User, label: 'Profile' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    // Added "glass-panel" here
    <div className="h-screen w-20 fixed left-0 top-0 flex flex-col items-center py-8 
                    glass-panel border-r-0 z-50">
      
      {/* Added "glow-violet" here */}
      <div className="mb-12 p-3 bg-violet-600/20 rounded-xl border border-violet-500/30 glow-violet">
        <Zap className="w-8 h-8 text-violet-400" />
      </div>

      <nav className="flex-1 flex flex-col gap-8 w-full px-4">
        {menuItems.map((item, index) => (
          <button 
            key={index} 
            onClick={() => setActivePage(item.label)}
            // Added "mechanical-btn" logic
            className={`group relative flex justify-center items-center w-full p-3 rounded-xl transition-all duration-300 mechanical-btn
              ${activePage === item.label 
                ? 'bg-violet-600 text-white glow-violet' 
                : 'text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
          >
            <item.icon className="w-6 h-6" />
          </button>
        ))}
      </nav>
    </div>
  );
};
export default Sidebar;