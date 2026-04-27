import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isDarkBg, setIsDarkBg] = useState(true);

    // Bloqueio de Scroll (Atenção total ao Overflow)
    useEffect(() => {
        if (isOpen) {
            document.documentElement.style.overflow = 'hidden';
            document.body.style.overflow = 'hidden';
        } else {
            document.documentElement.style.overflow = '';
            document.body.style.overflow = '';
        }
    }, [isOpen]);

    // Detectar cor de fundo baseado na seção
    useEffect(() => {
        const detectBgColor = () => {
            const sections = document.querySelectorAll('section');
            let currentBgIsDark = true;

            sections.forEach(section => {
                const rect = section.getBoundingClientRect();
                // Se a seção está no topo da página
                if (rect.top <= 100 && rect.bottom > 0) {
                    const bgColor = window.getComputedStyle(section).backgroundColor;
                    // Detectar se é cor escura ou clara
                    const rgb = bgColor.match(/\d+/g);
                    if (rgb) {
                        const brightness = (parseInt(rgb[0]) * 299 + parseInt(rgb[1]) * 587 + parseInt(rgb[2]) * 114) / 1000;
                        currentBgIsDark = brightness < 128;
                    }
                }
            });

            setIsDarkBg(currentBgIsDark);
        };

        window.addEventListener('scroll', detectBgColor);
        detectBgColor(); // Chamar na montagem
        return () => window.removeEventListener('scroll', detectBgColor);
    }, []);

    const menuItems = [
        { id: "01", label: "Início", link: "#" },
        { id: "02", label: "Projetos", link: "#" },
        { id: "03", label: "O Estúdio", link: "#" },
        { id: "04", label: "Manifesto", link: "#" },
        { id: "05", label: "Contato", link: "#" },
    ];

    return (
        <>
            {/* BARRA FIXA SUPERIOR */}
            <header
                className={`fixed top-0 left-0 w-full z-[110] px-8 md:px-16 py-8 md:py-12 flex items-center pointer-events-none ${isOpen ? 'justify-between' : 'justify-end'}`}>

                {/* Logo - Visível apenas quando aberto ou conforme sua lógica original */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isOpen ? 1 : 0 }}
                    className={`font-sans-elite text-[10px] tracking-[0.5em] uppercase font-bold pointer-events-auto cursor-pointer transition-colors duration-500 text-white`}
                >
                    Paloma Correa
                </motion.div>

                {/* CONTAINER DE ÍCONES (Direita) */}
                <div className="flex items-center gap-6 md:gap-10 pointer-events-auto">

                    {/* ÍCONE DE CONTATO (Novo) */}
                    <motion.a
                        href="https://wa.me/5516993126404"
                        target="_blank"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className={`transition-colors duration-500 ${isOpen ? 'text-white' : isDarkBg ? 'text-white' : 'text-[#1A1A1A]'}`}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.63 1.438h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                    </motion.a>

                    {/* Menu Trigger */}
                    <div
                        onClick={() => setIsOpen(!isOpen)}
                        className="group cursor-pointer flex flex-col items-end gap-2 p-2 z-[120]"
                    >
                        <motion.div
                            animate={isOpen ? { rotate: 45, y: 5, backgroundColor: "#fff" } : { rotate: 0, y: 0, backgroundColor: isDarkBg ? "#fff" : "#1A1A1A" }}
                            className="w-8 h-[2px] transition-transform duration-500"
                        />
                        <motion.div
                            animate={isOpen ? { rotate: -45, y: -5, width: "32px", backgroundColor: "#fff" } : { rotate: 0, y: 0, width: "20px", backgroundColor: isDarkBg ? "#fff" : "#1A1A1A" }}
                            className="h-[2px] transition-all duration-500"
                        />
                    </div>
                </div>
            </header>

            {/* OVERLAY DE FUNDO */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-md"
                        onClick={() => setIsOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* PAINEL DO MENU */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        onClick={(e) => e.stopPropagation()}
                        initial={window.innerWidth > 768
                            ? { clipPath: 'circle(0% at 100% 0%)', opacity: 0 }
                            : { y: "100%", x: "-50%", opacity: 0 }
                        }
                        animate={window.innerWidth > 768
                            ? { clipPath: 'circle(150% at 100% 0%)', opacity: 1 }
                            : { y: "0%", x: "-50%", opacity: 1 }
                        }
                        exit={window.innerWidth > 768
                            ? { clipPath: 'circle(0% at 100% 0%)', opacity: 0 }
                            : { y: "100%", x: "-50%", opacity: 0 }
                        }
                        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                        className={`
                            fixed z-[105] 
                            ${window.innerWidth > 768
                                ? 'right-0 top-0 w-full md:w-[550px] h-full'
                                : 'bottom-8 left-1/2 w-[90%] h-[80%]'} 
                            bg-white/5 backdrop-blur-3xl border border-white/10
                            flex flex-col justify-center px-12 md:px-24
                        `}
                    >
                        <nav className="flex flex-col">
                            {menuItems.map((item, index) => (
                                <React.Fragment key={item.id}>
                                    <motion.a
                                        href={item.link}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 + index * 0.1 }}
                                        onClick={() => setIsOpen(false)}
                                        className="group flex items-baseline gap-6 w-full py-6 md:py-8"
                                    >
                                        <span className="font-sans-elite text-[10px] text-white/20 font-bold tracking-widest">
                                            {item.id}
                                        </span>
                                        <span className="font-serif-elite text-3xl md:text-5xl text-white group-hover:italic group-hover:pl-4 transition-all duration-700 ease-out">
                                            {item.label}
                                        </span>
                                    </motion.a>
                                    {/* DIVISÓRIA (Exceto no último item) */}
                                    {index !== menuItems.length - 1 && (
                                        <div className="w-full h-[1px] bg-white/5" />
                                    )}
                                </React.Fragment>
                            ))}
                        </nav>

                        <div className="absolute left-0 top-0 w-[1px] h-full bg-white/5 hidden md:block" />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;