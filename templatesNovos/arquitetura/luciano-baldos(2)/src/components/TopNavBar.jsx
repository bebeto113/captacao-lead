import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

export default function TopNavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <>
    <motion.nav
      className={`fixed top-0 w-full z-50 flex justify-end md:justify-around items-center px-6 md:px-12 transition-all duration-500 max-w-[1920px] mx-auto left-0 right-0 mix-blend-difference ${scrolled ? 'py-4 md:py-6' : 'py-8 md:py-10'}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <div className="flex-1 md:flex-none text-white font-serif text-2xl tracking-widest uppercase">LB</div>
      <div className="hidden md:flex gap-8">
        <a className="font-['Plus_Jakarta_Sans'] uppercase tracking-[0.2em] text-[9px] font-bold text-white/80 border-b-2 border-primary pb-1 transition-all duration-300" href="#servicos">Serviços</a>
        <a className="font-['Plus_Jakarta_Sans'] uppercase tracking-[0.2em] text-[9px] font-bold text-white/60 hover:text-white transition-colors" href="#portfolio">Portfolio</a>
        <a className="font-['Plus_Jakarta_Sans'] uppercase tracking-[0.2em] text-[9px] font-bold text-white/60 hover:text-white transition-colors" href="#sobre">Sobre nós</a>
        <a className="font-['Plus_Jakarta_Sans'] uppercase tracking-[0.2em] text-[9px] font-bold text-white/60 hover:text-white transition-colors" href="#metodo">Método</a>
        <a className="font-['Plus_Jakarta_Sans'] uppercase tracking-[0.2em] text-[9px] font-bold text-white/60 hover:text-white transition-colors" href="#contato">Contato</a>
      </div>
      <button className="border border-white/60 text-white px-6 py-2 text-[9px] font-bold font-['Plus_Jakarta_Sans'] uppercase tracking-[0.2em] hover:border-white transition-all duration-300 active:opacity-80">Contato</button>
      <button className="ml-4 md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
        <motion.span
          animate={menuOpen ? { rotate: 90 } : { rotate: 0 }}
          transition={{ duration: 0.3 }}
          className="material-symbols-outlined inline-block"
        >
          {menuOpen ? 'close' : 'menu'}
        </motion.span>
      </button>
    </motion.nav>

    <AnimatePresence>
      {menuOpen && (
        <motion.div
          className="fixed inset-0 z-40 bg-[#2c241b]/95 flex flex-col items-center justify-center gap-8 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {[
            { label: 'Serviços', href: '#servicos' },
            { label: 'Portfolio', href: '#portfolio' },
            { label: 'Sobre nós', href: '#sobre' },
            { label: 'Método', href: '#metodo' },
            { label: 'Contato', href: '#contato' },
          ].map((link, i) => (
            <motion.a
              key={link.label}
              className="font-['Plus_Jakarta_Sans'] uppercase tracking-[0.2em] text-xl font-bold text-white/80 hover:text-white transition-colors"
              href={link.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </motion.a>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
