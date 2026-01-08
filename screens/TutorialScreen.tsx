
import React, { useState } from 'react';

interface Props {
  onClose: () => void;
  onStart: () => void;
}

const TutorialScreen: React.FC<Props> = ({ onClose, onStart }) => {
  const steps = [
    {
      title: "Passo 1: Prepare o Ambiente",
      desc: "Reduza a iluminação do ambiente para ajudar a pupila a dilatar naturalmente. Ambientes muito claros dificultam o reflexo.",
      icon: "💡",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cm9vbXxlbnwwfHwwfHx8MA%3D%3D"
    },
    {
      title: "Passo 2: Ative o Flash",
      desc: "O flash da câmera é obrigatório para capturar o reflexo da retina. Ele será acionado automaticamente durante a captura.",
      icon: "⚡",
      image: "https://plus.unsplash.com/premium_photo-1664457233849-b79bf17537f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zmxhc2h8ZW58MHx8MHx8fDA%3D"
    },
    {
      title: "Passo 3: Foco no Olho",
      desc: "Mantenha o celular a cerca de 1 metro de distância. Alinhe os olhos do paciente no guia circular da tela.",
      icon: "👁️",
      image: "https://images.unsplash.com/photo-1617339860632-f53c5b5dce4d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZXllfGVufDB8fDB8fHww"
    }
  ];

  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="flex flex-col h-screen bg-slate-900 animate-slideUp">
      {/* Header */}
      <div className="p-6 flex items-center gap-4">
        <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-xl font-semibold text-white">Instruções do Teste</h1>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 overflow-y-auto pb-6">
        {/* Dynamic Image Container */}
        <div className="rounded-3xl overflow-hidden mb-8 aspect-video shadow-2xl border border-slate-800 bg-black relative">
           <img 
             key={activeStep} 
             src={steps[activeStep].image} 
             className="w-full h-full object-cover animate-fadeIn transition-opacity duration-500" 
             alt={`Tutorial Passo ${activeStep + 1}`} 
           />
           <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-widest border border-white/10">
              Passo {activeStep + 1} de {steps.length}
           </div>
        </div>

        {/* Text and Controls */}
        <div className="flex flex-col gap-6">
          <div className="text-center min-h-[120px]">
             <span className="text-4xl mb-4 block">{steps[activeStep].icon}</span>
             <h2 className="text-2xl font-bold mb-3 text-blue-400">{steps[activeStep].title}</h2>
             <p className="text-slate-400 text-sm leading-relaxed px-2">{steps[activeStep].desc}</p>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-3 mb-2">
            {steps.map((_, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveStep(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${idx === activeStep ? 'w-10 bg-blue-500 shadow-lg shadow-blue-500/20' : 'w-2.5 bg-slate-700 hover:bg-slate-600'}`} 
                aria-label={`Ir para passo ${idx + 1}`}
              />
            ))}
          </div>

          {/* Quick Tips */}
          <div className="space-y-3 mt-4">
             <div className="flex items-center gap-4 p-4 bg-slate-800/40 rounded-2xl border border-slate-700/30">
                <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                </div>
                <p className="text-xs text-slate-300 flex-1">Certifique-se de que a lente da câmera esteja limpa antes de começar.</p>
             </div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-6 pb-10 space-y-4 bg-slate-900 border-t border-slate-800/50">
        {activeStep < steps.length - 1 ? (
          <button 
            onClick={() => setActiveStep(prev => prev + 1)}
            className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
          >
            Próximo Passo
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ) : (
          <button 
            onClick={onStart}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-blue-600/20 transform active:scale-[0.98]"
          >
            Iniciar Exame Agora
          </button>
        )}
        
        {activeStep > 0 && (
          <button 
            onClick={() => setActiveStep(prev => prev - 1)}
            className="w-full text-slate-500 text-sm font-medium py-2 hover:text-slate-300 transition-colors"
          >
            Voltar ao passo anterior
          </button>
        )}
      </div>
    </div>
  );
};

export default TutorialScreen;
