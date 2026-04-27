import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Análise',
    desc: 'Levantamento topográfico e geológico para compreender as particularidades do terreno. Mapeamos orientação solar, padrões de vento e a história cultural do local para embasar o projeto.',
    items: ['Análise do Terreno', 'Dados Ambientais', 'Síntese do Contexto'],
  },
  {
    num: '02',
    title: 'Conceito',
    desc: 'Traduzimos a análise em volumes e formas. Definimos vazios espaciais priorizando a luz, as sombras e a circulação interna para criar experiências sensoriais únicas.',
    items: ['Modelagem Volumétrica', 'Fenomenologia', 'Diagramação Espacial'],
  },
  {
    num: '03',
    title: 'Materialidade',
    desc: 'Selecionamos materiais com base em sua honestidade tátil e durabilidade — concreto aparente, metais, pedras naturais — garantindo longevidade através das gerações.',
    items: ['Honestidade Tectônica', 'Texturas e Superfícies', 'Durabilidade'],
  },
  {
    num: '04',
    title: 'Execução',
    desc: 'Montagem de precisão com acompanhamento rigoroso. Cada detalhe é executado com acuidade milimétrica, alinhado à visão original de permanência e qualidade arquitetônica.',
    items: ['Detalhamento Técnico', 'Rigor Estrutural', 'Acompanhamento de Obra'],
  },
];

export default function BlueprintSection() {
  return (
    <section className="relative py-32 md:py-48 px-6 md:px-12 bg-[#1a1510] overflow-hidden">
      <div className="glow-orb top-[-100px] left-[-100px]"></div>
      <div className="glow-orb bottom-[-200px] right-[-100px]" style={{ background: 'radial-gradient(circle, rgba(232, 228, 220, 0.05) 0%, transparent 70%)', width: '800px', height: '800px' }}></div>
      <div className="glow-orb top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ background: 'radial-gradient(circle, rgba(255, 255, 255, 0.02) 0%, transparent 60%)' }}></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="max-w-2xl">
            <p className="text-[#e8e4dc] text-xs font-bold tracking-[0.4em] uppercase mb-6">Processo</p>
            <h2 className="text-5xl md:text-8xl text-white font-headline font-bold tracking-tighter leading-none">NOSSO MÉTODO.</h2>
          </div>
          <p className="text-white/60 text-sm max-w-xs font-light tracking-wide uppercase">
            Uma sequência rigorosa do projeto arquitetônico, da concepção à realização.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-white/10">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="bg-[#1a1510] p-10 md:p-12 hover:bg-white/[0.04] transition-colors group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <motion.span
                className="text-[#e8e4dc] text-sm font-bold block mb-12 font-headline"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 + 0.3 }}
              >
                {step.num}
              </motion.span>
              <h3 className="text-white text-2xl font-bold mb-6 tracking-tight uppercase">{step.title}</h3>
              <div className="space-y-4">
                <p className="text-white/70 text-xs leading-relaxed font-light">
                  {step.desc}
                </p>
                <ul className="text-[10px] text-[#e8e4dc]/80 space-y-1 font-bold tracking-wider uppercase">
                  {step.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase">Engenharia Rigorosa / Intenção Artística</p>
          <motion.button
            className="px-10 py-4 border border-[#e8e4dc] text-[#e8e4dc] hover:bg-[#e8e4dc] hover:text-[#1a1510] transition-all text-xs font-bold tracking-widest uppercase"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Ver Metodologia Completa
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
