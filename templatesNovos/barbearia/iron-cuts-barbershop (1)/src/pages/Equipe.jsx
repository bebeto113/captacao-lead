import React from 'react';
import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

export default function Equipe() {
  const team = [
    {
      name: "Arthur 'Navalha' Silva",
      role: "Mestre Barbeiro & Fundador",
      desc: "Com mais de 15 anos de experiência, Arthur é a alma da Iron Cuts. Especialista em cortes clássicos executivos e técnicas antigas de barboterapia. Seu foco é no detalhe que constrói a postura.",
      image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Rafael Costa",
      role: "Especialista em Textura & Fade",
      desc: "A precisão matemática em forma de corte. Rafael domina todas as técnicas de transição (fade) e texturização em cabelos médios a curtos. Sem espaço para erros.",
      image: "https://images.unsplash.com/photo-1593702288056-ccdeee1e467d?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Daniel 'Barba' Martins",
      role: "Especialista em Visagismo Facial",
      desc: "Seu rosto dita a regra, o Daniel executa. Referência em design de barba, alinhamento e tratamentos com toalha quente e finalizações premium.",
      image: "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      transition={{ duration: 0.6 }}
      className="w-full flex flex-col pt-32 pb-24 md:pt-48 md:pb-36 z-20 relative"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 xl:px-24 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <h1 className="font-oswald text-[40px] md:text-[60px] lg:text-[80px] font-bold uppercase tracking-tighter text-white leading-none scale-y-[1.05] mb-6">
            NOSSA <span className="text-[#B08968]">EQUIPE</span>
          </h1>
          <p className="font-inter text-gray-400 text-[14px] md:text-[16px] max-w-[600px] mx-auto leading-relaxed">
            Não contratamos barbeiros, forjamos especialistas. Conheça as mãos por trás do seu próximo grande visual.
          </p>
        </motion.div>

        <div className="flex flex-col gap-16 md:gap-32">
          {team.map((member, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-16`}
            >
              {/* Photo */}
              <div className="w-full md:w-1/2 aspect-square md:aspect-[4/5] bg-neutral-900 border border-white/5 overflow-hidden filter grayscale hover:grayscale-0 transition-all duration-700">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover opacity-90 scale-100 hover:scale-105 transition-transform duration-1000"
                />
              </div>

              {/* Text */}
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h2 className="font-oswald text-[32px] md:text-[48px] uppercase font-bold tracking-tight text-white mb-2 leading-none">
                  {member.name}
                </h2>
                <h3 className="font-playfair italic text-[#B08968] text-[20px] mb-6">
                  {member.role}
                </h3>
                <p className="font-inter text-gray-400 text-[14px] md:text-[15px] leading-relaxed mb-8 max-w-[500px]">
                  {member.desc}
                </p>
                <div className="flex items-center gap-4">
                  <span className="font-inter uppercase tracking-[0.2em] text-[10px] text-white/50 font-bold border border-white/10 px-4 py-2 hover:border-[#B08968] hover:text-[#B08968] transition-colors cursor-pointer flex items-center gap-2">
                    <Instagram className="w-3 h-3" /> Instagram
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
