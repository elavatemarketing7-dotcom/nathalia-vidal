
import React, { useState } from 'react';
import { QUIZ_QUESTIONS, IMAGES } from '../constants';
import { UserAnswers } from '../types';
import { ChevronRight, X } from 'lucide-react';

interface Props {
  onComplete: (answers: UserAnswers) => void;
  onCancel: () => void;
}

const QuizContainer: React.FC<Props> = ({ onComplete, onCancel }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});

  const handleOptionSelect = (option: string) => {
    const newAnswers = { ...answers, [QUIZ_QUESTIONS[currentStep].id]: option };
    setAnswers(newAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const progress = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="fixed inset-0 z-50 bg-zinc-50 overflow-y-auto">
      {/* Background Main Site Placeholder (Subtle) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none grayscale scale-110 origin-center">
        <img src={IMAGES.hero} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col px-5 py-4 md:max-w-md md:mx-auto">
        {/* Header Compacto com Foto Flutuante */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2.5">
             <div className="w-9 h-9 rounded-full border border-emerald-500 overflow-hidden shadow-md">
                <img src={IMAGES.hero} alt="Nathália Vidal" className="w-full h-full object-cover" />
             </div>
             <div className="flex flex-col">
                <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-400 font-bold leading-none mb-1">Nathália Vidal</p>
                <p className="text-[11px] font-serif text-emerald-800 italic leading-none">Avaliação Personalizada</p>
             </div>
          </div>
          <button onClick={onCancel} className="p-1.5 bg-white shadow-sm border border-zinc-100 rounded-full text-zinc-400 active:scale-90 transition-transform">
            <X size={16} />
          </button>
        </div>

        {/* Questão Principal */}
        <div className="flex-1 flex flex-col justify-start pt-2">
          <div className="mb-2 flex justify-between items-center">
            <span className="text-xl font-serif text-emerald-950">Questão {currentStep + 1} de {QUIZ_QUESTIONS.length}</span>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{Math.round(progress)}%</span>
          </div>
          
          <div className="w-full bg-zinc-200 h-1 rounded-full mb-6 overflow-hidden">
            <div 
              className="bg-emerald-600 h-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <h2 className="text-xl md:text-2xl font-serif text-zinc-800 mb-8 leading-snug">
            {QUIZ_QUESTIONS[currentStep].question}
          </h2>

          <div className="space-y-3">
            {QUIZ_QUESTIONS[currentStep].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option)}
                className="w-full p-4 text-left bg-white border border-zinc-100 rounded-xl flex justify-between items-center shadow-sm hover:border-emerald-200 active:scale-[0.98] transition-all group"
              >
                <span className="text-zinc-600 text-sm font-medium pr-4">{option}</span>
                <div className="w-6 h-6 rounded-full bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-300 group-hover:bg-emerald-600 group-hover:text-white transition-colors flex-shrink-0">
                  <ChevronRight size={14} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Rodapé do Quiz */}
        <div className="mt-8 py-4 text-center">
           <button 
             onClick={onCancel}
             className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest hover:text-emerald-700 transition-colors"
           >
             Cancelar Avaliação
           </button>
        </div>
      </div>
    </div>
  );
};

export default QuizContainer;
