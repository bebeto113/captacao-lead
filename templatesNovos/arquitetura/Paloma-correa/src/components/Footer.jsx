import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
    const footerRef = useRef(null);

    // Lógica para esconder o Header com suavidade
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                const header = document.querySelector('header');
                if (header) {
                    header.style.opacity = entry.isIntersecting ? '0' : '1';
                    header.style.pointerEvents = entry.isIntersecting ? 'none' : 'auto';
                    header.style.transition = 'all 0.8s cubic-bezier(0.19, 1, 0.22, 1)';
                }
            },
            { threshold: 0.1 }
        );

        if (footerRef.current) observer.observe(footerRef.current);
        return () => observer.disconnect();
    }, []);

    const navLinks = [
        { id: "01", label: "Início" },
        { id: "02", label: "Projetos" },
        { id: "03", label: "O Estúdio" },
        { id: "04", label: "Manifesto" }
    ];

    const socialLinks = [
        { label: "Instagram", url: "#" },
        { label: "Pinterest", url: "#" },
        { label: "WhatsApp", url: "https://wa.me/5516993126404" }
    ];

    return (
        <footer
            ref={footerRef}
            className="relative w-full bg-[#1A1A1A] text-[#F2F0ED] pt-16 sm:pt-24 md:pt-32 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-8 md:px-20 z-[120] overflow-hidden"
        >
            {/* 1. CAMADA DE TEXTURA (O "PULP" DO PAPEL) */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat z-0" />

            {/* 2. GRADIENTE DE ILUMINAÇÃO (Efeito de Profundidade) */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.05),_transparent_50%)] z-0" />

            <div className="max-w-7xl mx-auto relative z-10">

                <div className="flex flex-col lg:flex-row justify-between items-start gap-12 sm:gap-16 md:gap-20 lg:gap-20 mb-24 sm:mb-32 md:mb-40">


                    {/* COLUNA DA ESQUERDA: CTA */}
                    <div className="w-full lg:max-w-2xl">
                        <span className="font-sans-elite text-[8px] sm:text-[9px] md:text-[10px] uppercase tracking-[0.6em] md:tracking-[0.8em] mb-6 sm:mb-8 md:mb-10 block font-bold opacity-30">
                            Contato
                        </span>
                        <h2 className="font-serif-elite text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.9] uppercase tracking-tighter">
                            Vamos criar algo <br />
                            <span className="italic font-extralight text-[#BCB8B1]">memorável.</span>
                        </h2>
                        <div className="mt-8 sm:mt-12 md:mt-16">
                            <a
                                href="mailto:contato@palomacorrea.com.br"
                                className="font-sans-elite text-xs sm:text-sm md:text-base lg:text-lg tracking-[0.2em] md:tracking-[0.3em] border-b border-white/10 pb-2 hover:border-white transition-all duration-700 break-words"
                            >
                                contato@palomacorrea.com.br
                            </a>
                        </div>
                    </div>

                    {/* COLUNA DA DIREITA: NAVEGAÇÃO ESTILIZADA */}
                    <div className="flex flex-col sm:flex-row gap-12 sm:gap-16 md:gap-20 lg:gap-32 w-full lg:w-auto">

                        {/* EXPLORAR (MAIOR E ESTILIZADO) */}
                        <div className="flex flex-col gap-6 sm:gap-8 md:gap-10">
                            <span className="font-sans-elite text-[8px] sm:text-[9px] uppercase tracking-[0.4em] md:tracking-[0.5em] opacity-20">Navegação</span>
                            <ul className="flex flex-col gap-4 sm:gap-5 md:gap-6">
                                {navLinks.map(link => (
                                    <li key={link.id} className="group overflow-hidden">
                                        <a href="#" className="flex items-baseline gap-3 sm:gap-4">
                                            <span className="font-sans-elite text-[8px] sm:text-[9px] opacity-20 group-hover:opacity-100 group-hover:text-[#BCB8B1]">
                                                {link.id}
                                            </span>
                                            <span className="font-serif-elite text-2xl sm:text-3xl md:text-4xl uppercase tracking-tighter group-hover:text-[#BCB8B1] ">
                                                {link.label}
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* SOCIAL */}
                        <div className="flex flex-col gap-6 sm:gap-8 md:gap-10">
                            <span className="font-sans-elite text-[8px] sm:text-[9px] uppercase tracking-[0.4em] md:tracking-[0.5em] opacity-20">Conexões</span>
                            <ul className="flex flex-col gap-4 sm:gap-5 md:gap-6">
                                {socialLinks.map(link => (
                                    <li key={link.label} className="group">
                                        <a href={link.url} className="font-serif-elite text-xl sm:text-2xl md:text-3xl italic opacity-50 hover:opacity-100 hover:text-[#BCB8B1] transition-all duration-500">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ASSINATURA MONUMENTAL COM LINHA TÉCNICA */}
                <div className="relative w-full mb-16 sm:mb-20 md:mb-20 pt-12 sm:pt-16 md:pt-20 border-t border-white/5">
                    <h1 className="font-serif-elite text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[16vw] leading-none uppercase tracking-tighter text-white opacity-[0.02] select-none text-center whitespace-nowrap">
                        Paloma Correa
                    </h1>
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </div>

                {/* SUB-FOOTER */}
                <div className="flex flex-col-reverse sm:flex-col md:flex-row justify-between items-center gap-6 sm:gap-8 md:gap-10 opacity-20">
                    <div className="flex flex-col gap-4 sm:gap-6 md:gap-8 md:flex-row items-center font-sans-elite text-[8px] sm:text-[9px] uppercase tracking-[0.3em] md:tracking-[0.4em]">
                        <span>Ribeirão Preto — SP</span>
                        <span className="hidden md:inline">•</span>
                        <span>© 2026 Paloma Correa Studio</span>
                    </div>

                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="group flex items-center gap-3 sm:gap-4 font-sans-elite text-[8px] sm:text-[9px] uppercase tracking-[0.5em] md:tracking-[0.6em] hover:opacity-100 transition-opacity"
                    >
                        <span>Back to Top</span>
                        <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#1A1A1A] transition-all duration-700">
                            <svg width="10" height="10" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="-rotate-90">
                                <path d="M1 1H14V14" stroke="currentColor" strokeWidth="1.2" />
                                <path d="M1 14L14 1" stroke="currentColor" strokeWidth="1.2" />
                            </svg>
                        </div>
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;