
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { analyzeRedReflex } from '../services/geminiService';
import { DiagnosisResult, DiagnosisStatus } from '../types';

interface Props {
  onClose: () => void;
  onComplete: (result: DiagnosisResult) => void;
}

const CameraScreen: React.FC<Props> = ({ onClose, onComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [flashOn, setFlashOn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment', width: { ideal: 1080 }, height: { ideal: 1920 } }, 
          audio: false 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
        setError("Não foi possível acessar a câmera. Verifique as permissões.");
      }
    };

    startCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const toggleFlash = useCallback(async () => {
    // Torch control is experimental and varies by browser
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      const track = stream.getVideoTracks()[0];
      try {
        const capabilities = track.getCapabilities();
        // Fix: Use type assertion to access experimental 'torch' property on MediaTrackCapabilities
        if ((capabilities as any).torch) {
          // @ts-ignore
          await track.applyConstraints({ advanced: [{ torch: !flashOn }] });
          setFlashOn(!flashOn);
        } else {
          setFlashOn(!flashOn); // UI toggle only for simulated UI
        }
      } catch (e) {
        setFlashOn(!flashOn);
      }
    }
  }, [flashOn]);

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current || isAnalyzing) return;

    setIsAnalyzing(true);
    const canvas = canvasRef.current;
    const video = videoRef.current;
    
    // Set canvas dimensions to video feed
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const context = canvas.getContext('2d');
    if (context) {
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const base64Image = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
      const snapshotUri = canvas.toDataURL('image/jpeg', 0.5);

      const result = await analyzeRedReflex(base64Image);
      
      onComplete({
        id: Math.random().toString(36).substr(2, 9),
        status: result.status,
        description: result.description,
        confidence: result.confidence,
        timestamp: new Date().toLocaleString('pt-BR'),
        patientName: 'Anônimo',
        imageUri: snapshotUri
      });
    }
    setIsAnalyzing(false);
  };

  return (
    <div className="relative h-screen bg-black overflow-hidden flex flex-col">
      {/* Video Feed */}
      <video 
        ref={videoRef} 
        autoPlay 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Canvas for capture hidden */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Overlay UI */}
      <div className="relative z-10 flex flex-col h-full pointer-events-none">
        {/* Header controls */}
        <div className="p-6 flex justify-between items-center pointer-events-auto">
          <button onClick={onClose} className="p-3 bg-black/40 backdrop-blur-md rounded-full text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="flex gap-4">
             <button onClick={toggleFlash} className={`p-3 rounded-full backdrop-blur-md transition-colors ${flashOn ? 'bg-blue-500 text-white' : 'bg-black/40 text-white'}`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
             </button>
             <button className="p-3 bg-black/40 backdrop-blur-md rounded-full text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
             </button>
          </div>
        </div>

        {/* Framing Guide */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-64 h-64 border-2 border-white/50 border-dashed rounded-full relative">
            <div className="absolute inset-0 border-2 border-white/20 rounded-full animate-ping" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/40 text-[10px] uppercase font-bold tracking-widest text-center whitespace-nowrap">
               Alinhe o Olho Aqui
            </div>
          </div>
        </div>

        {/* Footer controls */}
        <div className="p-8 space-y-4 pointer-events-auto">
          <div className="flex justify-center mb-4">
             <div className="bg-emerald-500/90 backdrop-blur-md text-white px-6 py-2 rounded-full flex items-center gap-2 shadow-lg shadow-emerald-500/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-semibold">Foco Otimizado</span>
             </div>
          </div>
          
          <p className="text-white/80 text-center text-xs mb-4 drop-shadow-md">
            Posicione o olho do paciente dentro do círculo pontilhado.
          </p>

          <div className="flex justify-center items-center">
            <button 
              onClick={captureAndAnalyze}
              disabled={isAnalyzing}
              className={`w-20 h-20 rounded-full border-4 border-white flex items-center justify-center transition-all ${isAnalyzing ? 'scale-90 bg-white/20' : 'active:scale-95 bg-transparent'}`}
            >
              <div className={`w-16 h-16 rounded-full ${isAnalyzing ? 'bg-blue-500 animate-pulse' : 'bg-white'}`} />
            </button>
          </div>
        </div>
      </div>

      {isAnalyzing && (
        <div className="absolute inset-0 z-50 bg-black/80 flex flex-col items-center justify-center p-8 text-center animate-fadeIn">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-6" />
          <h2 className="text-xl font-bold mb-2">Processando Reflexo...</h2>
          <p className="text-slate-400 text-sm">Nossa IA está analisando a simetria e coloração pupilar. Aguarde um instante.</p>
        </div>
      )}

      {error && (
        <div className="absolute inset-x-0 top-0 p-6 z-50">
          <div className="bg-red-500 text-white p-4 rounded-xl shadow-xl flex items-center gap-3">
             <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
             </svg>
             <p className="text-sm">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraScreen;
