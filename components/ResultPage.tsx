
import React from 'react';
import { IMAGES } from '../constants';
import { CheckCircle2, MessageSquare, Send, ArrowRight } from 'lucide-react';

interface Props {
  onSendEvaluation: () => void;
  onWhatsAppDirect: () => void;
  onContinueToSite: () => void;
}

const ResultPage: React.FC<Props> = ({ onSendEvaluation, onWhatsAppDirect, onContinueToSite }) => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
      {/* Background Graphic */}
      <div className="absolute top-0 inset-x-0 h-2/3 bg-gradient-to-b from-emerald-950/40 to-transparent pointer-events-none"></div>
      
      <div className="relative z-10 flex-1 flex flex-col p-6 max-w-xl mx-auto w-full">
        <header className="pt-8 pb-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
            <CheckCircle2 size={14} /> Análise Concluída
          </div>
          <h1 className="text-4xl font-serif mb-2">Perfil Compatível</h1>
          <p className="text-emerald-400 text-xl font-display italic">Você é a paciente ideal.</p>
        </header>

        <div className="relative mb-10 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-amber-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={IMAGES.secondary} 
              alt="Dra Nathalia Vidal" 
              className="w-full h-80 object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-zinc-900 via-zinc-900/80 to-transparent p-6 text-center">
              <p className="text-zinc-300 text-lg italic leading-relaxed">
                "Com base nas suas respostas, o Método da Dra. Nathália Vidal consegue entregar exatamente a naturalidade e segurança que você procura."
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 pb-8">
          <button 
            onClick={onSendEvaluation}
            className="w-full bg-emerald-600 text-white py-5 px-8 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-[0_10px_40px_-10px_rgba(16,185,129,0.4)] animate-pulse hover:animate-none hover:scale-105 transition-all"
          >
            <Send size={20} />
            1. Enviar minha avaliação à Dra.
          </button>

          <button 
            onClick={onWhatsAppDirect}
            className="w-full bg-zinc-800 text-zinc-100 py-5 px-8 rounded-2xl font-medium text-lg flex items-center justify-center gap-3 border border-zinc-700 hover:bg-zinc-700 transition-all"
          >
            <MessageSquare size={20} />
            2. Chamar no WhatsApp sem compromisso
          </button>

          <button 
            onClick={onContinueToSite}
            className="w-full text-zinc-400 py-4 font-medium text-base flex items-center justify-center gap-2 hover:text-white transition-colors"
          >
            3. Não enviar e continuar no site
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
