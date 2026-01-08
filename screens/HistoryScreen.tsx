
import React from 'react';
import { DiagnosisResult, DiagnosisStatus } from '../types';

interface Props {
  history: DiagnosisResult[];
  onClose: () => void;
  onStartNew: () => void;
}

const HistoryScreen: React.FC<Props> = ({ history, onClose, onStartNew }) => {
  return (
    <div className="flex flex-col h-screen bg-slate-900 animate-slideUp">
      <div className="p-6 flex items-center justify-between border-b border-slate-800">
        <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-xl font-bold">Histórico de Diagnósticos</h1>
        <button className="p-2 text-slate-400">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
           </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {history.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-50">
             <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
             </div>
             <p className="text-lg font-medium text-slate-500">Nenhum exame realizado ainda.</p>
             <p className="text-sm text-slate-600">Seus diagnósticos aparecerão aqui automaticamente.</p>
          </div>
        ) : (
          history.map((item) => (
            <div 
              key={item.id} 
              className="bg-slate-800/80 border border-slate-700/50 p-4 rounded-2xl flex items-center gap-4 hover:bg-slate-800 transition-colors cursor-pointer group"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                item.status === DiagnosisStatus.NORMAL ? 'bg-emerald-500/20 text-emerald-500' :
                item.status === DiagnosisStatus.ALTERED ? 'bg-red-500/20 text-red-500' :
                'bg-amber-500/20 text-amber-500'
              }`}>
                {item.status === DiagnosisStatus.NORMAL ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                 <h3 className="font-bold text-slate-100 truncate">Paciente: {item.patientName}</h3>
                 <p className="text-xs text-slate-500">{item.timestamp}</p>
                 <p className={`text-xs mt-1 font-semibold uppercase tracking-widest ${
                   item.status === DiagnosisStatus.NORMAL ? 'text-emerald-400' : 
                   item.status === DiagnosisStatus.ALTERED ? 'text-red-400' : 
                   'text-amber-400'
                 }`}>
                   {item.status === DiagnosisStatus.NORMAL ? 'Normal' : 'Alteração Suspeita'}
                 </p>
              </div>
              <svg className="w-5 h-5 text-slate-600 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          ))
        )}
      </div>

      <div className="p-6 absolute bottom-6 right-6">
         <button 
           onClick={onStartNew}
           className="w-16 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-xl shadow-blue-600/30 transform active:scale-90 transition-all"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
         </button>
      </div>
    </div>
  );
};

export default HistoryScreen;
