
import React, { useState, useEffect } from 'react';
import { PUNCHES, COMBOS, LESSONS, LEVELS } from './constants';
import { TrainingLevel, Lesson } from './types';
import AICoachChat from './components/AICoachChat';
import WorkoutGenerator from './components/WorkoutGenerator';

const App: React.FC = () => {
  const [activeLevel, setActiveLevel] = useState<TrainingLevel>('Básico');
  const [activeTab, setActiveTab] = useState<'home' | 'lessons' | 'training' | 'coach'>('home');
  const [showIntro, setShowIntro] = useState(true);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (showIntro) {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[100] transition-opacity duration-1000">
        <div className="w-24 h-24 bg-red-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-red-600/30 mb-8 animate-pulse">
          <span className="text-4xl font-bold italic tracking-tighter">B</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">BOXING MASTERCLASS</h1>
        <p className="text-slate-500 font-medium tracking-widest text-xs uppercase">V.26 NEXT GEN AI</p>
      </div>
    );
  }

  // Book Reader View
  if (selectedLesson) {
    return (
      <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 animate-in fade-in zoom-in-95 duration-500">
        <div className="max-w-3xl mx-auto space-y-12">
          <button 
            onClick={() => setSelectedLesson(null)}
            className="group flex items-center gap-2 text-slate-500 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-bold text-sm uppercase tracking-widest">Voltar ao Curso</span>
          </button>

          <header className="space-y-4 border-b border-white/10 pb-12">
            <div className="flex items-center gap-3">
               <span className="bg-red-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase">{selectedLesson.type}</span>
               <span className="text-slate-500 text-xs font-bold uppercase">{selectedLesson.duration} de leitura</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-tight">{selectedLesson.title}</h1>
            <p className="text-slate-400 text-lg leading-relaxed">{selectedLesson.description}</p>
          </header>

          <div className="space-y-16">
            {selectedLesson.sections.map((section, idx) => (
              <section key={idx} className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="text-red-500 font-mono text-sm font-bold">Capítulo 0{idx + 1}</span>
                  <div className="h-px flex-1 bg-white/5"></div>
                </div>
                <h2 className="text-2xl font-bold tracking-tight">{section.title}</h2>
                <div className="text-slate-300 leading-relaxed space-y-4 text-lg">
                  {section.content.split('\n').map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <footer className="pt-20 border-t border-white/5 text-center pb-20">
             <button 
              onClick={() => setSelectedLesson(null)}
              className="bg-white text-black px-12 py-4 rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/10"
             >
               Finalizar Lição
             </button>
          </footer>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      {/* Dynamic Island Header */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[90] w-[95%] max-w-2xl glass-dark rounded-[3rem] p-2 flex items-center justify-between shadow-2xl border border-white/10">
        <div className="flex items-center gap-3 ml-4">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
            <span className="font-bold italic text-sm">B</span>
          </div>
          <span className="font-bold text-sm tracking-tight hidden sm:block">BOXING AI</span>
        </div>
        
        <div className="flex gap-1 p-1 bg-white/5 rounded-full">
          {LEVELS.map(l => (
            <button 
              key={l.name}
              onClick={() => setActiveLevel(l.name as TrainingLevel)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all ${
                activeLevel === l.name ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-400 hover:text-white'
              }`}
            >
              {l.name}
            </button>
          ))}
        </div>
      </nav>

      <main className="pt-28 px-6 max-w-6xl mx-auto space-y-12">
        {/* Home Tab */}
        {activeTab === 'home' && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <header className="space-y-4">
              <h2 className="text-5xl md:text-8xl font-extrabold tracking-tighter gradient-text leading-none">
                DOMINE O <br /> RINGUE.
              </h2>
              <p className="text-slate-400 text-lg max-w-md font-medium">
                O futuro do boxe profissional, agora no seu bolso. Guia técnico real potencializado por inteligência artificial.
              </p>
            </header>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Calorias/Hora', val: '950' },
                { label: 'Foco Técnico', val: 'Alta' },
                { label: 'Nível Atual', val: activeLevel },
                { label: 'Estatuto', val: 'Ativo' }
              ].map((stat, i) => (
                <div key={i} className="glass ios-card p-6 ios-shadow border border-white/5">
                  <span className="block text-slate-500 text-[10px] font-bold uppercase mb-2 tracking-widest">{stat.label}</span>
                  <span className="text-3xl font-bold italic tracking-tighter uppercase">{stat.val}</span>
                </div>
              ))}
            </div>

            {/* Featured Section: Punches */}
            <section className="space-y-8">
              <div className="flex justify-between items-end">
                <h3 className="text-2xl font-bold tracking-tight">Fundamentos do Nível</h3>
                <span className="text-xs text-red-500 font-bold uppercase tracking-widest cursor-pointer hover:underline">Ver Todos</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {PUNCHES.filter(p => p.level === activeLevel || activeLevel === 'Profissional').map(punch => (
                  <div key={punch.id} className="glass ios-card p-6 ios-shadow group border border-white/5 hover:border-white/20 transition-all">
                    <div className="flex justify-between items-start mb-6">
                       <h4 className="text-xl font-bold italic group-hover:text-red-500 transition-colors">{punch.name}</h4>
                       <span className="text-[9px] bg-white/10 px-2.5 py-1 rounded-full text-slate-300 font-bold uppercase">{punch.level}</span>
                    </div>
                    <div className="h-28 flex items-center justify-center mb-6 bg-black/40 rounded-2xl border border-white/5">
                       <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-red-500 stroke-[4] fill-none drop-shadow-[0_0_10px_rgba(239,68,68,0.3)]">
                          <path d={punch.svgPath} strokeLinecap="round" strokeLinejoin="round" />
                       </svg>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed mb-4">{punch.description}</p>
                    <div className="space-y-1">
                      {punch.tips.slice(0, 2).map((t, i) => (
                        <div key={i} className="text-[10px] text-slate-500 italic flex gap-2">
                           <span className="text-red-500">›</span> {t}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Lessons Tab (Book Selection) */}
        {activeTab === 'lessons' && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div>
              <h2 className="text-5xl font-extrabold tracking-tighter mb-4">CURRICULUM</h2>
              <p className="text-slate-500 font-medium">Selecione uma aula para abrir o guia detalhado.</p>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {LESSONS.map((lesson, idx) => (
                <div 
                  key={lesson.id} 
                  onClick={() => setSelectedLesson(lesson)}
                  className="glass ios-card p-8 flex flex-col md:flex-row gap-8 items-center ios-shadow cursor-pointer hover:bg-white/10 border border-white/5 transition-all group"
                >
                  <div className="w-16 h-16 rounded-3xl bg-red-600 flex items-center justify-center text-white text-2xl font-black italic shadow-xl shadow-red-600/30">
                    {idx + 1}
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-3 mb-1">
                      <span className="text-[10px] font-black uppercase px-2.5 py-1 bg-white/5 rounded-full text-slate-400">{lesson.type}</span>
                      <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">{lesson.duration}</span>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight group-hover:text-red-500 transition-colors">{lesson.title}</h3>
                    <p className="text-slate-500 text-sm max-w-xl font-medium">{lesson.description}</p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                     <span className="bg-white text-black px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest">Ler Aula</span>
                  </div>
                </div>
              ))}
            </div>

            <section className="pt-12 border-t border-white/5">
              <h3 className="text-2xl font-bold mb-8 italic">Combinações Reais</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {COMBOS.map(combo => (
                  <div key={combo.id} className="glass ios-card p-8 ios-shadow border border-white/5">
                    <div className="flex justify-between items-start mb-6">
                      <h4 className="font-bold text-xl text-red-500 italic uppercase">{combo.name}</h4>
                      <span className="text-[9px] font-bold text-slate-500 uppercase">{combo.level}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {combo.sequence.map((s, i) => (
                        <React.Fragment key={i}>
                          <span className="bg-white/5 border border-white/10 px-4 py-2 rounded-2xl text-xs font-bold text-white shadow-sm">{s}</span>
                          {i < combo.sequence.length - 1 && <span className="flex items-center text-red-600 font-bold">→</span>}
                        </React.Fragment>
                      ))}
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed font-medium">{combo.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Training & Coach Tab Components already updated with modern styles */}
        {activeTab === 'training' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <WorkoutGenerator initialLevel={activeLevel} />
          </div>
        )}

        {activeTab === 'coach' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-2xl mx-auto">
            <AICoachChat />
          </div>
        )}
      </main>

      {/* Tab Bar (iOS Style) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md glass-dark rounded-[2.5rem] p-3 flex justify-around shadow-2xl z-[90] lg:hidden border border-white/10">
        {[
          { id: 'home', label: 'Feed', icon: 'M 3,12 L 12,3 L 21,12 M 5,12 V 20 H 19 V 12' },
          { id: 'lessons', label: 'Cursos', icon: 'M 4,6 H 20 M 4,12 H 20 M 4,18 H 20' },
          { id: 'training', label: 'Treino', icon: 'M 13 2 L 3 14 L 12 14 L 11 22 L 21 10 L 12 10 L 13 2 Z' },
          { id: 'coach', label: 'Mike', icon: 'M 12,12 C 14.5,12 16.5,10 16.5,7.5 C 16.5,5 14.5,3 12,3 C 9.5,3 7.5,5 7.5,7.5 C 7.5,10 9.5,12 12,12 Z M 5,21 C 5,17 8,14 12,14 C 16,14 19,17 19,21' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex flex-col items-center gap-1.5 transition-all flex-1 py-1 ${
              activeTab === tab.id ? 'text-red-500 scale-105' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <svg viewBox="0 0 24 24" className={`w-6 h-6 stroke-current ${activeTab === tab.id ? 'fill-red-500/10' : 'fill-none'} stroke-2`}>
              <path d={tab.icon} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[9px] font-black uppercase tracking-tighter">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Desktop Sidebar (Floating) */}
      <div className="hidden lg:flex fixed left-10 top-1/2 -translate-y-1/2 flex-col gap-6 glass-dark p-3 rounded-full z-[90] ios-shadow border border-white/10">
        {[
          { id: 'home', label: 'Home' },
          { id: 'lessons', label: 'Aulas' },
          { id: 'training', label: 'AI' },
          { id: 'coach', label: 'Chat' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`w-14 h-14 rounded-full flex flex-col items-center justify-center transition-all ${
              activeTab === tab.id ? 'bg-red-600 text-white shadow-xl shadow-red-600/40' : 'hover:bg-white/10 text-slate-500'
            }`}
          >
            <span className="text-[9px] font-black uppercase tracking-tighter">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
