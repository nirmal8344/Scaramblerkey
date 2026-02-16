
import React, { useEffect, useRef } from 'react';
import { SecurityLog } from '../types';

interface SecurityLogsProps {
  logs: SecurityLog[];
}

const SecurityLogs: React.FC<SecurityLogsProps> = ({ logs }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'danger': return 'text-red-600';
      default: return 'text-slate-500';
    }
  };

  return (
    <div className="flex flex-col h-full soft-card overflow-hidden">
      <div className="bg-white px-5 py-3 border-b border-black/5 flex justify-between items-center">
        <span className="font-bold text-[11px] tracking-tight text-slate-800 uppercase">Audit Trail</span>
        <div className="text-[9px] font-bold text-gray-300">SESSION_ID: 88A21</div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 p-5 font-mono text-[10px] overflow-y-auto space-y-2 bg-white"
      >
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3 items-start">
            <span className="text-gray-300 shrink-0 font-medium">[{log.timestamp}]</span>
            <span className={`${getColor(log.type)} font-medium leading-tight`}>{log.message}</span>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-gray-300 italic">Initializing monitors...</div>
        )}
      </div>
      
      <div className="bg-slate-50 border-t border-black/5 px-5 py-2 flex items-center justify-between">
         <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
            <span className="text-[9px] text-slate-400 uppercase font-bold">Verifying Coordinates</span>
         </div>
      </div>
    </div>
  );
};

export default SecurityLogs;
