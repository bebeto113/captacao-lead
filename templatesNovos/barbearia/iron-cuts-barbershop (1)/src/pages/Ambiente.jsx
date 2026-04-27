import React from 'react';
import { motion } from 'motion/react';

export default function Ambiente() {
  const images = [
    "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1582095815610-8b1b26c6d059?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560067645-667cb447476e?q=80&w=1200&auto=format&fit=crop"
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
            O NOSSO <span className="text-[#B08968]">ESPAÇO</span>
          </h1>
          <p className="font-inter text-gray-400 text-[14px] md:text-[16px] max-w-[600px] mx-auto leading-relaxed">
            Um ambiente acolhedor e moderno, cuidadosamente projetado para o seu máximo conforto. Sinta-se à vontade, estamos de portas abertas para te receber!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full aspect-[4/3] md:aspect-square bg-neutral-900 border border-white/5 overflow-hidden group"
          >
            <img src={images[0]} alt="Ambiente 1" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full aspect-[4/3] md:aspect-square bg-neutral-900 border border-white/5 overflow-hidden group"
          >
            <img src={images[1]} alt="Ambiente 2" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full aspect-[4/3] md:aspect-square bg-neutral-900 border border-white/5 overflow-hidden group md:col-span-2 md:aspect-[21/9]"
          >
            <img src={images[2]} alt="Ambiente 3" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 object-center" />
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 md:mt-32 max-w-[800px] mx-auto text-center"
        >
          <h2 className="font-playfair italic text-[#B08968] text-[24px] md:text-[32px] mb-8">
            Estamos te esperando.
          </h2>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 font-oswald text-white/60 tracking-widest text-[12px] uppercase">
            <span>Cadeira de Couro Vintage</span>
            <span className="hidden md:inline">•</span>
            <span>Climatização Premium</span>
            <span className="hidden md:inline">•</span>
            <span>Máquina de Café Espresso</span>
            <span className="hidden md:inline">•</span>
            <span>Som Ambiente Minimalista</span>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
