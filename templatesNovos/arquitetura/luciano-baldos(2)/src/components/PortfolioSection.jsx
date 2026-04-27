import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const projects = [
    {
      id: 1,
      name: 'Casa Obsidiana',
      subtitle: 'Residência Monolítica',
      description: 'Uma residência esculpida em basalto, priorizando massa térmica e manipulação da luz zenital para criar um refúgio de silêncio e sombra.',
      coord: '-23.5505° S / 46.6333° W',
      status: 'Concluído MMXXIII',
      area: '480 m²',
      typology: 'Residencial',
      services: 'Arquitetura, Planejamento, Design de Interiores',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3jM9T9vR_7L2vH9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m',
    },
    {
      id: 2,
      name: 'Galeria Silo',
      subtitle: 'Espaço de Arte Adaptativo',
      description: 'Reutilização adaptativa de infraestrutura industrial em espaço para arte contemporânea. Perfeição acústica através de vazios esculpidos.',
      coord: '-22.9068° S / 43.1729° W',
      status: 'Concluído MMXXII',
      area: '1.200 m²',
      typology: 'Cultural',
      services: 'Arquitetura, Planejamento, Otimização',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3jM9T9vR_7L2vH9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m9_8C9g4_uXW5H4J3xY5n0L3vR8_m',
    },
    {
      id: 3,
      name: "Pavilhão do Vazio",
      subtitle: 'Moldura do Céu',
      description: 'Uma estrutura minimalista desenhada para emoldurar o céu. Um exercício em subtração, onde a arquitetura é definida pelo que falta, e não pelo que está presente.',
      coord: '-12.9714° S / 38.5124° W',
      status: 'Concluído MMXXIV',
      area: '320 m²',
      typology: 'Pavilhão',
      services: 'Design, Planejamento, Soluções Personalizadas',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqzErLppBSL9HvVahroPsJXuVz8g-deAOXWiO2ihP7B_wQPX8VTf1fOuhwMBiLQ7wt2z_Bj8kJ2OQ8QDAoSMKUPPcaW_1QdZx69M8bj9Q403xa1qoa2n1nHTTmLlFA7OUX1_xggGwfk-JJFjeDIFphHWQ0068VTjDB2GK5wBceM4THo2CZ8se2y3VWaD_a_HA41MZpl9Jlh5Z0bMWNu-2k9Nk2Jf297i7b6u-o3kL6VUkB8B4yyYx-1j78islrdWNiIOM7IxGPV7SP',
    },
  ];

  const categories = [
    { icon: 'apartment', label: 'Empreendimentos', href: '/portfolio/empreendimentos' },
    { icon: 'home', label: 'Residencial', href: '/portfolio/residencial' },
    { icon: 'chair', label: 'Interiores', href: '/portfolio/interiores' },
    { icon: 'park', label: 'Urbanismo', href: '/portfolio/urbanismo' },
  ];

  return (
    <section className="portfolio-avant-garde py-32 md:py-56 px-6 md:px-12 bg-[#e8e4dc]">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="flex flex-col gap-2 mb-24"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.span
            className="text-[#2c241b] text-[10px] font-bold tracking-[0.5em] uppercase"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Projetos Selecionados
          </motion.span>
          <motion.h2
            className="text-6xl md:text-9xl text-[#2c241b] font-headline font-black tracking-tighter uppercase leading-[0.8]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Projetos.
          </motion.h2>
        </motion.div>

        {/* Category Cards */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-32 md:mb-40"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {categories.map((cat, i) => (
            <motion.a
              key={cat.label}
              href={cat.href}
              className="group cursor-pointer bg-[#dcd8d0] border border-[#2c241b]/10 rounded-xl p-6 md:p-8 hover:bg-primary/10 hover:border-primary/30 transition-all duration-300 flex flex-col items-center text-center no-underline"
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, delay: i * 0.1 },
                },
              }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <motion.span
                className="material-symbols-outlined text-4xl md:text-5xl text-primary mb-4"
                whileHover={{ scale: 1.25 }}
              >
                {cat.icon}
              </motion.span>
              <h3 className="text-[#2c241b] text-sm md:text-base font-bold uppercase tracking-wider group-hover:text-primary transition-colors">{cat.label}</h3>
              <span className="material-symbols-outlined text-primary text-sm group-hover:translate-x-1 transition-transform mt-2">arrow_forward</span>
            </motion.a>
          ))}
        </motion.div>

        <div className="flex flex-col gap-56 md:gap-80">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className="relative grid grid-cols-1 md:grid-cols-12 items-start"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <div className="md:col-span-9 relative group">
                <div className={`absolute -top-16 md:-top-32 left-0 text-[20vw] font-black text-[#2c241b]/[0.03] font-headline leading-none select-none pointer-events-none transition-colors duration-1000 ${selectedProject === project.id ? 'text-primary/[0.08]' : 'group-hover:text-primary/[0.08]'}`}>0{i + 1}</div>
                <motion.div
                  className="aspect-[16/10] overflow-hidden bg-[#dcd8d0] border border-[#2c241b]/5 shadow-3xl"
                  whileHover={{ zIndex: 5 }}
                >
                  <motion.img
                    alt={project.name}
                    className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000 will-change-[filter,transform]"
                    src={project.image}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.div>
              </div>
              <motion.div
                className="md:col-span-5 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 z-20 mt-[-40px] md:mt-0"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <div className="bg-white/95 p-10 md:p-14 border border-[#2c241b]/10 shadow-2xl">
                  <div className="mb-10">
                    <h3 className="text-4xl font-headline font-bold text-[#2c241b] tracking-tighter uppercase mb-2">{project.name}</h3>
                    <p className="text-[10px] font-bold text-primary tracking-[0.3em] uppercase">{project.subtitle}</p>
                  </div>
                  <p className="text-[#5c5248] text-sm leading-relaxed mb-10 font-light border-l border-primary/50 pl-6">
                    {project.description}
                  </p>
                  <div className="flex gap-12 mb-10">
                    <div>
                      <span className="block text-[8px] text-[#2c241b]/50 uppercase tracking-widest mb-2 font-bold">Coord.</span>
                      <span className="text-[11px] font-mono text-primary uppercase tracking-tighter">{project.coord}</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-[#2c241b]/50 uppercase tracking-widest mb-2 font-bold">Status</span>
                      <span className="text-[11px] font-mono text-[#2c241b] uppercase">{project.status}</span>
                    </div>
                  </div>
                  <motion.button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-4 text-[10px] font-black text-[#2c241b] tracking-[0.4em] uppercase cursor-pointer hover:text-primary transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    Ver Detalhes
                    <span className="material-symbols-outlined text-primary text-xl">arrow_right_alt</span>
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-48 flex flex-col items-center gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.button
            className="px-20 py-8 bg-transparent border border-[#2c241b]/30 text-[#2c241b] hover:bg-[#2c241b] hover:text-[#e8e4dc] transition-all text-[11px] font-black tracking-[0.5em] uppercase group"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Acessar Portfolio — 012 / 044
          </motion.button>
          <p className="text-[#2c241b]/40 text-[9px] tracking-widest uppercase font-mono">Acesso restrito para parceiros certificados</p>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-60 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="absolute inset-0 bg-[#2c241b]/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#e8e4dc] border border-[#2c241b]/10 rounded-2xl shadow-2xl z-10"
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#2c241b]/10 rounded-full flex items-center justify-center text-[#2c241b] hover:bg-[#2c241b] hover:text-[#e8e4dc] transition-colors"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
              <div className="aspect-[16/9] overflow-hidden rounded-t-2xl">
                <img
                  alt={selectedProject.name}
                  className="w-full h-full object-cover"
                  src={selectedProject.image}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-8 md:p-12">
                <p className="text-primary text-[10px] font-bold tracking-[0.5em] uppercase mb-2">
                  {selectedProject.subtitle}
                </p>
                <h3 className="text-3xl md:text-4xl font-headline font-bold text-[#2c241b] tracking-tighter uppercase mb-6">
                  {selectedProject.name}
                </h3>
                <p className="text-[#5c5248] text-sm leading-relaxed font-light mb-10">
                  {selectedProject.description}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 py-6 border-t border-b border-[#2c241b]/10">
                  <div>
                    <span className="block text-[8px] text-[#2c241b]/50 uppercase tracking-widest font-bold mb-2">Local</span>
                    <span className="text-xs font-mono text-primary">{selectedProject.coord}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] text-[#2c241b]/50 uppercase tracking-widest font-bold mb-2">Área</span>
                    <span className="text-xs font-mono text-[#2c241b]">{selectedProject.area}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] text-[#2c241b]/50 uppercase tracking-widest font-bold mb-2">Tipologia</span>
                    <span className="text-xs font-mono text-[#2c241b]">{selectedProject.typology}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] text-[#2c241b]/50 uppercase tracking-widest font-bold mb-2">Status</span>
                    <span className="text-xs font-mono text-[#2c241b]">{selectedProject.status}</span>
                  </div>
                </div>

                <div className="mb-10">
                  <span className="block text-[9px] text-[#2c241b]/50 uppercase tracking-widest font-bold mb-3">Serviços Envolvidos</span>
                  <p className="text-[#5c5248] text-sm font-light">{selectedProject.services}</p>
                </div>

                <motion.button
                  className="w-full py-4 bg-primary text-white text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-primary/80 transition-colors rounded-lg flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Solicitar Projeto Similar
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
