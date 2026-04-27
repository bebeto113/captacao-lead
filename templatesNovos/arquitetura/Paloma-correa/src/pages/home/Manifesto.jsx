import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Manifesto = () => {
    const sectionRef = useRef(null);
    const gridRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(gridRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                },
                y: -100,
                ease: "none"
            });
        });
        return () => ctx.revert();
    }, []);

    const textReveal = {
        initial: { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0, x: -20 },
        whileInView: {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            x: 0,
            transition: { duration: 1.5, ease: [0.19, 1, 0.22, 1] }
        }
    };

    const lineGrow = {
        initial: { height: 0 },
        whileInView: {
            height: "60px",
            transition: { duration: 1, ease: "circOut" }
        }
    };

    return (
        <section ref={sectionRef} className="relative min-h-screen w-full bg-[#F2F0ED] flex items-center justify-center py-32 px-6 z-30 overflow-hidden">

            {/* 1. GRADE DINÂMICA */}
            <div ref={gridRef} className="absolute inset-0 pointer-events-none opacity-[0.07]">
                <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(#1A1A1A 1px, transparent 1px), linear-gradient(90deg, #1A1A1A 1px, transparent 1px)',
                    backgroundSize: '60px 60px'
                }} />
            </div>

            <div className="relative z-10 max-w-6xl w-full flex flex-col items-center">

                {/* 2. O MANTRA */}
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 0.4 }}
                        transition={{ duration: 1 }}
                        className="text-[10px] uppercase tracking-[0.8em] text-[#1A1A1A] mb-12 block font-bold"
                    >
                        Manifesto
                    </motion.span>

                    <div className="overflow-hidden">
                        <motion.h2
                            variants={textReveal}
                            initial="initial"
                            whileInView="whileInView"
                            viewport={{ once: true }}
                            className="text-[8vw] md:text-[5.5vw] font-serif leading-[1] text-[#1A1A1A] italic tracking-tighter"
                        >
                            "O luxo está no <br />
                            <span className="not-italic text-[#BCB8B1]">detalhe invisível."</span>
                        </motion.h2>
                    </div>
                </div>

                {/* 3. THE BRIDGE (O Texto de Conexão) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="max-w-2xl text-center mb-24"
                >
                    <p className="text-[11px] md:text-[13px] uppercase tracking-[0.3em] leading-relaxed text-[#1A1A1A]/60 font-light">
                        Acreditamos na arquitetura como uma extensão da alma.
                        Onde cada traço é uma intenção e cada material é uma escolha consciente
                        para transformar o cotidiano em algo extraordinário.
                    </p>
                </motion.div>

                {/* 4. OS PILARES */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-12 w-full relative">

                    {/* Pilar 1: Afeto */}
                    <div className="flex flex-col items-center group">
                        <motion.div
                            variants={lineGrow}
                            initial="initial"
                            whileInView="whileInView"
                            className="w-[1px] bg-[#1A1A1A]/20 mb-8"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.1, duration: 0.8 }}
                            className="text-center"
                        >
                            <span className="text-[9px] font-mono text-[#1A1A1A]/30 mb-4 block tracking-[0.3em]">01 / AFETO</span>
                            <h3 className="text-2xl uppercase tracking-[0.2em] font-bold text-[#1A1A1A] mb-6 group-hover:tracking-[0.4em] transition-all duration-700">
                                Essência
                            </h3>
                            <p className="text-[11px] leading-relaxed text-[#1A1A1A]/50 max-w-[240px] uppercase tracking-widest mx-auto">
                                Projetos que acolhem a história e a emoção de quem os habita.
                            </p>
                        </motion.div>
                    </div>

                    {/* Pilar 2: Dedicação */}
                    <div className="flex flex-col items-center group">
                        <motion.div
                            variants={lineGrow}
                            initial="initial"
                            whileInView="whileInView"
                            transition={{ delay: 0.2 }}
                            className="w-[1px] bg-[#1A1A1A]/20 mb-8"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.3, duration: 0.8 }}
                            className="text-center"
                        >
                            <span className="text-[9px] font-mono text-[#1A1A1A]/30 mb-4 block tracking-[0.3em]">02 / RIGOR</span>
                            <h3 className="text-2xl uppercase tracking-[0.2em] font-bold text-[#1A1A1A] mb-6 group-hover:tracking-[0.4em] transition-all duration-700">
                                Dedicação
                            </h3>
                            <p className="text-[11px] leading-relaxed text-[#1A1A1A]/50 max-w-[240px] uppercase tracking-widest mx-auto">
                                A busca incansável pela perfeição técnica em cada traço.
                            </p>
                        </motion.div>
                    </div>

                    {/* Pilar 3: Honestidade */}
                    <div className="flex flex-col items-center group">
                        <motion.div
                            variants={lineGrow}
                            initial="initial"
                            whileInView="whileInView"
                            transition={{ delay: 0.4 }}
                            className="w-[1px] bg-[#1A1A1A]/20 mb-8"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.5, duration: 0.8 }}
                            className="text-center"
                        >
                            <span className="text-[9px] font-mono text-[#1A1A1A]/30 mb-4 block tracking-[0.3em]">03 / ÉTICA</span>
                            <h3 className="text-2xl uppercase tracking-[0.2em] font-bold text-[#1A1A1A] mb-6 group-hover:tracking-[0.4em] transition-all duration-700">
                                Honestidade
                            </h3>
                            <p className="text-[11px] leading-relaxed text-[#1A1A1A]/50 max-w-[240px] uppercase tracking-widest mx-auto">
                                Transparência nos materiais e integridade no design.
                            </p>
                        </motion.div>
                    </div>

                </div>

                {/* 5. ASSINATURA */}
                <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    whileInView={{ width: "100%", opacity: 1 }}
                    transition={{ delay: 1.8, duration: 1.5 }}
                    className="mt-40 flex items-center justify-center gap-8 max-w-xs w-full"
                >
                    <div className="h-[1px] bg-[#1A1A1A]/10 flex-grow" />
                    <span className="text-[10px] uppercase tracking-[1em] font-light whitespace-nowrap">PC Studio</span>
                    <div className="h-[1px] bg-[#1A1A1A]/10 flex-grow" />
                </motion.div>

            </div>
        </section>
    );
};

export default Manifesto;