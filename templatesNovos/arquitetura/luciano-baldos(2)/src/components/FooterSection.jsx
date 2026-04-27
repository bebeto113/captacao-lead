import { motion } from 'framer-motion';

export default function FooterSection() {
  return (
    <footer className="relative bg-[#1a1510] py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      {/* Background lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] bg-[radial-gradient(ellipse,_rgba(56,102,65,0.12)_0%,_rgba(56,102,65,0.04)_40%,_transparent_70%)] transform-gpu"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(74,124,89,0.08)_0%,_transparent_70%)] transform-gpu"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle,_rgba(27,51,36,0.06)_0%,_transparent_70%)] transform-gpu"></div>
      </div>

      <div className="absolute inset-0 opacity-[0.02] blueprint-grid pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* CTA row */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <motion.div
              className="inline-flex items-center gap-4 mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-[1px] bg-primary"></span>
              <span className="text-xs tracking-[0.4em] font-bold text-primary uppercase">Sua vez</span>
            </motion.div>
            <h2 className="text-3xl md:text-5xl text-white font-headline font-bold tracking-tighter uppercase leading-[0.95]">
              Vamos conversar<br />sobre o seu projeto
            </h2>
          </div>
          <motion.div
            className="flex flex-col gap-6 md:items-end"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a
              className="text-lg md:text-xl text-white/90 hover:text-primary transition-colors font-medium tracking-wide"
              href="mailto:contato@lucianobaldo.com.br"
            >
              contato@lucianobaldo.com.br
            </a>
            <motion.a
              className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-primary border-b border-primary/40 pb-1 hover:border-primary transition-colors"
              href="#contato"
              whileHover={{ x: 4 }}
            >
              Iniciar um projeto
              <span className="material-symbols-outlined text-base">arrow_right_alt</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-16"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />

        {/* Info grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 }, },
          }}
        >
          {/* Brand */}
          <motion.div
            className="md:col-span-1"
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          >
            <div className="text-3xl font-black text-white mb-4 font-headline tracking-tighter">
              LB<span className="text-primary">.</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              Criamos espaços que contam histórias.
            </p>
          </motion.div>

          {/* Social */}
          <motion.div
            className="flex flex-col gap-4"
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          >
            <h5 className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary">Social</h5>
            <div className="space-y-2">
              <a className="block text-sm text-white/50 hover:text-white transition-colors font-light" href="#">Instagram</a>
              <a className="block text-sm text-white/50 hover:text-white transition-colors font-light" href="#">Facebook</a>
              <a className="block text-sm text-white/50 hover:text-white transition-colors font-light" href="#">LinkedIn</a>
            </div>
          </motion.div>

          {/* Studio */}
          <motion.div
            className="flex flex-col gap-4"
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          >
            <h5 className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary">Escritório</h5>
            <div className="space-y-2 text-sm text-white/50 font-light leading-relaxed">
              <p>Luciano Baldo Arquitetura</p>
              <p>São Paulo, SP — Brasil</p>
              <p>CEP 01000-000</p>
            </div>
          </motion.div>

          {/* Legal */}
          <motion.div
            className="flex flex-col gap-4"
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          >
            <h5 className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary">Links</h5>
            <div className="space-y-2">
              <a className="block text-sm text-white/50 hover:text-white transition-colors font-light" href="#sobre">Sobre nós</a>
              <a className="block text-sm text-white/50 hover:text-white transition-colors font-light" href="#portfolio">Portfolio</a>
              <a className="block text-sm text-white/50 hover:text-white transition-colors font-light" href="#servicos">Serviços</a>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="mt-20 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <span className="text-[11px] text-white/30 tracking-widest uppercase font-label">
            © {new Date().getFullYear()} Luciano Baldo Arquitetura
          </span>
          <span className="text-[11px] text-white/30 tracking-widest uppercase font-label">
            Criar e transformar espaços
          </span>
        </motion.div>
      </div>
    </footer>
  );
}
