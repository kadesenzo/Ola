
import React, { useState } from 'react';
import { getWorkoutPlan } from '../services/geminiService';
import { WorkoutPlan, TrainingLevel } from '../types';

interface Props {
  initialLevel: TrainingLevel;
}

const WorkoutGenerator: React.FC<Props> = ({ initialLevel }) => {
  const [goal, setGoal] = useState('Perda de Peso');
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const data = await getWorkoutPlan(initialLevel, goal);
      setPlan(data);
    } catch (e) {
      alert("Erro ao carregar treino.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass rounded-[3rem] p-8 ios-shadow border border-white/10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="mb-10 text-center">
        <span className="text-red-500 font-bold uppercase text-[10px] tracking-[0.3em] mb-4 block">Personal Training AI</span>
        <h2 className="text-4xl font-bold tracking-tight">TREINO DE IMPACTO</h2>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 mb-12">
        <div className="flex-1 relative">
           <select 
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 text-white appearance-none outline-none focus:ring-2 focus:ring-red-500 font-medium"
          >
            <option className="bg-black">Perda de Peso</option>
            <option className="bg-black">Força Explosiva</option>
            <option className="bg-black">Resistência Elite</option>
            <option className="bg-black">Velocidade de Mão</option>
          </select>
          <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
             <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>
        
        <button 
          onClick={generate}
          disabled={loading}
          className="bg-red-600 hover:bg-red-500 active:scale-95 disabled:opacity-50 text-white font-bold px-10 py-4 rounded-3xl transition-all shadow-xl shadow-red-600/20 uppercase text-xs tracking-widest"
        >
          {loading ? 'Calculando Rounds...' : 'Iniciar Protocolo'}
        </button>
      </div>

      {plan && (
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/5 p-8 rounded-[2.5rem] border border-white/5">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1 italic">{plan.title}</h3>
              <p className="text-slate-500 text-xs font-bold uppercase">Objetivo: {goal} | Nível: {initialLevel}</p>
            </div>
            <div className="flex gap-8">
               <div className="text-center">
                 <span className="block text-3xl font-bold text-red-500">{plan.totalCalories}</span>
                 <span className="text-[10px] text-slate-500 font-bold uppercase">KCAL</span>
               </div>
               <div className="text-center">
                 <span className="block text-3xl font-bold text-white">{plan.exercises.length}</span>
                 <span className="text-[10px] text-slate-500 font-bold uppercase">Exercícios</span>
               </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {plan.exercises.map((ex, i) => (
              <div key={i} className="group glass-dark p-6 rounded-[2rem] border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 transition-all hover:bg-white/10">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="text-red-500 font-mono text-xs font-bold">0{i+1}</span>
                    <h4 className="font-bold text-lg text-slate-100">{ex.name}</h4>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed max-w-lg">{ex.description}</p>
                </div>
                <div className="sm:text-right">
                  <span className="inline-block bg-white/10 px-4 py-1.5 rounded-full text-xs font-bold text-red-400 tracking-wider">
                    {ex.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutGenerator;
