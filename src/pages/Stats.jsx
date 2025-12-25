import React from 'react';
import { BarChart3, TrendingUp, Trophy, Target, Clock, User, Zap, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Stats = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto pb-24">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-violet-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Statistics</h1>
        </div>
        <p className="text-slate-400">Track your learning progress</p>
      </motion.header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        {/* Weekly Activity Chart (Visual Only) */}
        <motion.div className="glass-panel rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Weekly Activity</h2>
            <div className="flex items-center gap-1 text-cyan-400 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>+15% vs last week</span>
            </div>
          </div>
          
          <div className="flex items-end justify-between gap-2 h-40">
             {/* Dummy Bars representing Mon-Sun */}
             <Bar height="60%" label="Mon" />
             <Bar height="40%" label="Tue" />
             <Bar height="100%" label="Wed" />
             <Bar height="75%" label="Thu" />
             <Bar height="45%" label="Fri" />
             <Bar height="90%" label="Sat" />
             <Bar height="30%" label="Sun" color="bg-violet-500" />
          </div>
        </motion.div>

        {/* Overview List */}
        <motion.div className="glass-panel rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Overview</h2>
          <div className="space-y-4">
            <OverviewItem label="Total XP Earned" value="2,450" color="text-violet-400" />
            <OverviewItem label="Lessons Completed" value="28" color="text-cyan-400" />
            <OverviewItem label="Average Accuracy" value="87%" color="text-green-400" />
            <OverviewItem label="Time Spent" value="12h 34m" color="text-white" />
            <OverviewItem label="Current Streak" value="7 days" color="text-orange-400" />
          </div>
        </motion.div>
      </div>

      {/* Achievements Section */}
      <motion.section>
        <h2 className="text-lg font-semibold text-white mb-4">Achievements</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Achievement icon={Zap} color="text-violet-400" title="First Steps" sub="Complete your first lesson" />
          <Achievement icon={Target} color="text-violet-400" title="Sharpshooter" sub="Get 100% accuracy" />
          <Achievement icon={Clock} color="text-violet-400" title="Dedicated" sub="Practice for 7 days" />
          <Achievement icon={Award} color="text-slate-500" title="Champion" sub="Reach Gold rank" locked />
        </div>
      </motion.section>
    </div>
  );
};

// Helper Components
const Bar = ({ height, label, color = "bg-violet-500/50" }) => (
  <div className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
    <div className={`w-full rounded-t-md ${color}`} style={{ height: height }}></div>
    <span className="text-xs text-slate-400">{label}</span>
  </div>
);

const OverviewItem = ({ label, value, color }) => (
  <div className="flex items-center justify-between">
    <span className="text-slate-400">{label}</span>
    <span className={`text-xl font-bold ${color}`}>{value}</span>
  </div>
);

const Achievement = ({ icon: Icon, color, title, sub, locked }) => (
  <div className={`glass-panel rounded-xl p-4 flex items-center gap-4 ${locked ? 'opacity-50 grayscale' : ''}`}>
    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${locked ? 'bg-slate-800' : 'bg-violet-500/20'}`}>
      <Icon className={`w-6 h-6 ${color}`} />
    </div>
    <div>
      <h3 className="text-white font-medium">{title}</h3>
      <p className="text-slate-400 text-sm">{sub}</p>
    </div>
  </div>
);

export default Stats;
