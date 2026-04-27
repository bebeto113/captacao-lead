import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import bgHero from '../assets/bg-hero.webp';

export default function HeroSection() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const imageWidth = useTransform(scrollYProgress, [0, 0.5], ["100%", "85%"]);
  const imageHeight = useTransform(scrollYProgress, [0, 0.5], ["10vh", "80vh"]);
  const imageBottom = useTransform(scrollYProgress, [0, 0.5], ["0vh", "10vh"]);

  const textOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.25], ["0px", "-50px"]);

  return (
    <section ref={containerRef} className="relative h-[200vh] w-full bg-[#e8e4dc]">
      <div className="sticky top-0 h-[100svh] w-full flex flex-col overflow-hidden pt-32 md:pt-40 pb-0">
        {/* Top Content Area */}
        <motion.div 
          className="flex-1 flex flex-col justify-center px-6 md:px-12 max-w-[1920px] mx-auto w-full relative z-10"
          style={{ opacity: textOpacity, y: textY }}
        >
          
          {/* Headline & Small Image Container */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-start relative w-full">
            
            {/* Headline */}
            <motion.h1 
              className="text-[#2c241b] font-serif text-[13vw] md:text-[11vw] leading-[0.85] tracking-tighter w-full"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.2, 0.65, 0.3, 0.9] }}
            >
              <span className="block">Arquitetura</span>
              <span className="block flex items-center">
                <span className="italic font-light pr-2 md:pr-6">que</span>
                <span className="inline-block flex-1 max-w-[40px] md:max-w-[200px] h-[2px] md:h-[3px] bg-[#2c241b] align-middle mx-2 md:mx-6 opacity-80"></span>
                <span>Transforma</span>
              </span>
            </motion.h1>

          </div>

          {/* Bottom Labels */}
          <motion.div 
            className="absolute bottom-2 left-0 w-full px-6 md:static md:px-0 flex justify-between items-center mt-12 md:mt-24 mb-4 text-[#2c241b] text-[8px] md:text-[11px] tracking-widest uppercase font-medium opacity-80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <span className="text-center md:text-left">Luciano Baldos</span>
            <span className="inline-block flex-1 max-w-[30px] md:max-w-[200px] h-[1px] md:h-[3px] bg-[#2c241b] align-middle mx-2 md:mx-6 opacity-80"></span>
            <span className="text-center md:text-right">Projetos Exclusivos</span>
          </motion.div>
        </motion.div>

        {/* Placeholder to keep flex layout identical to before */}
        <div className="h-[15vh] md:h-[20vh] shrink-0 w-full pointer-events-none" />

        {/* Large Bottom Image */}
        <motion.div 
          className="absolute left-1/2 -translate-x-1/2 z-20"
          style={{ 
            width: imageWidth,
            height: imageHeight,
            bottom: imageBottom
          }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.2, 0.65, 0.3, 0.9] }}
        >
          <img src={bgHero} alt="Arquitetura" className="w-full h-full object-cover object-center" />
        </motion.div>
      </div>
    </section>
  );
}