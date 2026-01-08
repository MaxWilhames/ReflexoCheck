
import React, { useState } from 'react';
import { DiagnosisResult, DiagnosisStatus } from '../types';

interface Props {
  result: DiagnosisResult;
  onClose: () => void;
  onRestart: () => void;
}

const ResultScreen: React.FC<Props> = ({ result, onClose, onRestart }) => {
  const isNormal = result.status === DiagnosisStatus.NORMAL;
  const isAltered = result.status === DiagnosisStatus.ALTERED;
  const isInconclusive = result.status === DiagnosisStatus.INCONCLUSIVE;

  // URL específica solicitada pelo usuário para diagnósticos Inconclusivos
  const INCONCLUSIVE_URL = "https://images.unsplash.com/photo-1596920566403-2072ed25d7f5?w=500&auto=format&fit=crop&q=60";
  // Fallback caso a captura da câmera falhe em outros estados
  const FALLBACK_URL = "https://images.unsplash.com/photo-1596920566403-2072ed25d7f5?w=500&auto=format&fit=crop&q=60";

  // Estado para gerenciar erro de carregamento da imagem
  const [imageError, setImageError] = useState(false);

  // Define qual imagem mostrar
  const getDisplayImage = () => {
    if (imageError) return FALLBACK_URL;
    if (isInconclusive) return INCONCLUSIVE_URL;
    return result.imageUri || FALLBACK_URL;
  };

  return (
    <div className="flex flex-col h-screen bg-slate-900 animate-fadeIn">
      {/* Header Centralizado */}
      <div className="p-6 flex items-center border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-20">
        <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full text-white absolute left-4">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-lg font-bold text-white w-full text-center">Resultado do Exame</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
        {/* Container da Imagem com Badge Dinâmico */}
        <div className="w-full aspect-video bg-slate-800 rounded-3xl overflow-hidden shadow-2xl relative border border-slate-700">
          <img 
            src={getDisplayImage()} 
            alt="Captura de Diagnóstico" 
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-opacity duration-500"
          />
          <div className="absolute top-4 left-4">
             <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md shadow-lg flex items-center gap-2 border border-white/10 ${
               isNormal ? 'bg-emerald-500/90 text-white' : 
               isAltered ? 'bg-red-500/90 text-white' : 
               'bg-slate-700/90 text-slate-200'
             }`}>
                {isNormal && <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />}
                {isNormal ? 'NORMAL' : isAltered ? 'ALTERADO' : 'INCONCLUSIVO'}
             </div>
          </div>
        </div>

        {/* Informações do Diagnóstico */}
        <div className="space-y-5">
           <div className="space-y-1">
              <h2 className="text-2xl font-black text-white leading-tight">Laudo da Análise</h2>
              <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Processado via Vision AI</p>
           </div>
           
           <div className={`p-5 rounded-2xl border-2 flex flex-col gap-3 ${
             isNormal ? 'bg-emerald-500/5 border-emerald-500/20' : 
             isAltered ? 'bg-red-500/5 border-red-500/20' : 
             'bg-slate-500/5 border-slate-500/20'
           }`}>
              <div className="flex items-center gap-3">
                 <div className={`p-2 rounded-lg ${isNormal ? 'bg-emerald-500' : isAltered ? 'bg-red-500' : 'bg-slate-500'}`}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {isNormal ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      )}
                    </svg>
                 </div>
                 <h3 className={`font-black text-base uppercase tracking-tight ${isNormal ? 'text-emerald-400' : isAltered ? 'text-red-400' : 'text-slate-400'}`}>
                   {isNormal ? 'Reflexo Normal' : isAltered ? 'Alteração Detectada' : 'Captura Inconclusiva'}
                 </h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed font-medium">
                {result.description}
              </p>
           </div>
        </div>

        {/* Recomendações de acordo com o status */}
        {isAltered && (
          <div className="p-5 bg-red-600/10 border border-red-600/20 rounded-2xl space-y-2">
            <h4 className="text-red-400 font-bold text-sm flex items-center gap-2">
               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
               </svg>
               RECOMENDAÇÃO MÉDICA
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              O teste sugere uma possível leucocoria ou assimetria. É imperativo encaminhar o paciente para um <strong>exame oftalmológico completo</strong> (fundo de olho) com um especialista pediátrico.
            </p>
          </div>
        )}

        {isInconclusive && (
          <div className="p-5 bg-blue-500/5 border border-blue-500/10 rounded-2xl space-y-2">
            <h4 className="text-blue-400 font-bold text-sm flex items-center gap-2">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
               DICA DE REPETIÇÃO
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              A imagem pode estar muito escura ou o paciente piscou. Tente novamente em uma sala mais escura e mantenha o flash ligado. O brilho deve estar centralizado nas pupilas.
            </p>
          </div>
        )}

        {/* Detalhes Técnicos */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
          <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/50">
            <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Data do Exame</span>
            <span className="text-xs text-slate-200 font-semibold">{result.timestamp.split(',')[0]}</span>
          </div>
          <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/50">
            <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Confiança IA</span>
            <span className="text-xs text-slate-200 font-semibold">{(result.confidence * 100).toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* Botões de Ação Fixos no Rodapé */}
      <div className="p-6 pb-10 space-y-4 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 sticky bottom-0 z-20">
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          Exportar Relatório
        </button>
        <button onClick={onRestart} className="w-full text-slate-400 font-bold py-2 hover:text-white transition-colors text-xs uppercase tracking-widest text-center">
           Repetir Exame
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;
