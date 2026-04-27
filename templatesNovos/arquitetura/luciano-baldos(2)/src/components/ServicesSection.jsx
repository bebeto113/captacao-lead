import { motion } from 'framer-motion';

const services = [
  {
    icon: 'apartment',
    title: 'Projetos Arquitetônicos',
    desc: 'Concepção e desenvolvimento de projetos residenciais e comerciais com foco em design atemporal e funcionalidade.',
  },
  {
    icon: 'chair',
    title: 'Design de Interiores',
    desc: 'Criação de ambientes internos que refletem a personalidade do cliente, priorizando conforto e estética.',
  },
  {
    icon: 'event_note',
    title: 'Consultoria e Viabilidade',
    desc: 'Análise técnica e estética para garantir a melhor execução e aproveitamento do seu espaço.',
  },
  {
    icon: 'tune',
    title: 'Soluções Personalizadas',
    desc: 'Abordagem única com soluções projetadas para atender de maneira precisa e individualizada às necessidades de cada cliente.',
  },
  {
    icon: 'speed',
    title: 'Otimização',
    desc: 'Comprometemo-nos com a otimização contínua, melhorando a excelência em todos os processos e buscando a eficiência máxima.',
  },
  {
    icon: 'workspace_premium',
    title: 'Acompanhamento de Obra',
    desc: 'Presença robusta e consolidada na execução, com compromisso duradouro em excelência e inovação na arquitetura.',
    highlight: true,
  },
];

export default function ServicesSection() {
  return (
    <section className="relative py-32 md:py-56 px-6 md:px-12 bg-[#e8e4dc] technical-grid-light overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="flex flex-col items-center mb-24 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="flex items-center gap-4 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="w-16 h-[1px] bg-primary"></span>
            <span className="text-primary text-xs font-bold tracking-[0.5em] uppercase">Serviços</span>
            <span className="w-16 h-[1px] bg-primary"></span>
          </motion.div>
          <motion.h2
            className="text-5xl md:text-8xl font-headline font-black tracking-tighter text-[#2c241b] uppercase leading-none"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            NOSSA EXPERTISE.
          </motion.h2>
          <motion.p
            className="mt-12 text-[#5c5248] text-lg font-light leading-relaxed max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Transformando visões em espaços com excelência, inovação e compromisso com a qualidade.
          </motion.p>
        </motion.div>

        <div className="flex flex-col md:grid md:grid-cols-3 gap-x-8 gap-y-8 md:gap-x-10 md:gap-y-10">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className={`group ${s.highlight ? 'bg-primary/5 border border-primary/20' : 'bg-[#dcd8d0]'} rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300 flex gap-4 md:block items-start`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <motion.div
                className="w-10 h-10 bg-primary/10 md:mb-6 rounded-full flex items-center justify-center shrink-0"
                whileHover={{ scale: 1.15 }}
              >
                <span className="material-symbols-outlined text-primary text-xl">{s.icon}</span>
              </motion.div>
              <div>
                <h3 className="text-base font-headline font-bold text-[#2c241b] tracking-tighter uppercase mb-2">{s.title}</h3>
                <p className="text-[#5c5248] text-sm leading-relaxed font-light">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-24 pt-12 border-t border-stone-100 flex flex-col items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <a className="text-[#2c241b] text-[11px] font-black tracking-[0.4em] uppercase border-b-2 border-primary pb-2 hover:opacity-70 transition-opacity" href="#">Solicite Serviços</a>
        </motion.div>
      </div>
    </section>
  );
}
