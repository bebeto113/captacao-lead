import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import palomaFoto from '../../assets/PalomaFoto.jpeg';

gsap.registerPlugin(ScrollTrigger);

const AboutPaloma = () => {
    const sectionRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (window.innerWidth > 768) {
                gsap.to(imageRef.current, {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true
                    },
                    y: window.innerWidth > 1024 ? -60 : -30,
                    ease: "none"
                });
            }
        });
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen w-full bg-[#1A1A1A] py-32 sm:py-20 md:py-32 lg:py-40 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden z-40"
        >

            {/* NOME EM BACKGROUND - Ajustado para escala segura */}
            <div className="hidden lg:flex absolute top-1/4 left-1/2 -translate-x-1/2 pointer-events-none select-none opacity-[0.02] whitespace-nowrap z-0">
                <h2 className="font-serif-elite text-[25vw] text-white uppercase tracking-tighter">
                    Paloma
                </h2>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 lg:gap-24 items-start relative z-10">

                {/* LADO ESQUERDO: A FOTO (O Impacto Inicial) */}
                <div className="col-span-12 lg:col-span-5 relative order-1">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
                        className="relative aspect-[4/5] w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out shadow-2xl"
                    >
                        <img
                            ref={imageRef}
                            src={palomaFoto}
                            alt="Paloma Correa"
                            className="w-full h-full object-cover scale-110"
                        />
                        <div className="absolute inset-0 border-[1px] border-white/10 m-4 pointer-events-none" />
                    </motion.div>

                    {/* Badge de Localização - Refinado */}
                    <div className="absolute -bottom-2 sm:-bottom-4 -right-1 sm:-right-2 bg-[#F2F0ED] p-2 sm:p-4 md:p-6 shadow-xl hidden sm:block">
                        <p className="font-sans-elite text-[7px] sm:text-[8px] md:text-[9px] uppercase tracking-[0.4em] text-[#1A1A1A] font-bold">
                            Ribeirão Preto — SP
                        </p>
                    </div>
                </div>

                {/* LADO DIREITO: A NARRATIVA (O Conteúdo) */}
                <div className="col-span-12 lg:col-span-7 flex flex-col items-start text-[#F2F0ED] order-2">

                    <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 0.4, x: 0 }}
                        className="font-sans-elite text-[9px] md:text-[10px] uppercase tracking-[0.6em] mb-8 block font-medium"
                    >
                        A Mente por trás do Traço
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="font-serif-elite text-[13vw] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[6.5vw] leading-[0.85] mb-8 md:mb-14 uppercase tracking-tighter"
                    >
                        Paloma <br />
                        <span className="italic font-extralight text-[#BCB8B1]">Correa.</span>
                    </motion.h2>

                    <div className="w-full max-w-xl mt-8 space-y-10">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 0.7 }}
                            className="font-sans-elite text-[16px] md:text-[20px] lg:text-base leading-relaxed tracking-wide font-light text-white/80"
                        >
                            Graduada em 2017, Paloma Correa consolidou sua trajetória através de um olhar apurado para o detalhe e uma dedicação incansável à excelência técnica. O que começou como uma paixão acadêmica por interiores, evoluiu para um estúdio físico que hoje celebra a marca de mais de 150 projetos executados com rigor e alma.
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 0.9 }}
                            className="font-sans-elite text-sm sm:text-base md:text-base leading-relaxed tracking-wide font-light italic text-[#BCB8B1] border-l border-white/10 pl-6"
                        >
                            "Acredito que o ambiente em que vivemos impacta diretamente em nosso bem-estar e comportamento. Minha missão é transformar essa influência em harmonia, luz e propósito."
                        </motion.p>

                        {/* INFO TÉCNICA - Estilo Blueprint */}
                        <div className="grid grid-cols-2 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-10 pt-6 md:pt-10 border-t border-white/10 w-full">
                            <div className="space-y-2">
                                <p className="font-sans-elite text-[8px] uppercase tracking-[0.4em] text-white/30">Experiência Profissional</p>
                                <p className="font-serif-elite text-xl sm:text-2xl md:text-3xl italic text-white">+5 Anos de Atuação</p>
                            </div>
                            <div className="space-y-2">
                                <p className="font-sans-elite text-[8px] uppercase tracking-[0.4em] text-white/30">Formação Acadêmica</p>
                                <p className="font-serif-elite text-xl sm:text-2xl md:text-3xl italic text-white">Barão de Mauá, 2017</p>
                            </div>
                        </div>

                        {/* CTA - Botão de Ação Direta */}
                        <div className="w-full flex justify-center mt-8 sm:mt-12 md:mt-16 lg:mt-20">
                            <motion.a
                                href="https://wa.me/5516993126404"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileTap={{ scale: 0.98 }}
                                className="flex items-center gap-4 sm:gap-6 group cursor-pointer"
                            >
                                <span className="font-sans-elite text-[9px] sm:text-[10px] uppercase tracking-[0.5em] font-bold border-b border-white/20 pb-2 group-hover:border-white transition-all duration-500">
                                    Iniciar uma conversa
                                </span>
                                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#1A1A1A] transition-all duration-700">
                                    <svg width="14" height="14" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-45 group-hover:rotate-90 transition-transform duration-700">
                                        <path d="M1 1H14V14" stroke="currentColor" strokeWidth="1.2" />
                                        <path d="M1 14L14 1" stroke="currentColor" strokeWidth="1.2" />
                                    </svg>
                                </div>
                            </motion.a>
                        </div>
                    </div>
                </div>

            </div>

            {/* Grão de Filme - Textura de Luxo */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-[100]" />
        </section>
    );
};

export default AboutPaloma;