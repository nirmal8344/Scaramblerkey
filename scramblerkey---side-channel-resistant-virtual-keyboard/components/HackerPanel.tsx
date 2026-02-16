
import React from 'react';
import { HackerEntry, SecurityMode } from '../types';

interface HackerPanelProps {
  entries: HackerEntry[];
  mode: SecurityMode;
  reconstructed: string;
  isReconstructing: boolean;
  onSimulate: () => void;
  isPasswordEmpty: boolean;
}

const HackerPanel: React.FC<HackerPanelProps> = ({ entries, mode, reconstructed, isReconstructing, onSimulate, isPasswordEmpty }) => {
  const isProtected = mode === SecurityMode.PROTECTED;

  return (
    <div className="flex flex-col h-full hacker-view shadow-2xl overflow-hidden scanline border border-white/5">
      <div className="bg-white/5 px-6 py-4 border-b border-white/5 flex justify-between items-center">
        <div className="flex items-center gap-3">
           <div className="w-2.5 h-2.5 rounded-full bg-[#C4A484] animate-pulse shadow-[0_0_10px_#C4A484]"></div>
           <span className="font-black text-[11px] tracking-[0.2em] text-[#C4A484] uppercase">Side-Channel Intercept</span>
        </div>
        <div className="flex items-center gap-2">
           <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">Capture Active</span>
        </div>
      </div>
      
      <div className="flex-1 p-6 font-mono text-[10px] overflow-y-auto space-y-2 bg-[#1A1816] text-[#C4A484]/70">
        {entries.map((entry) => (
          <div key={entry.id} className="border-l-2 border-white/10 pl-4 py-1 hover:bg-white/5 transition-colors">
            <div className="flex justify-between">
              <span className="opacity-30 text-[8px]">[{entry.timestamp}]</span>
              <span className="text-[8px] text-white/20 uppercase">Signal Recv</span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-white font-bold">POS: ({entry.x.toFixed(0)}, {entry.y.toFixed(0)})</span>
              {mode === SecurityMode.VULNERABLE ? (
                <span className="text-[#C4A484] font-bold bg-[#C4A484]/10 px-1 rounded">→ KEY: {entry.actualKey}</span>
              ) : (
                <span className="text-white/10 italic">→ TOKEN_MASKED</span>
              )}
            </div>
          </div>
        ))}
        {entries.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-20">
             <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" /></svg>
             <div className="text-[10px] font-bold uppercase tracking-widest">Awaiting Broadcast Pulse</div>
          </div>
        )}
      </div>

      <div className="bg-black/60 border-t border-white/5 p-8 space-y-6">
        <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-[10px] text-white/30 uppercase font-black tracking-widest">Geometric Analysis</span>
              <span className="text-[9px] text-[#C4A484]/50 font-mono">Attempting Pattern Correlation</span>
            </div>
            <div className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border transition-all ${!isProtected ? 'bg-red-500/20 text-red-400 border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'bg-white/5 text-white/30 border-white/10'}`}>
                {!isProtected ? 'Exploitable' : 'Encrypted'}
            </div>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5 min-h-[80px] flex items-center justify-center relative shadow-inner overflow-hidden">
            {isReconstructing ? (
               <div className="flex flex-col gap-3 items-center">
                 <div className="flex gap-1.5">
                   <div className="w-1.5 h-1.5 bg-[#C4A484] animate-bounce"></div>
                   <div className="w-1.5 h-1.5 bg-[#C4A484] animate-bounce delay-100"></div>
                   <div className="w-1.5 h-1.5 bg-[#C4A484] animate-bounce delay-200"></div>
                 </div>
                 <span className="animate-pulse text-[#C4A484] text-[10px] font-black tracking-[0.3em] uppercase">Cracking Matrix...</span>
               </div>
            ) : (
               <div className="text-center">
                 <span className={`text-4xl font-mono tracking-[0.4em] font-black ${isProtected ? 'text-white/10 blur-[2px] cursor-not-allowed select-none' : 'text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]'}`}>
                    {reconstructed || '••••••••'}
                 </span>
                 {isProtected && reconstructed && (
                   <div className="text-[9px] text-white/20 mt-2 font-mono uppercase tracking-widest">High Entropy Displacement Detected</div>
                 )}
               </div>
            )}
          </div>
          
          <button 
            onClick={onSimulate} 
            disabled={isPasswordEmpty || isReconstructing}
            className="w-full py-3 bg-white/5 border border-white/10 text-[#C4A484] font-black text-[10px] rounded-xl uppercase tracking-[0.2em] hover:bg-[#C4A484] hover:text-black transition-all disabled:opacity-20"
          >
            Run Pattern Reconstruction
          </button>
        </div>
      </div>
    </div>
  );
};

export default HackerPanel;
