import { motion } from 'framer-motion';
import luci from '../assets/luci-foto.webp';

export default function AboutSection() {
  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 bg-[#1a1510] overflow-hidden" id="sobre">
      {/* Background Illumination */}
      <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,transparent_60%)] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-[radial-gradient(circle,rgba(255,255,255,0.04)_0%,transparent_60%)] pointer-events-none"></div>
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[80vw] h-[40vw] bg-[radial-gradient(ellipse,rgba(255,255,255,0.02)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Big Serif Heading */}
        <motion.h2 
          className="text-[15vw] md:text-[11vw] font-serif text-white text-center leading-[0.8] mb-12 md:mb-20 tracking-tighter"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          SOBRE MIM
        </motion.h2>

        {/* Bento Grid */}
        <div className="border-t border-b border-white/20 flex flex-col">
          
          {/* Top Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-white/20">
            {/* Image 1 */}
            <motion.div 
              className="md:col-span-5 border-b md:border-b-0 md:border-r border-white/20 p-4 md:p-6 h-[50vh] md:h-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                alt="Luciano Baldo"
                className="w-full h-full object-cover grayscale"
                src={luci}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
            
            {/* Text 1 */}
            <motion.div 
              className="md:col-span-7 p-8 md:p-16 flex flex-col justify-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-white/70 text-sm md:text-base font-light leading-loose">
                Com 27 anos de trajetória no mercado, Luciano se destaca pela criação de projetos arquitetônicos sofisticados e funcionais. Foi sócio-fundador de um dos maiores escritórios de arquitetura de Ribeirão Preto e, há 9 anos, conduz seu próprio escritório no Edifício NEO Ribeirão.
                <br /><br />
                Ao longo dos anos, acumulou um portfólio com mais de 400 projetos, abrangendo residências de alto padrão, edifícios, hotéis e clínicas.
              </p>
            </motion.div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Text 2 */}
            <motion.div 
              className="md:col-span-7 border-b md:border-b-0 md:border-r border-white/20 p-8 md:p-16 flex flex-col justify-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="text-white/70 text-sm md:text-base font-light leading-loose mb-12">
                Com um olhar apurado para o design e a busca constante pela excelência, Luciano transforma ideias em espaços únicos, refletindo a personalidade e os desejos de cada cliente.
              </p>
              
              <div className="flex gap-12">
                <div>
                  <p className="text-3xl font-serif text-white mb-2">27 Anos</p>
                  <p className="text-[10px] text-white/50 uppercase tracking-widest">De Experiência</p>
                </div>
                <div>
                  <p className="text-3xl font-serif text-white mb-2">+400</p>
                  <p className="text-[10px] text-white/50 uppercase tracking-widest">Projetos Realizados</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Element */}
            <motion.div 
              className="md:col-span-5 p-8 md:p-16 flex items-center justify-center relative overflow-hidden min-h-[40vh]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {/* Subtle grid/texture */}
              <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/blueprint-dark.png')]"></div>
              
              {/* Large Monogram */}
              <div className="absolute font-serif text-[12rem] md:text-[18rem] text-white/[0.02] select-none pointer-events-none leading-none flex items-center justify-center">
                LB
              </div>

              {/* Rotating geometric element */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="relative z-10 text-white/20"
              >
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2v20" />
                  <path d="M2 12h20" />
                  <path d="M4.93 4.93l14.14 14.14" />
                  <path d="M19.07 4.93L4.93 19.07" />
                </svg>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
