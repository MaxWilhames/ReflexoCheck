
import React, { useState, useEffect } from 'react';
import { AppScreen, DiagnosisResult, DiagnosisStatus } from './types';
import HomeScreen from './screens/HomeScreen';
import TutorialScreen from './screens/TutorialScreen';
import CameraScreen from './screens/CameraScreen';
import ResultScreen from './screens/ResultScreen';
import HistoryScreen from './screens/HistoryScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('HOME');
  const [lastResult, setLastResult] = useState<DiagnosisResult | null>(null);
  const [history, setHistory] = useState<DiagnosisResult[]>([]);

  // Load history from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('reflexo_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading history", e);
      }
    }
  }, []);

  const saveToHistory = (result: DiagnosisResult) => {
    const updated = [result, ...history];
    setHistory(updated);
    localStorage.setItem('reflexo_history', JSON.stringify(updated));
  };

  const navigateTo = (screen: AppScreen) => {
    setCurrentScreen(screen);
  };

  const handleFinishTest = (result: DiagnosisResult) => {
    setLastResult(result);
    saveToHistory(result);
    navigateTo('RESULT');
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-slate-900 overflow-hidden relative shadow-2xl">
      {currentScreen === 'HOME' && (
        <HomeScreen 
          onStart={() => navigateTo('TUTORIAL')} 
          onViewHistory={() => navigateTo('HISTORY')} 
        />
      )}
      {currentScreen === 'TUTORIAL' && (
        <TutorialScreen 
          onClose={() => navigateTo('HOME')} 
          onStart={() => navigateTo('CAMERA')} 
        />
      )}
      {currentScreen === 'CAMERA' && (
        <CameraScreen 
          onClose={() => navigateTo('HOME')} 
          onComplete={handleFinishTest} 
        />
      )}
      {currentScreen === 'RESULT' && lastResult && (
        <ResultScreen 
          result={lastResult} 
          onClose={() => navigateTo('HOME')} 
          onRestart={() => navigateTo('CAMERA')} 
        />
      )}
      {currentScreen === 'HISTORY' && (
        <HistoryScreen 
          history={history} 
          onClose={() => navigateTo('HOME')} 
          onStartNew={() => navigateTo('TUTORIAL')} 
        />
      )}
    </div>
  );
};

export default App;
