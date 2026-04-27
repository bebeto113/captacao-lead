import React from 'react';
import { motion } from 'framer-motion';

const OfficeExcellence = () => {
    const pillars = [
        {
            number: "01",
            label: "EXPERTISE TÉCNICA",
            title: "Especialista em Interiores",
            description: "Foco absoluto em arquitetura de interiores de alto padrão. Unimos o rigor da engenharia com a sensibilidade do design para criar espaços funcionais e esteticamente impecáveis."
        },
        {
            number: "02",
            label: "TRACK RECORD",
            title: "+150 Projetos Entregues",
            description: "Uma trajetória sólida com mais de 150 visões transformadas em realidade. Nossa experiência garante segurança técnica, gestão de prazos e fidelidade total ao conceito aprovado."
        },
        {
            number: "03",
            label: "QUALIDADE EXECUTIVA",
            title: "Atenção aos Detalhes",
            description: "Onde outros veem acabamento, nós vemos precisão. Cada junção, material e iluminação é planejado minuciosamente para garantir um resultado final de nível internacional."
        }
    ];

    return (
        <section className="relative w-full bg-[#F2F0ED] py-32 px-6 md:px-20 z-30 border-t border-[#1A1A1A]/5">

            {/* TÍTULO DA SEÇÃO - Agora muito mais direto */}
            <div className="max-w-7xl mx-auto mb-24">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.4 }}
                    className="font-sans-elite text-[10px] uppercase tracking-[0.6em] text-[#1A1A1A] mb-6 block font-bold"
                >
                    Diferenciais do Estúdio
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="font-serif-elite text-[10vw] md:text-[5vw] leading-[0.9] text-[#1A1A1A] uppercase tracking-tighter"
                >
                    Por que escolher <br />
                    <span className="italic font-light text-[#BCB8B1]">nosso escritório?</span>
                </motion.h2>
            </div>

            {/* GRID ESTRUTURAL */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 border-t border-[#1A1A1A]/10">

                {pillars.map((pillar, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2, duration: 1 }}
                        className={`relative p-10 md:p-16 flex flex-col items-start border-b md:border-b-0 border-[#1A1A1A]/10 ${index !== 2 ? 'md:border-r' : ''
                            } group hover:bg-white/40 transition-colors duration-700`}
                    >
                        {/* LABEL TÉCNICO (NOVO) */}
                        <span className="font-sans-elite text-[11px] md:text-[12px] text-[#BCB8B1] mb-4 tracking-[0.3em] font-bold">
                            {pillar.label}
                        </span>

                        <h3 className="font-serif-elite text-3xl md:text-4xl lg:text-5xl text-[#1A1A1A] mb-8 leading-tight">
                            {pillar.title}
                        </h3>

                        <p className="font-sans-elite text-[16px] md:text-[20px] lg:text-base leading-relaxed text-[#1A1A1A]/70 font-light tracking-wide">
                            {pillar.description}
                        </p>

                        {/* NÚMERO DE FUNDO (Sutil) */}
                        <span className="absolute bottom-8 right-8 font-serif-elite text-6xl text-[#1A1A1A]/5 pointer-events-none italic">
                            {pillar.number}
                        </span>
                    </motion.div>
                ))}

            </div>

            {/* RODAPÉ DA SEÇÃO */}
            <div className="max-w-7xl mx-auto mt-20 flex justify-between items-center opacity-20">
                <div className="h-[1px] bg-[#1A1A1A] flex-grow mr-10" />
                <span className="font-sans-elite text-[8px] uppercase tracking-[1em] whitespace-nowrap">
                    Compromisso com a Excelência
                </span>
                <div className="h-[1px] bg-[#1A1A1A] flex-grow ml-10" />
            </div>

        </section>
    );
};

export default OfficeExcellence;