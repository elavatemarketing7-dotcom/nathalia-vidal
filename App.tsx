
import React, { useState, useEffect } from 'react';
import { AppState, UserAnswers } from './types';
import QuizContainer from './components/QuizContainer';
import MainSite from './components/MainSite';
import WelcomeScreen from './components/WelcomeScreen';
import ResultPage from './components/ResultPage';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.INITIAL);
  const [answers, setAnswers] = useState<UserAnswers>({});

  const handleStartQuiz = () => setState(AppState.QUIZ);
  const handleGoDirectly = () => setState(AppState.MAIN_SITE);
  
  const handleQuizComplete = (finalAnswers: UserAnswers) => {
    setAnswers(finalAnswers);
    setState(AppState.ANALYZING);
    // Simulate analysis delay
    setTimeout(() => {
      setState(AppState.RESULT);
    }, 2500);
  };

  const handleConsultation = (viaQuiz: boolean = true) => {
    const baseMsg = "Olá Dra. Nathália! Vi seu site e gostaria de agendar uma consulta.";
    let quizData = "";
    if (viaQuiz) {
      quizData = "\n\nMinha avaliação:\n" + Object.entries(answers).map(([id, ans]) => `- ${ans}`).join('\n');
    }
    const url = `https://api.whatsapp.com/send/?phone=5547989187933&text=${encodeURIComponent(baseMsg + quizData)}&type=phone_number&app_absent=0`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen selection:bg-emerald-100">
      {state === AppState.INITIAL && (
        <WelcomeScreen onStartQuiz={handleStartQuiz} onGoDirectly={handleGoDirectly} />
      )}
      
      {state === AppState.QUIZ && (
        <QuizContainer onComplete={handleQuizComplete} onCancel={handleGoDirectly} />
      )}

      {state === AppState.ANALYZING && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center p-6 text-center">
           <div className="w-24 h-24 mb-8 rounded-full overflow-hidden border-4 border-emerald-500 animate-pulse">
              <img src="https://i.imgur.com/LIiDayr.png" alt="Nathalia Vidal" className="w-full h-full object-cover" />
           </div>
           <h2 className="text-3xl font-serif mb-4">Analisando seu perfil...</h2>
           <p className="text-gray-500 mb-8 max-w-xs">Cruzando suas respostas com o Método Nathália Vidal para garantir sua segurança e naturalidade.</p>
           <div className="w-full max-w-xs bg-gray-100 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-600 h-full transition-all duration-[2500ms] ease-out w-full" style={{ width: '100%' }}></div>
           </div>
           <span className="mt-4 text-emerald-600 font-medium tracking-widest text-xs uppercase">Conectando ao sistema</span>
        </div>
      )}

      {state === AppState.RESULT && (
        <ResultPage 
          onSendEvaluation={() => handleConsultation(true)} 
          onWhatsAppDirect={() => handleConsultation(false)} 
          onContinueToSite={handleGoDirectly} 
        />
      )}

      {state === AppState.MAIN_SITE && (
        <MainSite />
      )}
    </div>
  );
};

export default App;
