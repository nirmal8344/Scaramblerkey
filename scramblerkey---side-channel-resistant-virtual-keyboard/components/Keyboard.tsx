
import React, { useEffect, useRef } from 'react';
import { securityService } from '../services/securityService';
import { Coordinate, SecurityMode } from '../types';

interface KeyboardProps {
  onCoordinateClick: (coord: Coordinate, char: string) => void;
  shouldShuffle: number;
  mode: SecurityMode;
}

const Keyboard: React.FC<KeyboardProps> = ({ onCoordinateClick, shouldShuffle, mode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rows = securityService.getFullLayout();

  useEffect(() => {
    if (mode === SecurityMode.PROTECTED) {
      securityService.performShuffle();
    }
  }, [shouldShuffle, mode]);

  const handleKeyInteraction = (e: React.MouseEvent | React.TouchEvent, char: string) => {
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    // Interactive feedback ripple
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    const size = 60;
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${clientX - size/2}px`;
    ripple.style.top = `${clientY - size/2}px`;
    const color = mode === SecurityMode.PROTECTED ? '#C4A484' : '#EF4444';
    ripple.style.border = `2px solid ${color}`;
    ripple.style.backgroundColor = `${color}22`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);

    onCoordinateClick({ x: clientX, y: clientY }, char);
  };

  const getKeyStyles = (type: string) => {
    switch (type) {
      case 'function': return 'bg-slate-100 text-slate-400 border-slate-200 text-[9px] hover:bg-slate-200';
      case 'number': return 'bg-amber-50 text-amber-900 border-amber-100 hover:bg-amber-100';
      case 'alpha': return 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50 shadow-sm';
      case 'special': return 'bg-slate-800 text-white border-slate-900 hover:bg-slate-900';
      case 'modifier': return 'bg-slate-200 text-slate-500 border-slate-300 font-bold hover:bg-slate-300';
      case 'symbol': return 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100';
      default: return 'bg-white text-slate-800';
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`w-full mx-auto p-4 bg-slate-100 rounded-[28px] transition-all duration-700 overflow-x-auto ${
        mode === SecurityMode.PROTECTED ? 'border-2 border-[#C4A484]/40 shadow-2xl' : 'border-2 border-red-200'
      }`}
    >
      <div className="flex flex-col gap-2 min-w-[850px] lg:min-w-0">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-[repeat(30,1fr)] gap-2 h-11 md:h-14">
            {row.map((key) => {
              const displayChar = securityService.getChar(key.id, mode);
              
              return (
                <button
                  key={key.id}
                  onMouseDown={(e) => handleKeyInteraction(e, displayChar)}
                  onTouchStart={(e) => handleKeyInteraction(e, displayChar)}
                  style={{ gridColumn: `span ${key.span}` }}
                  className={`key-btn flex items-center justify-center text-[10px] md:text-[14px] font-black border transition-all duration-300 transform active:scale-95 active:translate-y-1 ${getKeyStyles(key.type)} uppercase tracking-tighter`}
                >
                  {displayChar}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      
      <div className="mt-5 flex justify-between items-center px-6 py-3 bg-white/60 rounded-2xl border border-black/5 shadow-inner">
         <div className="flex gap-4 items-center">
            <div className={`w-3 h-3 rounded-full ${mode === SecurityMode.PROTECTED ? 'bg-[#C4A484] shadow-[0_0_12px_#C4A484]' : 'bg-red-500 animate-pulse'}`}></div>
            <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Board Signal: Broadcaster Ready</span>
         </div>
         <div className="flex gap-6 items-center">
            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Layout: Full Extended QWERTY</span>
            <span className="text-[10px] text-slate-500 font-mono font-bold bg-slate-200 px-3 py-1 rounded-full">{mode === SecurityMode.PROTECTED ? 'DYNAMIC_REMAP_ACTIVE' : 'LEGACY_STATIC'}</span>
         </div>
      </div>
    </div>
  );
};

export default Keyboard;
