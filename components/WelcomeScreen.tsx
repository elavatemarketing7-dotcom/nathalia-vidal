
import React from 'react';
import { IMAGES } from '../constants';
import { ArrowRight, Sparkles, GraduationCap } from 'lucide-react';

interface Props {
  onStartQuiz: () => void;
  onGoDirectly: () => void;
}

const WelcomeScreen: React.FC<Props> = ({ onStartQuiz, onGoDirectly }) => {
  const handleMentorshipClick = () => {
    const message = encodeURIComponent("Olá Dra. Nathália! Tenho interesse em saber mais sobre sua Mentoria para Profissionais.");
    const url = `https://api.whatsapp.com/send/?phone=5547989187933&text=${message}&type=phone_number&app_absent=0`;
    window.open(url, '_blank');
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-zinc-50 px-5 py-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-50 rounded-full filter blur-3xl opacity-50 -mr-24 -mt-24"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-50 rounded-full filter blur-3xl opacity-50 -ml-24 -mb-24"></div>

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center text-center">
        {/* Compact Hero Image */}
        <div className="w-28 h-28 md:w-36 md:h-36 rounded-full border-[2px] border-emerald-600 p-0.5 mb-5 shadow-xl animate-float">
          <img 
            src={IMAGES.hero} 
            alt="Dra. Nathália Vidal" 
            className="w-full h-full object-cover rounded-full bg-white"
          />
        </div>

        <h2 className="text-emerald-800 font-bold tracking-[0.15em] text-[10px] uppercase mb-2 flex items-center gap-1.5">
          <Sparkles size={12} className="text-amber-500" /> Experiência Exclusiva
        </h2>
        
        <h1 className="text-3xl md:text-4xl font-serif text-zinc-900 leading-[1.2] mb-3">
          Sua jornada para a <br />
          <span className="italic text-emerald-900 font-semibold">Beleza Natural</span>
        </h1>

        <p className="text-zinc-500 text-sm md:text-base mb-8 leading-relaxed px-2">
          Escolha como deseja iniciar sua experiência personalizada.
        </p>

        <div className="w-full space-y-2.5">
          {/* Main Patient Path */}
          <button 
            onClick={onStartQuiz}
            className="w-full group bg-emerald-900 text-white py-4 px-6 rounded-xl font-bold text-base flex items-center justify-between shadow-lg active:scale-[0.97] transition-all border border-emerald-800"
          >
            <div className="flex items-center gap-2.5">
              <Sparkles size={18} className="text-amber-400" />
              <span>Avaliação de Paciente</span>
            </div>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform opacity-70" />
          </button>

          {/* Mentorship Path */}
          <button 
            onClick={handleMentorshipClick}
            className="w-full group bg-white text-emerald-900 py-4 px-6 rounded-xl font-bold text-base flex items-center justify-between shadow-sm border border-emerald-100 active:scale-[0.97] transition-all"
          >
            <div className="flex items-center gap-2.5">
              <GraduationCap size={18} className="text-emerald-600" />
              <span>Mentoria Profissional</span>
            </div>
            <ArrowRight size={18} className="text-emerald-300" />
          </button>

          {/* Direct Browse Path */}
          <button 
            onClick={onGoDirectly}
            className="w-full text-zinc-400 py-2 font-semibold text-xs uppercase tracking-widest hover:text-emerald-700 transition-colors"
          >
            Pular para o site
          </button>
        </div>

        <div className="mt-8 flex items-center gap-2 text-zinc-300 text-[9px] uppercase tracking-[0.3em] font-bold">
          <div className="h-[1px] w-6 bg-zinc-200"></div>
          Nathália Vidal
          <div className="h-[1px] w-6 bg-zinc-200"></div>
        </div>
      </div>
    </div>
  );
};

// Fix: Adding missing default export to satisfy import in App.tsx
export default WelcomeScreen;
