import React from 'react';
import { Map, CheckCircle2, Lock, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Roadmap = () => {
  const levels = [
    { id: 1, title: "Basics", subtitle: "Letters & Sounds", status: "completed" },
    { id: 2, title: "Greetings", subtitle: "Hello & Goodbye", status: "completed" },
    { id: 3, title: "Phrases", subtitle: "Common Expressions", status: "active" },
    { id: 4, title: "Numbers", subtitle: "Counting 1-100", status: "locked" },
    { id: 5, title: "Colors", subtitle: "Basic Colors", status: "locked" },
    { id: 6, title: "Food", subtitle: "Ordering & Dining", status: "locked" },
    { id: 7, title: "Travel", subtitle: "Getting Around", status: "locked" },
    { id: 8, title: "Shopping", subtitle: "Buying Things", status: "locked" },
  ];

  return (
    <div className="p-8 max-w-3xl mx-auto pb-24">
      {/* Header */}
      <header className="mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
          <Map className="w-5 h-5 text-violet-400" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Learning Roadmap</h1>
          <p className="text-slate-400">Your journey to fluency</p>
        </div>
      </header>

      {/* The Timeline */}
      <div className="relative">
        {/* The Vertical Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-violet-500/50 to-slate-800"></div>

        <div className="space-y-6">
          {levels.map((level) => (
            <motion.div 
              key={level.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: level.id * 0.1 }}
              className="relative pl-20"
            >
              {/* The Circle Node on the Line */}
              <div className={`absolute left-4 w-8 h-8 rounded-full flex items-center justify-center z-10 border 
                ${level.status === 'completed' ? 'bg-cyan-500 border-cyan-400 text-white' : ''}
                ${level.status === 'active' ? 'bg-violet-600 border-violet-400 text-white glow-violet' : ''}
                ${level.status === 'locked' ? 'bg-slate-800 border-slate-700 text-slate-500' : ''}
              `}>
                {level.status === 'completed' && <CheckCircle2 className="w-4 h-4" />}
                {level.status === 'active' && <span className="text-xs font-bold">{level.id}</span>}
                {level.status === 'locked' && <Lock className="w-3 h-3" />}
              </div>

              {/* The Card */}
              <div className={`glass-panel rounded-xl p-5 flex items-center justify-between transition-all
                ${level.status === 'active' ? 'border-violet-500/30 glow-violet' : ''}
                ${level.status === 'locked' ? 'opacity-50 grayscale' : ''}
              `}>
                <div>
                  <h3 className="text-white font-semibold text-lg">{level.title}</h3>
                  <p className="text-slate-400 text-sm">{level.subtitle}</p>
                </div>

                {/* Right Side Action */}
                {level.status === 'completed' && (
                  <span className="text-cyan-400 text-sm flex items-center gap-1 font-medium">
                    <CheckCircle2 className="w-4 h-4" /> Done
                  </span>
                )}
                {level.status === 'active' && (
                  <button className="px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-lg mechanical-btn hover:bg-violet-500 flex items-center gap-2">
                    <Play className="w-3 h-3" /> Continue
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;