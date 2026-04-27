import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, Calendar, Scissors, ArrowRight, Crown, X, Instagram, CheckCircle2, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Equipe from './pages/Equipe';
import Ambiente from './pages/Ambiente';

const RazorIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 6h10" />
    <path d="M10 6v12a2 2 0 0 0 4 0V6" />
    <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
    <line x1="8" y1="9" x2="16" y2="9" />
  </svg>
);

const ChairIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 19v2" />
    <path d="M18 19v2" />
    <path d="M7 21h10" />
    <path d="M12 15v4" />
    <path d="M8 9h8a2 2 0 0 1 2 2v4H6v-4a2 2 0 0 1 2-2z" />
    <path d="M5 13H3" />
    <path d="M21 13h-2" />
    <path d="M12 9V5" />
    <path d="M9 5h6" />
  </svg>
);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [isServicesVisible, setIsServicesVisible] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  const testimonials = [
    { name: "Ricardo S.", text: "Melhor corte da cidade. Ambiente de primeira e não atrasam 1 minuto." },
    { name: "João Pedro M.", text: "O tratamento com a toalha quente na barba é impecável. Sou cliente fixo há 2 anos." },
    { name: "Fernando A.", text: "Finalmente um lugar que respeita o meu tempo. Agendei, cheguei e sentei na cadeira." },
  ];

  const faqs = [
    { q: "Preciso agendar ou posso chegar na hora?", a: "Para garantir o padrão de atendimento e que você não perca tempo esperando, trabalhamos por agendamento. Assim você chega e já é atendido no horário marcado." },
    { q: "Tem estacionamento no local?", a: "Sim, contamos com valet gratuito e vagas na porta para sua total conveniência." },
    { q: "Quais as formas de pagamento?", a: "Aceitamos todos os cartões de crédito, débito, PIX e dinheiro." },
    { q: "O que acontece se eu me atrasar?", a: "Temos uma tolerância limite de 10 minutos para não prejudicar a agenda dos próximos clientes. Após isso, pode ser necessário remarcar." }
  ];

  const services = [
    {
      title: "Corte Clássico",
      price: "R$ 80",
      desc: "Lavagem refrescante, corte sob medida na tesoura ou máquina, com finalização impecável usando pomada premium.",
    },
    {
      title: "Barba Terapia",
      price: "R$ 60",
      desc: "Ritual completo com toalha quente, massagem facial relaxante, alinhamento perfeito e hidratação com óleos.",
    },
    {
      title: "O Combo",
      price: "R$ 130",
      desc: "A experiência máxima. Transformação completa do seu visual integrando cabelo e barba com o nosso tratamento.",
    },
    {
      title: "Acabamento Elegante",
      price: "R$ 40",
      desc: "Manutenção rápida das arestas, alinhamento milimétrico de nuca e costeletas para prolongar a vida útil do corte.",
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.target === heroRef.current) {
          setIsScrolledPastHero(!entry.isIntersecting);
        }
        if (entry.target === servicesRef.current) {
          setIsServicesVisible(entry.isIntersecting);
        }
      });
    }, { threshold: 0.1 });

    if (heroRef.current) observer.observe(heroRef.current);
    if (servicesRef.current) observer.observe(servicesRef.current);
    
    // Default resets if we aren't on home page
    if (location.pathname !== '/') {
      setIsScrolledPastHero(true);
      setIsServicesVisible(false);
    } else {
      setIsScrolledPastHero(false);
    }
    
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col font-inter bg-[#0B0B0B] text-white overflow-x-hidden selection:bg-[#A4825F] selection:text-white relative">
      
      {/* GLOBAL GRAIN TEXTURE */}
      <div className="fixed inset-0 z-50 opacity-[0.03] pointer-events-none mix-blend-screen">
        <svg className="w-full h-full">
          <filter id="global-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#global-noise)" />
        </svg>
      </div>
      
      {/* BACKGROUND SCENE */}
      <motion.div 
        initial={{ y: "-100vh" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-0 overflow-hidden bg-[#050505]"
      >
        <motion.img
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.5, ease: "easeOut", delay: 0.2 }}
          src="/bg.jpeg"
          alt="Barber working on a client"
          className="w-full h-full object-cover object-[center_20%] opacity-[0.85] animate-kenburns mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/80 md:via-[#0B0B0B]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/50 to-transparent" />
        <div className="absolute inset-0 bg-[#A4825F]/5 mix-blend-overlay" />
      </motion.div>

      {/* PREMIUM DESKTOP & MOBILE HEADER */}
      <header className="fixed top-0 inset-x-0 z-[100] flex items-center justify-between px-6 lg:px-12 h-20 md:h-24 transition-all duration-300 bg-gradient-to-b from-[#050505]/80 to-transparent backdrop-blur-sm">
        <div className="flex items-center gap-3 w-1/3">
          <div className="text-[#B08968] text-[2rem] md:text-[2.5rem] font-bold flex flex-col items-center leading-none">
            <span className="font-playfair tracking-tighter">IC</span>
          </div>
          <div className="flex-col border-l border-white/20 pl-4 py-0.5 hidden sm:flex">
            <span className="text-white tracking-[0.2em] text-[12px] md:text-[14px] font-bold">IRON CUTS</span>
            <span className="text-[#B08968] tracking-[0.3em] text-[7px] md:text-[8px] uppercase font-bold mt-1">Barbershop</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <motion.nav 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hidden lg:flex justify-center w-1/3"
        >
          <ul className="flex items-center gap-10 text-[10px] font-bold tracking-[0.2em] text-gray-400">
            <li>
              <Link to="/" className={`relative py-2 group ${location.pathname === '/' ? 'text-white' : 'hover:text-white transition-colors'}`}>
                HOME
                {location.pathname === '/' && <motion.div layoutId="nav-indicator" className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#B08968]" />}
                {location.pathname !== '/' && <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#B08968] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />}
              </Link>
            </li>
            <li>
              <Link to="/equipe" className={`relative py-2 group ${location.pathname === '/equipe' ? 'text-white' : 'hover:text-white transition-colors'}`}>
                EQUIPE
                {location.pathname === '/equipe' && <motion.div layoutId="nav-indicator" className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#B08968]" />}
                {location.pathname !== '/equipe' && <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#B08968] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />}
              </Link>
            </li>
            <li>
              <Link to="/ambiente" className={`relative py-2 group ${location.pathname === '/ambiente' ? 'text-white' : 'hover:text-white transition-colors'}`}>
                AMBIENTE
                {location.pathname === '/ambiente' && <motion.div layoutId="nav-indicator" className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#B08968]" />}
                {location.pathname !== '/ambiente' && <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#B08968] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />}
              </Link>
            </li>
            <li>
              <span className="relative py-2 group cursor-pointer hover:text-white transition-colors">
                CONTATO
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#B08968] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </span>
            </li>
          </ul>
        </motion.nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center justify-end gap-6 w-1/3">
          <motion.button 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hidden lg:flex items-center gap-2 bg-[#B08968] text-white px-5 py-2.5 hover:bg-[#c4a17d] transition-all duration-300 tracking-[0.15em] text-[10px] font-bold rounded-full group shadow-[0_0_15px_rgba(176,137,104,0.3)]"
          >
            <Calendar className="w-3.5 h-3.5" />
            AGENDAR
          </motion.button>
          
          <button 
            className="lg:hidden text-white outline-none active:scale-95 transition-transform p-2 bg-transparent rounded-full" 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6 stroke-[1.5] text-[#B08968]" /> : <Menu className="w-6 h-6 stroke-[1.5]" />}
          </button>
        </div>
      </header>

      {/* LUXURY MOBILE MENU DROPDOWN */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
            className="fixed inset-0 z-[90] bg-[#050505]/98 backdrop-blur-3xl pt-24 px-8 flex flex-col lg:hidden"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none mix-blend-overlay" />
            
            <ul className="flex flex-col gap-6 text-[32px] font-oswald uppercase tracking-tight text-white/50 items-center justify-center flex-grow">
              <motion.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <Link to="/" onClick={closeMenu} className={`relative group flex items-center gap-4 ${location.pathname === '/' ? 'text-white' : 'hover:text-white transition-colors'}`}>
                  {location.pathname === '/' && <span className="w-2 h-2 rounded-full bg-[#B08968]" />}
                  HOME
                </Link>
              </motion.li>
              <motion.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Link to="/equipe" onClick={closeMenu} className={`relative group flex items-center gap-4 ${location.pathname === '/equipe' ? 'text-white' : 'hover:text-white transition-colors'}`}>
                  {location.pathname === '/equipe' && <span className="w-2 h-2 rounded-full bg-[#B08968]" />}
                  EQUIPE
                </Link>
              </motion.li>
              <motion.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Link to="/ambiente" onClick={closeMenu} className={`relative group flex items-center gap-4 ${location.pathname === '/ambiente' ? 'text-white' : 'hover:text-white transition-colors'}`}>
                  {location.pathname === '/ambiente' && <span className="w-2 h-2 rounded-full bg-[#B08968]" />}
                  AMBIENTE
                </Link>
              </motion.li>
              <motion.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <span onClick={closeMenu} className={`relative group flex items-center gap-4 cursor-pointer hover:text-white transition-colors`}>
                  CONTATO
                </span>
              </motion.li>
            </ul>

            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.5 }}
              className="pb-12 w-full flex flex-col items-center gap-6"
            >
              <button className="w-full max-w-[280px] flex items-center justify-center gap-3 bg-[#B08968] text-white px-6 py-4 rounded-full tracking-[0.2em] text-[12px] font-bold active:scale-95 transition-transform shadow-[0_0_20px_rgba(176,137,104,0.3)]">
                <Calendar className="w-4 h-4" />
                AGENDAR HORÁRIO
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={
            <motion.div
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col flex-grow relative z-10"
            >
              {/* MAIN HERO CONTENT */}
      <main ref={heroRef} className="relative z-10 flex-grow flex items-end lg:items-center w-full max-w-[1400px] mx-auto px-6 lg:px-16 xl:px-24 pb-32 lg:pb-20 pt-32 lg:pt-48 xl:pt-56">
        
        <div className="max-w-3xl lg:max-w-4xl w-full">
          {/* Overline */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex items-center gap-4 text-[#A4825F] tracking-[0.25em] text-[10px] md:text-[11px] font-bold mb-4 mt-8"
          >
            <span className="uppercase [font-family:system-ui]">Estilo é mais que aparência</span>
            <span className="w-16 h-[1px] bg-[#A4825F]"></span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col text-left mb-6 origin-left"
          >
            <span className="font-playfair text-[#D4B996] text-[42px] md:text-[62px] italic font-normal tracking-wide capitalize leading-none z-10 drop-shadow-lg mb-2">
              Sua melhor
            </span>
            <span className="font-oswald text-[60px] md:text-[80px] lg:text-[100px] font-bold uppercase tracking-tighter scale-y-[1.05] origin-left leading-[1.05] md:leading-[1]">
              <span className="text-outline text-transparent opacity-80 mix-blend-plus-lighter">VERSÃO. </span><br className="md:hidden" />
              <span className="text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">TODOS OS DIAS.</span>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="font-inter text-gray-300 text-[14px] max-w-[420px] leading-relaxed mb-12"
          >
            Corte preciso, atendimento personalizado e um ambiente feito para quem valoriza qualidade e presença.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="hidden md:flex flex-col sm:flex-row items-stretch sm:items-center gap-5 mt-4"
          >
            <button className="flex items-center justify-center gap-3 bg-[#B08968] text-white px-8 py-4 font-bold tracking-[0.15em] text-[11px] hover:bg-[#c4a17d] transition-colors min-w-[220px]">
              <Scissors className="w-4 h-4" />
              AGENDAR HORÁRIO
            </button>
            <button className="flex items-center justify-center gap-3 border border-white/20 text-white px-8 py-4 font-bold tracking-[0.15em] text-[11px] hover:bg-white/10 transition-colors min-w-[220px]">
              NOSSOS SERVIÇOS <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* STAMP BADGE (Desktop Only) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
          className="hidden lg:flex absolute right-16 xl:right-32 top-1/2 -translate-y-[40%] pointer-events-none z-20 items-center justify-center w-[190px] h-[190px]"
        >
          {/* Glass background & static styling */}
          <div className="absolute inset-2 bg-black/20 backdrop-blur-sm border border-white/5 rounded-full shadow-[0_0_40px_rgba(0,0,0,0.5)]"></div>
          <div className="absolute inset-8 border border-dashed border-[#B08968]/30 rounded-full"></div>
          
          {/* Spinning text on path */}
          <svg viewBox="0 0 160 160" className="absolute w-[190px] h-[190px] animate-[spin_15s_linear_infinite] opacity-60">
            <defs>
              <path id="circlePath" d="M 80, 80 m -64, 0 a 64,64 0 1,1 128,0 a 64,64 0 1,1 -128,0" />
            </defs>
            <text fill="#ffffff" className="font-inter text-[10px] uppercase tracking-[0.35em] font-medium">
              <textPath href="#circlePath" startOffset="50%" textAnchor="middle">
                Tradição • Estilo • Atitude •
              </textPath>
            </text>
          </svg>

          {/* Static Inner text content */}
          <div className="relative flex flex-col items-center justify-center pt-1">
            <span className="text-[#ffffff] font-playfair text-[2.25rem] font-bold leading-none translate-x-[2px] opacity-90">IC</span>
            <span className="text-[#B08968] font-inter text-[7.5px] tracking-[0.25em] font-bold uppercase mt-1">Desde 2015</span>
          </div>
        </motion.div>

      </main>

      {/* BOTTOM INFO BAR */}
      <footer className="block relative z-20 border-t border-white/10 bg-[#0B0B0B]/90 backdrop-blur-md overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#B08968]/5 to-transparent pointer-events-none"></div>

        <div className="max-w-[1400px] mx-auto py-8 md:py-10 relative z-10">
          <div className="flex justify-between items-center px-4 md:px-0 flex-wrap gap-y-6">
            
            {/* ITEM 1 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="flex-1 min-w-[30%] flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 group cursor-default"
            >
              <Crown className="w-5 h-5 md:w-6 md:h-6 text-[#B08968] opacity-90 transition-transform group-hover:-translate-y-1" strokeWidth={1.5} />
              <div className="flex flex-col text-center md:text-left">
                <h3 className="text-[#F4F4F4] font-bold text-[9px] md:text-[10px] tracking-widest mb-0.5 leading-[1.25]">ATENDIMENTO<br className="hidden md:block"/> <span className="hidden md:inline">PERSONALIZADO</span></h3>
                <p className="hidden md:block text-gray-500 text-[10px]">Focado em você.</p>
              </div>
            </motion.div>

            {/* DIVIDER 1 */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="w-[1px] h-8 bg-white/10 mx-2 md:mx-0 hidden md:block"
            ></motion.div>

            {/* ITEM 2 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="flex-1 min-w-[30%] flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 group cursor-default"
            >
              <RazorIcon className="w-5 h-5 md:w-6 md:h-6 text-[#B08968] opacity-90 transition-transform group-hover:-translate-y-1" />
              <div className="flex flex-col text-center md:text-left">
                <h3 className="text-[#F4F4F4] font-bold text-[9px] md:text-[10px] tracking-widest mb-0.5 leading-[1.25]">PRODUTOS<br className="hidden md:block"/> <span className="hidden md:inline">PREMIUM</span></h3>
                <p className="hidden md:block text-gray-500 text-[10px]">Qualidade que se sente.</p>
              </div>
            </motion.div>

            {/* DIVIDER 2 */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="w-[1px] h-8 bg-white/10 mx-2 md:mx-0 hidden md:block"
            ></motion.div>

            {/* ITEM 3 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="flex-1 min-w-[30%] flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 group cursor-default"
            >
              <ChairIcon className="w-5 h-5 md:w-6 md:h-6 text-[#B08968] opacity-90 transition-transform group-hover:-translate-y-1" />
              <div className="flex flex-col text-center md:text-left">
                <h3 className="text-[#F4F4F4] font-bold text-[9px] md:text-[10px] tracking-widest mb-0.5 leading-[1.25]">AMBIENTE<br className="hidden md:block"/> <span className="hidden md:inline">EXCLUSIVO</span></h3>
                <p className="hidden md:block text-gray-500 text-[10px]">Conforto e respeito.</p>
              </div>
            </motion.div>

          </div>
        </div>
      </footer>

      {/* GALLERY / HAIR CUTS SECTION */}
      <section className="relative z-10 bg-[#0B0B0B] py-24 md:py-36 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-16 xl:px-24">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-6">
            <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="font-oswald text-[40px] md:text-[60px] font-bold uppercase tracking-tighter text-[#B08968] leading-none scale-y-[1.05] origin-left"
            >
              RESULTADOS
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="font-inter text-gray-400 text-[12px] md:text-[14px] max-w-[300px] leading-relaxed"
            >
              Tradição aliada às últimas tendências. Cada corte é uma assinatura de estilo.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            
            {/* Gallery Item 1 */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="lg:mt-16 flex flex-col gap-4 group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/5] bg-neutral-900 border border-white/5">
                <motion.img initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                  src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop" 
                  alt="Resultado" 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700"
                />
              </div>
            </motion.div>

            {/* Gallery Item 2 */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="md:mt-24 lg:mt-0 flex flex-col gap-4 group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[3/4] bg-neutral-900 border border-white/5">
                <motion.img initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                  src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop" 
                  alt="Resultado" 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700"
                />
              </div>
            </motion.div>

            {/* Gallery Item 3 */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="md:col-span-2 lg:col-span-1 lg:mt-32 flex flex-col gap-4 group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/5] md:aspect-square lg:aspect-[4/5] bg-neutral-900 border border-white/5">
                <motion.img initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                  src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop" 
                  alt="Resultado" 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700 object-top"
                />
              </div>
            </motion.div>

          </div>

          {/* Social Proof CTA */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center mt-20 md:mt-32"
          >
            <p className="font-playfair italic text-[#B08968] text-[18px] md:text-[22px] mb-6 text-center">
              Acompanhe nossa arte no Instagram
            </p>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center gap-4 px-10 py-5 w-full sm:w-auto rounded-full border border-white/10 bg-white/5 overflow-hidden transition-all duration-500 hover:border-[#B08968]/50 hover:shadow-[0_0_40px_-10px_rgba(176,137,104,0.4)] hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#B08968]/0 via-[#B08968]/10 to-[#B08968]/0 opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-0 transition-all duration-700 ease-out" />
              <Instagram className="w-5 h-5 text-white group-hover:text-[#B08968] group-hover:scale-110 transition-all duration-500 relative z-10" />
              <span className="font-bold tracking-[0.15em] text-[12px] text-white relative z-10 group-hover:text-white transition-colors">
                VER MAIS NO INSTAGRAM
              </span>
              <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-[#B08968] group-hover:translate-x-1.5 transition-all duration-500 relative z-10" />
            </a>
          </motion.div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section ref={servicesRef} className="relative z-20 bg-[#080808] py-24 md:py-36 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-16 xl:px-24">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-20 gap-6">
            <h2 className="font-oswald text-[40px] md:text-[60px] font-bold uppercase tracking-tighter text-[#B08968] leading-none scale-y-[1.05] origin-left">
              SERVIÇOS
            </h2>
            <p className="font-inter text-gray-400 text-[12px] md:text-[14px] max-w-[320px] leading-relaxed">
              Mais do que um serviço, um momento dedicado a alinhar sua melhor versão. Escolha a sua experiência.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="group flex flex-col p-8 md:p-10 bg-[#0B0B0B] border border-white/5 hover:border-[#B08968]/30 transition-all duration-500 rounded-xl relative overflow-hidden"
              >
                {/* Subtle Hover Gradient Base */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#B08968]/0 via-[#B08968]/0 to-[#B08968]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4 relative z-10">
                  <h3 className="font-oswald text-[24px] md:text-[28px] uppercase tracking-wide text-white group-hover:text-[#B08968] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <span className="font-playfair italic text-[#D4B996] text-[20px] md:text-[24px]">
                    {service.price}
                  </span>
                </div>
                
                <p className="font-inter text-gray-400 text-[13px] md:text-[14px] leading-relaxed mb-8 relative z-10 flex-grow">
                  {service.desc}
                </p>

                <a
                  href={`https://wa.me/5511999999999?text=${encodeURIComponent(`Olá, Iron Cuts! Gostaria de agendar o serviço: ${service.title}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full pb-4 border-b border-white/10 group-hover:border-[#B08968]/50 transition-colors relative z-10"
                >
                  <span className="flex items-center gap-2 text-white font-bold tracking-[0.2em] text-[10px] md:text-[11px] uppercase">
                    <CheckCircle2 className="w-4 h-4 text-[#B08968]" />
                    Agendar Horário
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#B08968] group-hover:-translate-y-1 transition-all duration-300">
                    <ArrowRight className="w-4 h-4 text-white group-hover:text-white" />
                  </div>
                </a>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* THE STANDARD / CONFIDENCE SECTION */}
      <section className="relative z-20 bg-[#000000] py-24 md:py-32 border-t border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-16 xl:px-24">
          <div className="flex flex-col md:flex-row gap-16 md:gap-20">
            
            {/* Direct Title */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="w-full md:w-1/3 flex flex-col"
            >
              <h2 className="font-oswald text-[36px] md:text-[50px] font-bold uppercase tracking-tighter text-white leading-[1.05] scale-y-[1.05] origin-left mb-6">
                O PADRÃO <br/> <span className="text-[#B08968]">IRON CUTS</span>
              </h2>
              <p className="font-inter text-gray-400 text-[13px] md:text-[14px] leading-relaxed">
                Sem enrolação e sem espaço para erro. Você agenda seu horário, e nós entregamos um corte afiado. O básico bem feito com o mais alto nível técnico da cidade.
              </p>
            </motion.div>

            {/* Features layout */}
            <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
              
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="flex flex-col gap-3 group"
              >
                <div className="flex items-center gap-4 border-b border-white/10 pb-3 mb-2 group-hover:border-[#B08968]/50 transition-colors duration-300">
                  <span className="font-playfair italic text-[#B08968] text-[20px]">01</span>
                  <span className="font-oswald text-[18px] text-white tracking-widest uppercase font-bold">Técnica e Precisão</span>
                </div>
                <p className="font-inter text-gray-400 text-[13px] leading-relaxed">
                  Não existem cortes genéricos. Analisamos a geometria do seu rosto e o caimento do seu cabelo antes de ligar a máquina.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="flex flex-col gap-3 group"
              >
                <div className="flex items-center gap-4 border-b border-white/10 pb-3 mb-2 group-hover:border-[#B08968]/50 transition-colors duration-300">
                  <span className="font-playfair italic text-[#B08968] text-[20px]">02</span>
                  <span className="font-oswald text-[18px] text-white tracking-widest uppercase font-bold">Pontualidade</span>
                </div>
                <p className="font-inter text-gray-400 text-[13px] leading-relaxed">
                  Seu tempo é dinheiro. Trabalhamos com agenda rigorosa. Seu horário está marcado, sua cadeira estará pronta e esperando por você.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="flex flex-col gap-3 group"
              >
                <div className="flex items-center gap-4 border-b border-white/10 pb-3 mb-2 group-hover:border-[#B08968]/50 transition-colors duration-300">
                  <span className="font-playfair italic text-[#B08968] text-[20px]">03</span>
                  <span className="font-oswald text-[18px] text-white tracking-widest uppercase font-bold">Respeito e Foco</span>
                </div>
                <p className="font-inter text-gray-400 text-[13px] leading-relaxed">
                  Um ambiente livre de distrações feito para homens. Focamos no que importa: garantir que você saia com postura de dono.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="flex flex-col gap-3 group"
              >
                <div className="flex items-center gap-4 border-b border-white/10 pb-3 mb-2 group-hover:border-[#B08968]/50 transition-colors duration-300">
                  <span className="font-playfair italic text-[#B08968] text-[20px]">04</span>
                  <span className="font-oswald text-[18px] text-white tracking-widest uppercase font-bold">Material Premium</span>
                </div>
                <p className="font-inter text-gray-400 text-[13px] leading-relaxed">
                  Não poupamos orçamento no que encosta na nossa clientela. Selecionamos o melhor arsenal de pomadas, lâminas e máquinas.
                </p>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF SECTION */}
      <section className="relative z-20 bg-[#080808] py-24 md:py-32 border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-16 xl:px-24">
          <div className="text-center mb-16 md:mb-20">
            <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="font-oswald text-[32px] md:text-[44px] font-bold uppercase tracking-tighter text-white leading-none scale-y-[1.05]"
            >
              O QUE <span className="text-[#B08968]">DIZEM</span>
            </motion.h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test, i) => (
              <div 
                key={i}
                className="bg-[#0B0B0B] border border-white/5 p-8 flex flex-col gap-6"
              >
                <div className="flex gap-1 text-[#B08968]">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-playfair italic text-white/80 text-[16px] leading-relaxed flex-grow">
                  "{test.text}"
                </p>
                <div className="border-t border-white/10 pt-4 mt-2">
                  <span className="font-oswald uppercase tracking-widest text-[#B08968] text-[14px]">{test.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US / HISTORY SECTION */}
      <section className="relative z-20 bg-[#0B0B0B] py-24 md:py-36 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-16 xl:px-24">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            
            {/* Image Box */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2 relative aspect-[4/5] sm:aspect-video lg:aspect-[4/5] bg-neutral-900 border border-white/5 overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop" 
                alt="Nosso Espaço" 
                className="w-full h-full object-cover opacity-90"
              />
            </motion.div>

            {/* Text Content */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2 flex flex-col justify-center"
            >
              <h2 className="font-oswald text-[40px] md:text-[60px] font-bold uppercase tracking-tighter text-white leading-none scale-y-[1.05] origin-left mb-8">
                SOBRE <span className="text-[#B08968]">NÓS</span>
              </h2>
              <div className="flex flex-col gap-6 text-gray-400 font-inter text-[14px] md:text-[15px] leading-relaxed">
                <p>
                  A Iron Cuts é um espaço criado para homens que valorizam a excelência. Unimos a precisão técnica com um ambiente moderno e um atendimento verdadeiramente premium.
                </p>
                <p>
                  Nosso objetivo é entender o seu estilo e entregar um resultado impecável. Cada detalhe, do ambiente ao acabamento, foi pensado para oferecer a melhor experiência possível.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="relative z-20 bg-[#050505] py-24 md:py-32 border-t border-white/5">
        <div className="max-w-[800px] mx-auto px-6 lg:px-16">
          <div className="text-center mb-16">
            <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="font-oswald text-[32px] md:text-[44px] font-bold uppercase tracking-tighter text-white leading-none scale-y-[1.05]"
            >
              PERGUNTAS <span className="text-[#B08968]">FREQUENTES</span>
            </motion.h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div 
                key={i}
                className="bg-[#0B0B0B] border border-white/10 overflow-hidden"
              >
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
                >
                  <span className="font-oswald uppercase tracking-wide text-white text-[15px] pr-4 group-hover:text-[#B08968] transition-colors">
                    {faq.q}
                  </span>
                  <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors">
                    {activeFaq === i ? (
                      <ChevronUp className="w-4 h-4 text-[#B08968]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <div className="p-6 pt-0 font-inter text-[13px] md:text-[14px] text-gray-400 leading-relaxed max-w-[90%]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL FOOTER / CONTACT SECTION */}
            </motion.div>
          } />
          <Route path="/equipe" element={<Equipe />} />
          <Route path="/ambiente" element={<Ambiente />} />
        </Routes>
      </AnimatePresence>

      <footer className="relative z-20 bg-[#050505] py-20 border-t border-white/5 overflow-hidden pb-32 md:pb-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-16 xl:px-24 flex flex-col items-center justify-center text-center">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="font-playfair text-[#F4F4F4] text-[36px] md:text-[56px] font-bold mb-2"
          >
            Iron Cuts
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="font-inter text-[#B08968] text-[10px] md:text-[12px] uppercase tracking-[0.3em] font-medium mb-12"
          >
            Estilo que marca presença.
          </motion.p>
          
          <div className="flex flex-col md:flex-row gap-10 md:gap-20 text-[11px] md:text-[12px] text-gray-500 font-inter tracking-widest uppercase">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="flex flex-col gap-3 group"
            >
              <span className="text-white font-bold group-hover:text-[#B08968] transition-colors duration-300">Endereço</span>
              <span className="leading-relaxed">Rua Oscar Freire, 1234<br/>São Paulo, SP</span>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="flex flex-col gap-3 group border-t md:border-t-0 md:border-l border-white/10 pt-10 md:pt-0 md:pl-20"
            >
              <span className="text-white font-bold group-hover:text-[#B08968] transition-colors duration-300">Horários</span>
              <span className="leading-relaxed">Ter - Sáb: 09h às 20h<br/>Dom - Seg: Fechado</span>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="flex flex-col gap-3 group border-t md:border-t-0 md:border-l border-white/10 pt-10 md:pt-0 md:pl-20"
            >
              <span className="text-white font-bold group-hover:text-[#B08968] transition-colors duration-300">Contato</span>
              <span className="leading-relaxed">(11) 99999-9999<br/>contato@ironcuts.com</span>
            </motion.div>
          </div>
          
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="w-full max-w-4xl max-w-full h-[1px] bg-white/5 my-12" 
          />
          
          <div className="flex flex-col md:flex-row justify-between w-full max-w-4xl items-center gap-6 text-[9px] md:text-[10px] text-gray-600 uppercase tracking-widest">
            <span>© 2026 Iron Cuts Barbershop.</span>
            <a href="#" className="hover:text-white transition-colors duration-300">Termos & Privacidade</a>
          </div>
        </div>
      </footer>

      {/* MOBILE FLOATING ACTION BAR (FAB) */}
      <motion.div
        animate={{ y: isServicesVisible ? 100 : 0, opacity: isServicesVisible ? 0 : 1 }}
        className="md:hidden fixed bottom-6 left-0 right-0 z-[60] px-6 pointer-events-none flex"
        style={{ justifyContent: isScrolledPastHero ? 'flex-end' : 'center' }}
      >
        <motion.button 
          layout
          initial={false}
          animate={{
            width: isScrolledPastHero ? 56 : '100%',
            height: isScrolledPastHero ? 56 : 'auto',
            borderRadius: isScrolledPastHero ? 28 : 24,
            padding: isScrolledPastHero ? 0 : 8,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 30
          }}
          className={`pointer-events-auto flex items-center bg-black/40 backdrop-blur-2xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.8)] outline-none overflow-hidden ${
             isScrolledPastHero ? 'justify-center cursor-pointer max-w-[56px] ml-auto' : 'justify-between max-w-[400px] cursor-pointer'
          } active:scale-95 group`}
        >
          <AnimatePresence mode="wait">
            {!isScrolledPastHero && (
              <motion.div
                key="expanded-content"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, transition: { duration: 0.1 } }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-3 pl-3 shrink-0"
              >
                <div className="w-10 h-10 rounded-full bg-[#B08968]/20 flex items-center justify-center border border-[#B08968]/30">
                  <Scissors className="w-4 h-4 text-[#B08968]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-white text-[11px] font-bold tracking-[0.15em] uppercase leading-none mb-1">Agendar Horário</span>
                  <span className="text-gray-400 text-[9px] uppercase tracking-[0.15em] leading-none">Garante seu estilo</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div 
            layout
            className={`flex items-center justify-center text-white shrink-0 ${
              isScrolledPastHero 
                ? 'bg-[#B08968] w-full h-full rounded-full hover:bg-[#c4a17d] transition-colors absolute inset-0' 
                : 'bg-[#B08968] w-10 h-10 rounded-full mr-1 shadow-[0_0_15px_rgba(176,137,104,0.4)] group-hover:bg-[#c4a17d] transition-colors'
            }`}
          >
            {isScrolledPastHero ? <Calendar className="w-6 h-6" /> : <ArrowRight className="w-5 h-5" />}
          </motion.div>
        </motion.button>
      </motion.div>
    </div>
  );
}
