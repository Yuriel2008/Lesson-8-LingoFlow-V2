import React from 'react';
import { Trophy, Flame, Zap, CheckCircle2 } from 'lucide-react';
import MissionCard from '../components/MissionCard';

const Home = () => {
  // The Data for your missions
  const missions = [
    { id: 1, title: "Basics", subtitle: "Learn letters & sounds", xp: 50, status: "completed", color: "cyan" },
    { id: 2, title: "Greetings", subtitle: "Hello & Goodbye", xp: 75, status: "completed", color: "cyan" },
    { id: 3, title: "Common Phrases", subtitle: "Everyday expressions", xp: 100, status: "active", progress: 45, color: "violet" },
    { id: 4, title: "Numbers", subtitle: "Counting 1-100", xp: 80, status: "active", progress: 0, color: "violet" },
    { id: 5, title: "Food", subtitle: "Ordering & Dining", xp: 120, status: "locked", color: "slate" },
    { id: 6, title: "Travel", subtitle: "Getting around", xp: 150, status: "locked", color: "slate" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto pb-24">
      {/* 1. THE HEADER (Clean Version) */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Welcome back, Learner</h1>
          <p className="text-slate-400">Continue your language journey</p>
        </div>
        
        {/* The HUD */}
        <div className="flex gap-4">
            <div className="flex items-center gap-2 px-4 py-2 glass-panel rounded-lg text-orange-400 border border-orange-500/20">
                <Flame className="w-5 h-5 fill-orange-500/20" /> 
                <span className="font-bold font-mono">12 DAY STREAK</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 glass-panel rounded-lg text-cyan-400 border border-cyan-500/20">
                <Trophy className="w-5 h-5" /> 
                <span className="font-bold font-mono">2,450 XP</span>
            </div>
        </div>
      </header>

      {/* 2. THE STATS ROW */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard icon={Zap} color="text-violet-400" label="Total XP" value="2,450" />
        <StatCard icon={Trophy} color="text-cyan-400" label="Rank" value="Silver II" />
        <StatCard icon={CheckCircle2} color="text-green-400" label="Accuracy" value="87%" />
      </section>

      {/* 3. THE MISSIONS GRID */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Missions</h2>
          <span className="text-sm text-slate-400">2 / 6 Completed</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {missions.map((mission) => (
            <MissionCard key={mission.id} mission={mission} />
          ))}
        </div>
      </section>
    </div>
  );
};

// Small helper component for the 3 boxes in the middle
const StatCard = ({ icon: Icon, color, label, value }) => (
  <div className="glass-panel rounded-xl p-4 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-slate-400 text-sm">{label}</p>
      <p className={`text-xl font-bold ${color}`}>{value}</p>
    </div>
  </div>
);

export default Home;