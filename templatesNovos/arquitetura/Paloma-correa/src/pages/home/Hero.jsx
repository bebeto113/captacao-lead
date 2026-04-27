import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import herobg from '../../assets/Fachada-1.jpeg';
import herobgMob from '../../assets/Fachada-mob.png';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const sectionRef = useRef(null);
    const canvasRef = useRef(null);
    const contentRef = useRef(null);
    const borderRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=150%",
                    scrub: 1.2,
                    pin: true,
                }
            });

            tl.to(canvasRef.current, {
                width: window.innerWidth > 768 ? "75%" : "90%",
                height: window.innerWidth > 768 ? "80vh" : "82vh",
                duration: 1.5,
                ease: "power2.inOut"
            }, 0)
                .to(borderRef.current, {
                    opacity: 1,
                    duration: 1,
                    ease: "power2.inOut"
                }, 0.2)
                .to(contentRef.current, {
                    opacity: 0,
                    y: -20,
                    duration: 0.8,
                    ease: "power2.inOut"
                }, 0);
        });

        return () => ctx.revert();
    }, []);

    const fadeInUp = {
        initial: { opacity: 0, y: 15 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
    };

    return (
        <div ref={sectionRef} className="bg-[#F2F0ED]">
            <section className="relative h-screen w-full flex items-center justify-center overflow-hidden selection:bg-[#1A1A1A] selection:text-white">

                <div
                    ref={canvasRef}
                    className="relative w-full h-full flex items-center justify-center overflow-hidden z-10 shadow-2xl"
                >
                    {/* REVEAL DA IMAGEM */}
                    <motion.div
                        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                        transition={{ duration: 2.5, ease: [0.4, 0, 0.2, 1] }}
                        className="absolute inset-0 z-0"
                    >
                        <img
                            src={herobg}
                            alt="Arquitetura Fachada"
                            className="hidden md:block w-full h-full object-cover brightness-[0.75]"
                        />
                        <img
                            src={herobgMob}
                            alt="Arquitetura Mobile"
                            className="md:hidden w-full h-full object-cover brightness-[0.7]"
                        />
                        <div className="absolute inset-0 bg-black/25" />
                    </motion.div>

                    {/* 2. TEXTO CENTRALIZADO */}
                    <div ref={contentRef} className="relative z-10 text-center px-6 flex flex-col items-center justify-center h-full max-w-4xl">

                        {/* Label Superior */}
                        <motion.span
                            {...fadeInUp}
                            transition={{ ...fadeInUp.transition, delay: 0.8 }}
                            className="font-sans-elite text-[10px] md:text-[12px] uppercase tracking-[0.6em] text-white/60 mb-4 font-light"
                        >
                            Estúdio de Arquitetura
                        </motion.span>

                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "30px" }}
                            transition={{ delay: 1.1, duration: 0.8 }}
                            className="h-[1px] bg-white/20 mb-6"
                        />

                        {/* TÍTULO PRINCIPAL */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 1.8,
                                duration: 1.5,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                            className="flex flex-col items-center mb-8"
                        >
                            <span className="font-serif-elite text-[15vw] md:text-[9vw] mb-2 font-medium leading-[0.8] text-white tracking-tighter uppercase">
                                Paloma
                            </span>
                            <span className="font-serif-elite text-[15vw] md:text-[9vw] font-extralight italic leading-[0.8] text-white tracking-tighter uppercase">
                                Correa
                            </span>
                        </motion.h1>

                        {/* SUBTÍTULO */}
                        <motion.p
                            {...fadeInUp}
                            transition={{ ...fadeInUp.transition, delay: 2.3 }}
                            className="font-sans-elite text-[11px] md:text-[14px] uppercase tracking-[0.3em] text-white/80 max-w-2xl leading-relaxed my-3 font-light italic"
                        >
                            Arquitetura que transcende o olhar, <br className="hidden md:block" />
                            interiores esculpidos pela luz e pelo tempo.
                        </motion.p>

                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "30px" }}
                            transition={{ delay: 2.6, duration: 0.8 }}
                            className="h-[1px] bg-white/20 my-6"
                        />

                        {/* INFO TÉCNICA */}
                        <motion.p
                            {...fadeInUp}
                            transition={{ ...fadeInUp.transition, delay: 2.9 }}
                            className="font-sans-elite text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-white/40 font-medium mb-12"
                        >
                            Interiores • Curadoria • São Paulo
                        </motion.p>

                        {/* BOTÃO DE CONTATO (WHATSAPP) */}
                        <motion.a
                            href="https://wa.me/5516993126404"
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 3.5, duration: 1 }}
                            className="group relative flex flex-col items-center gap-3 cursor-pointer pointer-events-auto"
                        >
                            <span className="font-sans-elite border-b-[1px] mb-2 text-[12px] uppercase tracking-[0.5em] text-white/80 font-bold group-hover:text-white transition-colors">
                                ENTRE EM CONTATO
                            </span>
                            {/* Linha que cresce no hover */}
                            <div className="relative w-12 h-[1px] bg-white/20 overflow-hidden">
                                <div className="absolute inset-0 bg-white translate-x-[-100%] group-hover:translate-x-[0%] transition-transform duration-500 ease-out" />
                            </div>
                        </motion.a>
                    </div>
                </div>

                <div
                    ref={borderRef}
                    className="absolute inset-0 pointer-events-none border-[15px] md:border-[40px] border-[#F2F0ED] z-20 opacity-0"
                />

                <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-[100]" />
            </section>
        </div>
    );
};

export default Hero;