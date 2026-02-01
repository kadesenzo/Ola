
import React, { useState, useRef, useEffect } from 'react';
import { chatWithCoach } from '../services/geminiService';
import { ChatMessage } from '../types';

const AICoachChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'E aí, campeão! Pronto para o round hoje? Pergunte qualquer coisa sobre boxe, técnica ou estratégia de luta!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = { role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Create simplified history for the service
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      
      const response = await chatWithCoach(history, text);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'O corner está barulhento, não consegui te ouvir. Tente de novo, guerreiro!' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[650px] glass rounded-[3rem] overflow-hidden ios-shadow border border-white/10 animate-in fade-in slide-in-from-bottom-8 duration-700 bg-black/40">
      <div className="bg-red-600/90 backdrop-blur-xl p-6 flex items-center justify-between border-b border-white/10">
        <div>
          <h3 className="font-black text-xl tracking-tighter italic uppercase text-white">Coach Mike AI</h3>
          <p className="text-[10px] uppercase font-black text-red-200 tracking-[0.2em]">Corner Man Virtual</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-white/50 uppercase">Online</span>
          <div className="w-2.5 h-2.5 rounded-full bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.6)] animate-pulse"></div>
        </div>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-5 rounded-[2.2rem] text-[15px] leading-relaxed font-medium shadow-sm ${
              m.role === 'user' 
                ? 'bg-red-600 text-white rounded-br-none' 
                : 'bg-white/10 text-slate-100 rounded-bl-none border border-white/5'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white/5 p-5 rounded-[2.2rem] rounded-bl-none animate-pulse text-xs text-slate-400 italic flex items-center gap-3">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce"></div>
              </div>
              Mike está analisando...
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-black/60 backdrop-blur-md flex gap-3 border-t border-white/5">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Peça dicas de footwork ou combos..."
          className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 text-sm focus:ring-2 focus:ring-red-600 outline-none transition-all placeholder:text-slate-600 text-white font-medium"
        />
        <button 
          onClick={handleSend}
          disabled={loading}
          className="bg-white hover:bg-slate-200 active:scale-90 disabled:opacity-50 text-black w-14 h-14 flex items-center justify-center rounded-full transition-all shadow-xl shadow-black/40"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default AICoachChat;
