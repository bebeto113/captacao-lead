import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

import videoSource from '../../assets/Esboco-Final.mp4';

gsap.registerPlugin(ScrollTrigger);

const Hero2 = () => {
    const sectionRef = useRef(null);
    const videoRef = useRef(null);
    const containerRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        video.load();

        const ctx = gsap.context(() => {
            const scrollPos = { currentTime: 0 };

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=3000", // Reduzido para ser muito mais rápido
                    scrub: 1,      // Scrub levemente suavizado para manter a elegância
                    pin: true,
                    anticipatePin: 1,
                }
            });

            // 1. VÍNCULO DO VÍDEO (Ocupa toda a timeline)
            tl.to(scrollPos, {
                currentTime: video.duration || 5,
                ease: "none",
                duration: 3, // Duração total da timeline
                onUpdate: () => {
                    if (video) video.currentTime = scrollPos.currentTime;
                }
            }, 0);

            // 2. EXPANSÃO ACELERADA (Acontece logo no começo do scroll)
            tl.fromTo(containerRef.current,
                {
                    width: window.innerWidth > 768 ? "75%" : "90%",
                    height: window.innerWidth > 768 ? "80vh" : "82vh",
                },
                {
                    width: "100%",
                    height: "100vh",
                    duration: 0.8, // Expansão rápida (ocupa apenas ~25% do scroll total)
                    ease: "power3.out"
                },
                0
            );

            // 3. BLUR (Limpa junto com a expansão)
            tl.fromTo(video,
                { filter: "blur(40px) brightness(0.4)" },
                { filter: "blur(0px) brightness(0.7)", duration: 0.4, ease: "none" },
                0
            );

            // 4. REVELAÇÃO DO TEXTO (Surge quando o vídeo está finalizando)
            tl.fromTo(contentRef.current,
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
                1.5 // Aparece no meio da timeline do vídeo
            );
        });

        return () => ctx.revert();
    }, []);

    return (
        <div ref={sectionRef} className="relative bg-[#F2F0ED] overflow-hidden">
            <section className="relative h-screen w-full flex items-center justify-center">

                {/* 1. O MONOLITO (Expansão Rápida) */}
                <div
                    ref={containerRef}
                    className="relative overflow-hidden z-10 bg-[#1A1A1A] will-change-transform"
                >
                    <video
                        ref={videoRef}
                        src={videoSource}
                        className="w-full h-full object-cover pointer-events-none"
                        muted
                        playsInline
                        preload="auto"
                    />
                    <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                </div>

                {/* 2. TEXTO DE ASSINATURA */}
                <div
                    ref={contentRef}
                    className="absolute z-20 text-center px-6 pointer-events-none"
                >
                    <span className="font-sans-elite text-[10px] uppercase tracking-[0.6em] text-white/40 mb-4 block">
                        O Método
                    </span>
                    <h2 className="font-serif-elite text-[12vw] md:text-[8vw] leading-[0.8] text-white tracking-tighter uppercase">
                        Do Traço <br />
                        <span className="italic font-extralight opacity-90">à Matéria.</span>
                    </h2>
                    <div className="h-[1px] bg-white/20 w-12 my-8 mx-auto" />
                    <p className="font-sans-elite text-[10px] md:text-[12px] uppercase tracking-[0.5em] text-white/60">
                        Paloma Correa Studio
                    </p>
                </div>

                {/* 3. UI TÉCNICA */}
                <div className="absolute inset-0 z-30 pointer-events-none p-8 md:p-16 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <span className="font-sans-elite text-[9px] uppercase tracking-[0.4em] text-[#1A1A1A]/30">
                            Phase: 02_Development
                        </span>
                        <span className="font-sans-elite text-[9px] uppercase tracking-[0.4em] text-[#1A1A1A]/30">
                            PC_Ref: 2024_EVO
                        </span>
                    </div>

                    <div className="flex justify-center">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-[1px] h-16 bg-gradient-to-b from-[#1A1A1A]/30 to-transparent" />
                            <span className="font-sans-elite text-[8px] uppercase tracking-[0.5em] text-[#1A1A1A]/50">
                                Scroll para materializar
                            </span>
                        </div>
                    </div>
                </div>

                <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-[100]" />
            </section>
        </div>
    );
};

export default Hero2;