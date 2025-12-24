import React from 'react';
import { User, Pen, Trophy, Target, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = () => {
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
            <User className="w-5 h-5 text-violet-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Profile</h1>
        </div>
        <p className="text-slate-400">Manage your account</p>
      </motion.header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Avatar Card */}
        <motion.div className="lg:col-span-1">
          <div className="glass-panel rounded-xl p-6 text-center">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center text-3xl font-bold text-white glow-violet">
                L
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white mechanical-btn">
                <Pen className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-xl font-bold text-white mb-1">Learner</h2>
            <p className="text-slate-400 text-sm mb-4">Member since Jan 2024</p>
            
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-400 text-sm font-medium">Silver II</div>
              <div className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-sm font-medium">Level 12</div>
            </div>
            
            <button className="w-full py-3 rounded-lg bg-violet-600 text-white font-medium mechanical-btn hover:bg-violet-500">
              Edit Profile
            </button>
          </div>
        </motion.div>

        {/* Right Column: Stats & Goals */}
        <motion.div className="lg:col-span-2 space-y-6">
          
          {/* Stats Grid */}
          <div className="glass-panel rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Your Stats</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <StatBox icon={Trophy} color="text-violet-400" value="2,450" label="Total XP" />
              <StatBox icon={Target} color="text-cyan-400" value="87%" label="Accuracy" />
              <StatBox icon={Clock} color="text-green-400" value="12h" label="Time Spent" />
              <StatBox icon={User} color="text-orange-400" value="28" label="Lessons" />
            </div>
          </div>

          {/* Learning Goals */}
          <div className="glass-panel rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Learning Goals</h3>
            <div className="space-y-4">
              <GoalBar label="Daily XP Goal" current="75" max="100" color="violet" />
              <GoalBar label="Weekly Streak" current="7" max="7" color="cyan" unit="Days" />
              <GoalBar label="Monthly Lessons" current="28" max="50" color="green" />
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

// Helper Components
const StatBox = ({ icon: Icon, color, value, label }) => (
  <div className="text-center p-4 rounded-lg bg-white/5">
    <Icon className={`w-6 h-6 ${color} mx-auto mb-2`} />
    <p className="text-2xl font-bold text-white">{value}</p>
    <p className="text-slate-400 text-sm">{label}</p>
  </div>
);

const GoalBar = ({ label, current, max, color, unit = "XP" }) => {
  const percentage = Math.min((parseInt(current) / parseInt(max)) * 100, 100);
  const colorClass = color === 'violet' ? 'bg-violet-600' : color === 'cyan' ? 'bg-cyan-500' : 'bg-green-500';
  const textClass = color === 'violet' ? 'text-violet-400' : color === 'cyan' ? 'text-cyan-400' : 'text-green-400';

  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-slate-400">{label}</span>
        <span className={textClass}>{current} / {max} {unit}</span>
      </div>
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          className={`h-full ${colorClass} rounded-full`}
        />
      </div>
    </div>
  );
};

export default Profile;