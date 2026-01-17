
import React, { useState } from 'react';
import { IMAGES, WHATSAPP_URL, INSTAGRAM_URL } from '../constants';
import { 
  Instagram, 
  MapPin, 
  CheckCircle, 
  Star, 
  ArrowRight, 
  ShieldCheck, 
  Heart,
  Users,
  Award,
  ChevronRight,
  MessageSquare,
  X
} from 'lucide-react';

const MainSite: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="bg-white">
      {/* Navbar Minimalist */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-zinc-100 py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-lg font-serif font-bold text-emerald-900 tracking-tight">Nathália Vidal</span>
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold -mt-1">Harmonização Facial</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
            <a href="#sobre" className="hover:text-emerald-700 transition-colors">Sobre Mim</a>
            <a href="#resultados" className="hover:text-emerald-700 transition-colors">Resultados</a>
            <a href="#mentoria" className="hover:text-emerald-700 transition-colors">Mentoria</a>
            <a href="#contato" className="hover:text-emerald-700 transition-colors">Onde nos Encontrar</a>
          </div>
          <a href={WHATSAPP_URL} target="_blank" className="bg-emerald-600 text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-emerald-700 transition-colors">
            Agendar
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 h-[60vh] md:h-screen relative order-2 md:order-1 overflow-hidden">
          <img 
            src={IMAGES.hero} 
            alt="Dra Nathália Vidal" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-white"></div>
        </div>
        
        <div className="w-full md:w-1/2 p-8 md:p-20 z-10 order-1 md:order-2">
          <div className="max-w-md">
            <h2 className="text-emerald-700 font-bold text-xs uppercase tracking-[0.3em] mb-4">Especialista em Naturalidade</h2>
            <h1 className="text-5xl md:text-7xl font-serif text-zinc-900 leading-[1.1] mb-6">
              Eu sou <br />
              <span className="italic text-emerald-900">Nathália Vidal</span>
            </h1>
            <p className="text-zinc-600 text-xl leading-relaxed mb-10">
              Redescobrindo sua melhor versão através de técnicas exclusivas que preservam sua essência e realçam sua segurança.
            </p>
            <div className="space-y-4">
               <a 
                 href={WHATSAPP_URL} 
                 target="_blank"
                 className="block w-full text-center bg-emerald-900 text-white py-5 rounded-2xl font-bold text-lg shadow-2xl hover:bg-emerald-950 transition-all active:scale-95 shimmer"
               >
                 Agendar consulta no WhatsApp
               </a>
               <p className="text-center text-zinc-400 text-sm italic">Avaliação consultiva e personalizada</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Presentation Section */}
      <section className="bg-zinc-50 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2 relative rounded-[2rem] overflow-hidden shadow-3xl bg-black aspect-[9/16] md:aspect-video lg:aspect-square">
            <video 
              src={IMAGES.introVideo} 
              autoPlay 
              muted 
              loop 
              playsInline 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full lg:w-1/2 space-y-6">
            <h3 className="text-4xl md:text-5xl font-serif text-zinc-900 leading-tight">
              Sensibilidade e Técnica <br /> 
              em cada detalhe.
            </h3>
            <p className="text-zinc-600 text-lg leading-relaxed">
              Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito. Resultados naturais e transformadores. Aperte o play e sinta a diferença de ser cuidada por quem entende que sua beleza é única, e merece atenção especial.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-6">
               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900">Segurança Total</h4>
                    <p className="text-zinc-500 text-sm">Protocolos rigorosos e técnica avançada.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-amber-600 shadow-sm">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900">Toque Humano</h4>
                    <p className="text-zinc-500 text-sm">Atendimento centrado em você, não na clínica.</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quem Sou Eu */}
      <section id="sobre" className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 relative">
             <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-50 rounded-full -z-10"></div>
             <img src={IMAGES.third} alt="A expert Nathalia" className="w-full rounded-3xl shadow-2xl relative z-10" />
             <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold text-xl">10+</div>
                <div className="text-xs uppercase tracking-widest font-bold text-zinc-400">Anos de <br />Experiência</div>
             </div>
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <h2 className="text-5xl font-serif text-zinc-900">A Arte da Harmonização <br />com Propósito</h2>
            <div className="space-y-4 text-zinc-600 text-lg leading-relaxed">
              <p>Olá, eu sou Nathália Vidal. Minha missão é traduzir o que há de mais belo em você através de uma harmonização consciente.</p>
              <p>Acredito que a estética deve servir à autoestima, e não o contrário. Por isso, meu método foca em realçar, nunca transformar de forma artificial.</p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {[
                 "Avaliação Facial Individualizada",
                 "Técnicas de Baixa Invasividade",
                 "Materiais de Alta Performance",
                 "Acompanhamento Pós-Procedimento",
                 "Foco em Naturalidade Extrema",
                 "Clareza em Cada Etapa"
               ].map((item, i) => (
                 <li key={i} className="flex items-center gap-3 text-zinc-700">
                    <CheckCircle className="text-emerald-500 flex-shrink-0" size={20} />
                    <span className="font-medium">{item}</span>
                 </li>
               ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Galeria de Resultados */}
      <section id="resultados" className="bg-zinc-950 py-24 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Resultados que Inspiram</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto italic text-lg">Harmonização é sobre equilíbrio. Confira alguns dos nossos casos de sucesso focados em naturalidade.</p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
           {IMAGES.provas.map((img, idx) => (
             <div 
               key={idx} 
               onClick={() => setSelectedImage(img)}
               className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer bg-zinc-900 shadow-xl"
             >
               <img 
                 src={img} 
                 alt={`Resultado ${idx + 1}`} 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                    <ChevronRight size={24} />
                  </div>
               </div>
             </div>
           ))}
        </div>
        
        <p className="mt-12 text-center text-zinc-500 text-sm max-w-xl mx-auto px-6">
          *Os resultados apresentados são de pacientes reais. É importante lembrar que cada face é única e os resultados podem variar de pessoa para pessoa.
        </p>
      </section>

      {/* Mentoria Section - Extra Highlighted */}
      <section id="mentoria" className="relative py-24 px-6 overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 -z-10 bg-emerald-950">
           <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-8 md:p-16 overflow-hidden shadow-2xl">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="w-full lg:w-1/2 space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-bold uppercase tracking-widest">
                  <Award size={14} /> Programa Exclusivo
                </div>
                <h2 className="text-5xl md:text-7xl font-serif text-white leading-tight">
                  Mentoria <br />
                  <span className="italic text-emerald-400">Pro-Expert</span>
                </h2>
                <p className="text-zinc-300 text-xl leading-relaxed">
                  Para profissionais que desejam elevar seu patamar na harmonização facial. Aprenda as técnicas, a sensibilidade e o modelo de negócio que me permitiram construir uma autoridade sólida.
                </p>
                <div className="flex flex-col sm:flex-row gap-6">
                   <a 
                     href={WHATSAPP_URL} 
                     target="_blank"
                     className="bg-emerald-500 text-white px-8 py-5 rounded-2xl font-bold text-lg hover:bg-emerald-400 transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-500/20 active:scale-95"
                   >
                     Quero ser Mentorado
                     <ArrowRight size={20} />
                   </a>
                </div>
              </div>
              <div className="w-full lg:w-1/2 relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-3xl bg-zinc-900 border-4 border-white/5">
                   <video 
                     src={IMAGES.mentoriaVideo} 
                     autoPlay 
                     muted 
                     loop 
                     playsInline 
                     className="w-full h-full object-cover"
                   />
                </div>
                {/* Float elements for mentorship */}
                <div className="absolute -top-6 -right-6 bg-emerald-600 text-white p-6 rounded-2xl shadow-2xl flex flex-col items-center">
                   <span className="text-3xl font-bold">1:1</span>
                   <span className="text-[10px] font-bold uppercase tracking-widest">Exclusivo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Provas do Coração - de 💚 */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
           <div className="w-full lg:w-1/3">
              <h2 className="text-4xl font-serif text-zinc-900 mb-6 flex items-center gap-3">Feito com <Heart fill="currentColor" className="text-emerald-600" size={32} /></h2>
              <p className="text-zinc-500 text-lg italic">"Minha maior recompensa é o brilho no olhar das minhas pacientes após a conclusão de cada procedimento."</p>
              <div className="mt-10 flex gap-4">
                 <div className="flex -space-x-3 overflow-hidden">
                    {IMAGES.testimonials.map((t, i) => (
                      <div key={i} className="inline-block h-12 w-12 rounded-full ring-2 ring-white overflow-hidden">
                        <img src={t} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                 </div>
                 <div className="flex flex-col">
                    <div className="flex text-amber-500">
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                       <Star size={16} fill="currentColor" />
                    </div>
                    <span className="text-zinc-400 text-xs font-bold uppercase tracking-widest mt-1">1,000+ Vidas Transformadas</span>
                 </div>
              </div>
           </div>
           <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {IMAGES.hearts.map((img, i) => (
                <div key={i} className="rounded-[2rem] overflow-hidden shadow-2xl group">
                   <img src={img} alt="Resultado" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Trust Cards */}
      <section className="py-24 bg-zinc-50 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {[
             { title: "Avaliação Honestíssima", desc: "Só indico o que você realmente precisa, priorizando a saúde da sua face.", icon: ShieldCheck },
             { title: "Atendimento 100% Comigo", desc: "Você é cuidada diretamente por mim em todas as etapas, sem intermediários.", icon: Users },
             { title: "Transparência Total", desc: "Explico cada passo, material e expectativa de forma clara e humana.", icon: CheckCircle },
             { title: "Ambiente Acolhedor", desc: "Um espaço pensado para o seu conforto, longe do aspecto frio de clínicas.", icon: Heart }
           ].map((card, i) => (
             <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-zinc-100 group">
                <div className="w-16 h-16 bg-zinc-50 rounded-2xl flex items-center justify-center text-emerald-800 mb-8 group-hover:bg-emerald-900 group-hover:text-white transition-all">
                  {/* Fixed: Use component directly to avoid TypeScript cloneElement errors */}
                  <card.icon size={32} />
                </div>
                <h4 className="text-xl font-bold text-zinc-900 mb-4">{card.title}</h4>
                <p className="text-zinc-500 leading-relaxed">{card.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-serif text-zinc-900">Sua Experiência em 3 Passos</h2>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 relative">
           {/* Line Connector */}
           <div className="hidden md:block absolute top-1/3 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-100 via-emerald-200 to-emerald-100 -z-10"></div>
           
           {[
             { step: "01", title: "Primeiro Contato", desc: "Clique no WhatsApp e agendaremos seu horário com máxima prioridade." },
             { step: "02", title: "Avaliação Facial", desc: "Analisamos cada detalhe do seu rosto para criar um plano exclusivo." },
             { step: "03", title: "O Procedimento", desc: "A técnica perfeita, com total segurança e o foco na sua naturalidade." }
           ].map((item, i) => (
             <div key={i} className="text-center group">
                <div className="w-20 h-20 bg-white border-2 border-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl group-hover:bg-emerald-600 group-hover:text-white transition-all">
                   <span className="text-2xl font-bold font-serif">{item.step}</span>
                </div>
                <h4 className="text-xl font-bold text-zinc-900 mb-4">{item.title}</h4>
                <p className="text-zinc-500">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Comentários Section (Replaces Nosso dia a dia) */}
      <section id="comentarios" className="py-24 bg-zinc-50 px-6 overflow-hidden">
         <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-12">
               <div>
                  <h2 className="text-4xl font-serif text-zinc-900">Comentários</h2>
                  <p className="text-zinc-500 mt-2">O que nossas pacientes dizem sobre sua experiência.</p>
               </div>
               <div className="hidden sm:flex items-center gap-2 text-emerald-700 font-bold uppercase tracking-widest text-xs">
                  <Heart size={16} fill="currentColor" /> Gratidão das Pacientes
               </div>
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-8 snap-x hide-scrollbar scroll-smooth">
               {IMAGES.testimonials.map((img, i) => (
                 <div 
                   key={i} 
                   onClick={() => setSelectedImage(img)}
                   className="min-w-[70vw] md:min-w-[25vw] snap-center aspect-auto bg-white rounded-2xl overflow-hidden shadow-lg border border-zinc-100 cursor-zoom-in active:scale-95 transition-transform"
                 >
                    <img src={img} alt={`Comentário ${i+1}`} className="w-full h-auto object-contain" />
                 </div>
               ))}
               {/* Gallery is ready for more links later - simply append to IMAGES.testimonials in constants.tsx */}
            </div>
         </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-emerald-950 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center">
           <img src={IMAGES.hero} alt="" className="w-full h-full object-cover grayscale scale-150" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
           <h2 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-8 italic">Pronta para redescobrir sua melhor versão?</h2>
           <p className="text-emerald-200 text-xl mb-12 max-w-2xl mx-auto">O primeiro passo para o seu novo eu é um simples clique. Vamos conversar?</p>
           <div className="space-y-6">
              <a 
                href={WHATSAPP_URL} 
                target="_blank"
                className="inline-block w-full sm:w-auto bg-emerald-600 text-white px-16 py-6 rounded-2xl font-bold text-xl hover:bg-emerald-500 transition-all shadow-3xl shadow-emerald-500/20 active:scale-95"
              >
                Agendar minha consulta agora
              </a>
              <p className="text-emerald-400 font-medium uppercase tracking-[0.2em] text-xs">Vagas Limitadas para este mês</p>
           </div>
        </div>
      </section>

      {/* Map Section */}
      <section id="contato" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/3 space-y-8">
               <h2 className="text-4xl font-serif text-zinc-900">Onde nos encontrar</h2>
               <div className="space-y-6">
                  <div className="flex items-start gap-4">
                     <div className="w-12 h-12 bg-zinc-50 rounded-2xl flex items-center justify-center text-emerald-800 shadow-sm border border-zinc-100 flex-shrink-0">
                       <MapPin size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-zinc-900">Endereço</h4>
                        <p className="text-zinc-500">Localização Privilegiada em Santa Catarina (Contate para detalhes exatos do agendamento)</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <div className="w-12 h-12 bg-zinc-50 rounded-2xl flex items-center justify-center text-emerald-800 shadow-sm border border-zinc-100 flex-shrink-0">
                       <Instagram size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-zinc-900">Instagram</h4>
                        <a href={INSTAGRAM_URL} target="_blank" className="text-emerald-700 font-medium hover:underline">@dra.nathaliavidal</a>
                     </div>
                  </div>
               </div>
            </div>
            <div className="w-full lg:w-2/3 h-[450px] rounded-[3rem] overflow-hidden shadow-2xl bg-zinc-100 border-8 border-white">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113854.76483486334!2d-48.7460395!3d-26.9060644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94df4cb432247385%3A0x62957f1549e33481!2sItaja%C3%AD%2C%20SC!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 text-zinc-500 py-20 px-6 text-center border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
             <span className="text-4xl md:text-5xl font-serif text-white italic tracking-tighter block mb-2">Nathália Vidal</span>
             <span className="text-xs font-bold uppercase tracking-[0.4em] text-emerald-600">Harmonização Facial</span>
          </div>
          
          <div className="flex justify-center gap-8 mb-12">
             <a href={INSTAGRAM_URL} target="_blank" className="hover:text-white transition-colors">
                <Instagram size={24} />
             </a>
             <a href={WHATSAPP_URL} target="_blank" className="hover:text-white transition-colors">
                <MessageSquare size={24} />
             </a>
          </div>

          <p className="text-sm mb-4">© {new Date().getFullYear()} Dra. Nathália Vidal. Todos os direitos reservados.</p>
          <p className="text-[10px] text-zinc-700 max-w-xs mx-auto">Desenvolvido com foco em alta conversão e design premium exclusivo.</p>
        </div>
      </footer>

      {/* Lightbox for Gallery */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full max-h-full">
             <img src={selectedImage} alt="Resultado Ampliado" className="w-full h-auto max-h-[90vh] object-contain rounded-lg" />
             <button 
               className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full backdrop-blur-md"
               onClick={() => setSelectedImage(null)}
             >
               <X size={24} />
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainSite;
