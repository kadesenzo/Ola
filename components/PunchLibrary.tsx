
import React from 'react';
import { PUNCHES } from '../constants';
import { Punch, TrainingLevel } from '../types';

interface Props {
  levelFilter: TrainingLevel;
}

const PunchLibrary: React.FC<Props> = ({ levelFilter }) => {
  const filteredPunches = PUNCHES.filter(p => p.level === levelFilter);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      {filteredPunches.map((punch) => (
        <div key={punch.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl punch-card">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-red-500 uppercase italic tracking-tighter">{punch.name}</h3>
            <span className="text-xs bg-red-600/20 text-red-400 px-2 py-1 rounded-full uppercase font-bold">{punch.level}</span>
          </div>
          
          <div className="bg-slate-900 rounded-lg p-4 mb-4 h-40 flex items-center justify-center border border-slate-700">
             {/* Punch Diagram Visualizer */}
             <svg width="100" height="100" viewBox="0 0 100 100" className="stroke-red-500 stroke-[3] fill-none">
                <circle cx="50" cy="50" r="45" stroke="#1e293b" />
                <path d={punch.svgPath} strokeLinecap="round" strokeLinejoin="round" />
                <text x="5" y="95" className="fill-slate-500 text-[8px] italic">FIG_DIAGRAMA_TRAJETORIA</text>
             </svg>
          </div>

          <p className="text-slate-300 text-sm mb-4 leading-relaxed">{punch.description}</p>
          
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase">Dicas do Coach:</h4>
            <ul className="text-xs space-y-1 text-slate-400 italic">
              {punch.tips.map((tip, idx) => (
                <li key={idx}>• {tip}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PunchLibrary;
