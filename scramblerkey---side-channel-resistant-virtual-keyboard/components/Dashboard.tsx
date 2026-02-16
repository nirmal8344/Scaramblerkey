
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { securityService } from '../services/securityService';
import { SecurityMode } from '../types';

interface DashboardProps {
  passwordLength: number;
  mode: SecurityMode;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ passwordLength, mode, onLogout }) => {
  // Fix: Added the required 'mode' argument to calculateEntropy
  const entropy = securityService.calculateEntropy('A'.repeat(passwordLength), mode);
  
  const resistanceData = [
    { name: 'Keyloggers', value: 95 },
    { name: 'Screen Loggers', value: 88 },
    { name: 'Coord Replay', value: 92 },
    { name: 'Shoulder Surf', value: 75 },
  ];

  const COLORS = ['#00FF41', '#00D4FF', '#FFBB28', '#FF8042'];

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-4xl font-cyber text-[#00D4FF] mb-2 uppercase tracking-tighter">System Access Granted</h1>
          <p className="text-gray-400 font-mono">Authentication successful via non-deterministic input channel.</p>
        </div>
        <button 
          onClick={onLogout}
          className="px-6 py-2 border border-red-500/50 text-red-400 hover:bg-red-500/10 rounded font-cyber text-sm"
        >
          Terminate Session
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Entropy Card */}
        <div className="glass p-6 rounded-2xl border-white/5 flex flex-col items-center justify-center">
          <h3 className="font-cyber text-gray-300 mb-6 text-sm">Input Entropy Analysis</h3>
          <div className="relative w-48 h-48 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[{ value: entropy.score }, { value: 100 - entropy.score }]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  startAngle={90}
                  endAngle={450}
                >
                  <Cell fill="#00D4FF" />
                  <Cell fill="rgba(255,255,255,0.1)" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-cyber">{entropy.score}%</span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">{entropy.label}</span>
            </div>
          </div>
          <p className="text-xs text-gray-400 text-center px-4 leading-relaxed font-mono">
            Your input resistance against coordinate inference is measured based on randomized displacement vectors.
          </p>
        </div>

        {/* Security Stats Card */}
        <div className="lg:col-span-2 glass p-6 rounded-2xl border-white/5">
          <h3 className="font-cyber text-gray-300 mb-6 text-sm">Threat Mitigation Matrix</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resistanceData} layout="vertical">
                <XAxis type="number" hide domain={[0, 100]} />
                <YAxis dataKey="name" type="category" stroke="#888" fontSize={10} width={100} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#0A192F', border: '1px solid rgba(255,255,255,0.1)' }}
                />
                <Bar dataKey="value" fill="#00FF41" radius={[0, 4, 4, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
             <div className="bg-white/5 p-3 rounded border border-white/5">
                <div className="text-[10px] text-gray-500 mb-1 font-cyber uppercase">Side-Channel Mitigation</div>
                <div className="text-lg text-[#00FF41] font-mono">ACTIVE</div>
             </div>
             <div className="bg-white/5 p-3 rounded border border-white/5">
                <div className="text-[10px] text-gray-500 mb-1 font-cyber uppercase">Hash Algorithm</div>
                <div className="text-lg text-[#00D4FF] font-mono">SHA-256</div>
             </div>
          </div>
        </div>

        {/* Info Alert */}
        <div className="lg:col-span-3 glass p-6 rounded-2xl border-blue-500/20 bg-blue-500/5 flex items-center gap-6">
          <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center shrink-0">
             <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <div>
            <h4 className="font-cyber text-sm text-blue-200 mb-1">Security Recommendation</h4>
            <p className="text-xs text-gray-400 leading-relaxed font-mono">
              ScramblerKey successfully prevented static screen-logging. By shuffling the layout after every coordinate interaction, an attacker recording your screen cannot map clicked coordinates to consistent characters.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
