
import React from 'react';

interface Props {
  onStart: () => void;
  onViewHistory: () => void;
}

const HomeScreen: React.FC<Props> = ({ onStart, onViewHistory }) => {
  return (
    <div className="flex flex-col min-h-screen h-screen p-5 justify-between animate-fadeIn bg-slate-900">
      {/* Top Section: Logo and App Identity */}
      <div className="flex flex-col items-center pt-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="bg-blue-600/20 p-2 rounded-xl">
            <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white uppercase tracking-widest">Prism Vision</h1>
        </div>

        {/* Hero Image: Adjusted to be less tall on mobile */}
        <div className="w-full max-h-[32vh] aspect-[4/3] rounded-3xl overflow-hidden mb-4 shadow-2xl border border-slate-800">
          <img 
            src="https://images.unsplash.com/photo-1483519173755-be893fab1f46?w=800&auto=format&fit=crop&q=80" 
            alt="Ilustração de Olho" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Content: More compact spacing */}
        <div className="text-center px-2">
          <h2 className="text-2xl font-extrabold mb-2 leading-tight text-slate-100">
            Diagnóstico Rápido do Reflexo Vermelho
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed px-4">
            Triagem ocular avançada com IA para detecção precoce de alterações pupilares em crianças.
          </p>
        </div>
      </div>

      {/* Bottom Section: Buttons and Legal Disclaimer */}
      <div className="flex flex-col gap-3 pb-6">
        <button 
          onClick={onStart}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all transform active:scale-[0.98] shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
        >
          <span>Iniciar Novo Teste</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
          </svg>
        </button>
        
        <button 
          onClick={onViewHistory}
          className="w-full bg-slate-800/50 hover:bg-slate-800 text-slate-300 font-semibold py-3.5 rounded-2xl border border-slate-700/50 transition-all"
        >
          Histórico de Exames
        </button>

        <div className="mt-2">
          <p className="text-[10px] text-slate-500 text-center px-6 uppercase tracking-wider leading-tight opacity-70">
            Ferramenta de triagem assistencial. <br/>Não substitui a consulta com um oftalmologista.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
