import React from 'react';
import { Play, Lock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const MissionCard = ({ mission }) => {
  const isLocked = mission.status === 'locked';
  const isCompleted = mission.status === 'completed';
  const isActive = mission.status === 'active';

  return (
    <motion.div 
      whileHover={!isLocked ? { scale: 1.02 } : {}}
      className={`relative glass-panel rounded-xl p-6 border transition-all duration-300
        ${isCompleted ? 'border-cyan-500/30' : ''}
        ${isActive ? 'border-violet-500/30 glow-violet' : ''}
        ${isLocked ? 'opacity-50 grayscale cursor-not-allowed border-slate-800' : 'cursor-pointer'}
      `}
    >
      {/* 1. The Header (Title + Icon) */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* The Icon Box */}
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center 
            ${isCompleted ? 'bg-cyan-500/20 text-cyan-400' : ''}
            ${isActive ? 'bg-violet-500/20 text-violet-400' : ''}
            ${isLocked ? 'bg-slate-800 text-slate-500' : ''}
          `}>
            {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <span className="font-bold">{mission.id}</span>}
          </div>
          
          {/* The Text */}
          <div>
            <h3 className="text-white font-semibold text-lg">{mission.title}</h3>
            <p className="text-slate-400 text-sm">{mission.subtitle}</p>
          </div>
        </div>
        
        {/* XP Badge */}
        <div className="px-2 py-1 rounded-md bg-white/5 text-xs font-medium text-slate-300">
          +{mission.xp} XP
        </div>
      </div>

      {/* 2. State: Completed */}
      {isCompleted && (
        <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4" /> Completed
        </div>
      )}

      {/* 3. State: Active (Progress Bar + Button) */}
      {isActive && (
        <div className="mt-4">
          {mission.progress > 0 && (
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Progress</span>
                <span className="text-violet-400">{mission.progress}%</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-violet-600 rounded-full" style={{ width: `${mission.progress}%` }}></div>
              </div>
            </div>
          )}
          <button className="w-full py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-medium flex items-center justify-center gap-2 mechanical-btn">
            <Play className="w-4 h-4 fill-white" /> {mission.progress > 0 ? "Continue" : "Start Mission"}
          </button>
        </div>
      )}

      {/* 4. State: Locked (Overlay) */}
      {isLocked && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
           <div className="w-12 h-12 rounded-full bg-slate-900/80 border border-slate-700 flex items-center justify-center backdrop-blur-sm">
              <Lock className="w-5 h-5 text-slate-500" />
           </div>
        </div>
      )}
    </motion.div>
  );
};

export default MissionCard;