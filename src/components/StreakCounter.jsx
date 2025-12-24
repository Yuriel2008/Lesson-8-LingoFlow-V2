import React from 'react';
import { Flame } from 'lucide-react';
import { motion } from 'framer-motion';

const StreakCounter = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel rounded-xl px-4 py-3 flex items-center gap-3"
    >
      <div className="relative">
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center"
        >
          <Flame className="w-5 h-5 text-white" />
        </motion.div>
        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-cyan-500 flex items-center justify-center border border-slate-900">
          <span className="text-[10px] font-bold text-white">7</span>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-xs text-slate-400 uppercase tracking-wider">Streak</span>
        <span className="text-lg font-bold text-white text-shadow-cyan">7 Days</span>
      </div>
    </motion.div>
  );
};

export default StreakCounter;