import React, { useState } from 'react';
import { Settings as SettingsIcon, Moon, Volume2, Globe, Bell, LogOut, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const Settings = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto pb-24">
      {/* Header */}
      <header className="mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
          <SettingsIcon className="w-5 h-5 text-violet-400" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Settings</h1>
          <p className="text-slate-400">Configure your experience</p>
        </div>
      </header>

      <div className="space-y-6">
        
        {/* Section 1: General */}
        <Section title="General">
          <SettingRow 
            icon={Globe} 
            color="text-cyan-400"
            label="Learning Language" 
            desc="Current target language"
            control={<span className="text-white font-medium bg-white/5 px-3 py-1 rounded-lg border border-white/10">Vietnamese</span>}
          />
          <SettingRow 
            icon={Moon} 
            color="text-violet-400"
            label="Dark Mode" 
            desc="Always on for the Gaming Rig aesthetic"
            control={<Toggle active={true} disabled={true} />}
          />
        </Section>

        {/* Section 2: Audio & Visual */}
        <Section title="Audio & Visual">
          <SettingRow 
            icon={Volume2} 
            color="text-green-400"
            label="Sound Effects" 
            desc="Mechanical clicks and success sounds"
            control={<Toggle active={true} />}
          />
          <SettingRow 
            icon={Bell} 
            color="text-orange-400"
            label="Notifications" 
            desc="Daily streak reminders"
            control={<Toggle active={false} />}
          />
        </Section>

        {/* Section 3: Account */}
        <Section title="Account">
          <SettingRow 
            icon={Shield} 
            color="text-slate-400"
            label="Privacy Mode" 
            desc="Hide profile from public leaderboards"
            control={<Toggle active={false} />}
          />
           <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <LogOut className="w-5 h-5 text-red-400" />
                <div>
                  <h3 className="text-white font-medium">Sign Out</h3>
                  <p className="text-slate-400 text-sm">Log out of your account</p>
                </div>
              </div>
              <button className="px-4 py-2 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/10 transition-colors mechanical-btn">
                Log Out
              </button>
           </div>
        </Section>

      </div>
    </div>
  );
};

// --- Helper Components ---

const Section = ({ title, children }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-panel rounded-xl overflow-hidden"
  >
    <div className="px-6 py-4 border-b border-white/5 bg-white/5">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
    </div>
    <div className="divide-y divide-white/5">
      {children}
    </div>
  </motion.div>
);

const SettingRow = ({ icon: Icon, color, label, desc, control }) => (
  <div className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-lg bg-white/5 ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <h3 className="text-white font-medium">{label}</h3>
        <p className="text-slate-400 text-sm">{desc}</p>
      </div>
    </div>
    <div>{control}</div>
  </div>
);

const Toggle = ({ active, disabled }) => (
  <div className={`w-12 h-6 rounded-full p-1 transition-colors ${active ? 'bg-violet-600' : 'bg-slate-700'} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${active ? 'translate-x-6' : 'translate-x-0'}`}></div>
  </div>
);

export default Settings;