import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: "Residência Aurora",
        location: "São Paulo, BR",
        year: "2024",
        image: "https://images.unsplash.com/photo-1600607687940-47a04b629753?q=80&w=2070&auto=format&fit=crop",
        category: "Arquitetura Residencial"
    },
    {
        title: "Apartamento Arpoador",
        location: "Rio de Janeiro, BR",
        year: "2023",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
        category: "Design de Interiores"
    },
    {
        title: "Casa do Lago",
        location: "Bragança Paulista, BR",
        year: "2024",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
        category: "Arquitetura de Lazer"
    }
];

const ProjectGallery = () => {
    const scrollRef = useRef(null);
    const triggerRef = useRef(null);
    const ctaContainerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: "top top",
                    end: "+=2500",
                    scrub: 1,
                    pin: true,
                    anticipatePin: 1,
                }
            });

            tl.to(scrollRef.current, {
                x: "-300vw",
                ease: "none",
                duration: 3
            })
                .to(ctaContainerRef.current, {
                    width: "100vw",
                    height: "100vh",
                    duration: 1.2,
                    ease: "power2.inOut"
                })
                .to({}, { duration: 1.5 });
        });

        return () => ctx.revert();
    }, []);

    return (
        <section ref={triggerRef} className="overflow-hidden bg-[#F2F0ED]">
            <div ref={scrollRef} className="relative h-screen w-[400vw] flex flex-row">

                {projects.map((project, index) => (
                    <div key={index} className="relative h-screen w-screen flex items-center justify-center p-6 md:p-20">
                        <div className="relative w-full h-[70vh] md:h-[80vh] lg:w-[85%] flex flex-col md:flex-row items-end gap-8 group">
                            <div className="relative w-full h-full overflow-hidden shadow-2xl">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[2s] ease-out"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700" />
                            </div>

                            <div className="flex flex-col items-start md:absolute md:-bottom-10 md:-left-10 bg-[#F2F0ED] p-8 md:p-12 z-20 shadow-xl max-w-sm">
                                <span className="font-sans-elite text-[9px] uppercase tracking-[0.4em] text-[#1A1A1A]/40 mb-4">
                                    {project.category} — {project.year}
                                </span>
                                <h2 className="font-serif-elite text-3xl md:text-5xl text-[#1A1A1A] leading-none mb-6">
                                    {project.title}
                                </h2>
                                <div className="flex items-center gap-4">
                                    <div className="w-8 h-[1px] bg-[#1A1A1A]/20" />
                                    <span className="font-sans-elite text-[10px] uppercase tracking-widest text-[#1A1A1A]/60">
                                        {project.location}
                                    </span>
                                </div>
                                <button className="font-sans-elite mt-8 text-[9px] uppercase tracking-[0.5em] font-bold border-b border-[#1A1A1A] pb-1 hover:opacity-50 transition-opacity">
                                    Ver Detalhes
                                </button>
                            </div>

                            <span className="font-serif-elite absolute -top-10 -right-10 text-[15vw] italic text-[#1A1A1A]/5 pointer-events-none select-none">
                                0{index + 1}
                            </span>
                        </div>
                    </div>
                ))}

                {/* SLIDE FINAL: O PORTAL DE CONVERSÃO */}
                <div className="relative h-screen w-screen flex items-center justify-center">
                    <div
                        ref={ctaContainerRef}
                        className="relative w-full h-[70vh] md:h-[80vh] lg:w-[85%] flex items-center justify-center bg-[#1A1A1A] text-[#F2F0ED] overflow-hidden shadow-2xl"
                    >
                        <div className="text-center px-6 max-w-5xl z-10">
                            <span className="font-sans-elite text-[10px] md:text-[12px] uppercase tracking-[0.6em] opacity-40 mb-8 block">
                                Próximo Passo
                            </span>

                            <h2 className="font-serif-elite text-[8vw] md:text-[6vw] leading-[0.9] mb-12">
                                Vamos projetar o seu <br />
                                <span className="italic opacity-60 font-light">próximo capítulo.</span>
                            </h2>

                            <div className="flex flex-col md:flex-row items-center justify-center gap-12">
                                <a
                                    href="https://wa.me/5516993126404"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-6 font-sans-elite text-sm md:text-base uppercase tracking-[0.4em] font-bold px-8 md:px-12 py-4 md:py-6 text-white border-b-2 border-white/20 hover:border-white transition-colors"
                                >
                                    <span>Entre em Contato</span>

                                    {/* ÍCONE DO WHATSAPP SUBSTITUINDO A SETA */}
                                    <div className="w-10 h-10 md:w-12 md:h-12 ] flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[#ffffff]">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.63 1.438h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                    </div>
                                </a>

                                <button className="font-sans-elite text-[10px] uppercase tracking-[0.4em] opacity-40 hover:opacity-100 transition-opacity">
                                    Ver Portfólio Completo
                                </button>
                            </div>
                        </div>

                        <div className="absolute inset-0 opacity-10 pointer-events-none">
                            <div className="absolute inset-0" style={{
                                backgroundImage: 'radial-gradient(#F2F0ED 1px, transparent 1px)',
                                backgroundSize: '40px 40px'
                            }} />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ProjectGallery;