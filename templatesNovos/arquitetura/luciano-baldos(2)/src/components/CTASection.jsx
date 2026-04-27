import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section className="relative py-48 md:py-72 overflow-hidden bg-primary flex items-center justify-center transition-colors duration-700">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(106,153,78,0.8)_0%,_transparent_70%)] z-0"></div>
        <div className="absolute inset-0 blueprint-grid opacity-[0.15]"></div>
        <div className="absolute inset-0 topo-lines opacity-10"></div>
        <div className="absolute top-12 left-12 border-l border-t border-white/30 w-32 h-32 pointer-events-none opacity-20"></div>
        <div className="absolute bottom-12 right-12 border-r border-b border-white/30 w-32 h-32 pointer-events-none opacity-20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,_rgba(255,255,255,0.15)_0%,_transparent_60%)] rounded-full blur-[120px] pointer-events-none"></div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-10 px-6">
        <motion.h2
          className="text-outline-dark text-[18vw] md:text-[22vw] font-headline font-black uppercase leading-none text-center tracking-tighter whitespace-nowrap overflow-hidden"
          style={{ WebkitTextStroke: '1px rgba(0, 0, 0, 0.15)' }}
          initial={{ opacity: 0.02, scale: 0.95 }}
          whileInView={{ opacity: 0.1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          CONVERSAR
        </motion.h2>
      </div>
      <div className="relative z-20 flex flex-col items-center text-center px-6 w-full max-w-screen-2xl mx-auto">
        <motion.div
          className="flex items-center gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="w-16 h-[1px] bg-white"></span>
          <span className="text-white text-[10px] md:text-xs font-bold tracking-[0.6em] uppercase">Contato</span>
          <span className="w-16 h-[1px] bg-white"></span>
        </motion.div>
        <motion.h3
          className="text-6xl md:text-[8vw] text-white font-headline font-black tracking-tighter uppercase mb-16 leading-[1] w-full text-center drop-shadow-[0_10px_20px_rgba(0,0,0,0.2)]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          VAMOS INICIAR <br /> UM <br /> PROJETO?
        </motion.h3>
        <motion.p
          className="text-white/80 text-base md:text-xl font-light max-w-2xl mb-20 leading-relaxed font-medium drop-shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          Entre em contato conosco para criar um espaço excepcional que reflita sua personalidade e proporcione o conforto que você merece.
        </motion.p>
        <motion.button
          className="group relative inline-flex items-center justify-center bg-[#1a1510] text-white px-20 py-10 text-[11px] font-black font-headline uppercase tracking-[0.5em] hover:bg-black transition-all duration-500 shadow-3xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="relative z-10 flex items-center gap-4">
            INICIAR PROJETO
            <span className="material-symbols-outlined text-xl group-hover:translate-x-3 transition-transform text-primary">arrow_forward</span>
          </span>
        </motion.button>
        <div className="mt-24 grid grid-cols-2 md:flex gap-16 md:gap-24">
        </div>
      </div>
    </section>
  );
}
