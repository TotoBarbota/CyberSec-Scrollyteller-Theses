import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Section } from '../../components/ui/Section';
import { Heading, Body } from '../../components/ui/Text';
import { THEME } from '../../styles/theme';

export function BootSequence() {
    const [bootStep, setBootStep] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setBootStep(prev => (prev < 5 ? prev + 1 : prev));
        }, 600);
        return () => clearInterval(timer);
    }, []);

    return (
        <Section themeColor={THEME.colors.modules.boot} className="bg-black">
            <div className="flex flex-col items-center justify-center text-center space-y-8 z-10">
                <div className="h-32 flex flex-col justify-end font-mono text-xs md:text-sm text-gray-500 mb-4 space-y-1 text-left w-full max-w-md mx-auto opacity-70">
                    {bootStep >= 0 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>&gt; INITIALIZING KERNEL... OK</motion.div>}
                    {bootStep >= 1 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>&gt; LOADING MODULES... OK</motion.div>}
                    {bootStep >= 2 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>&gt; ESTABLISHING SECURE CONNECTION... OK</motion.div>}
                    {bootStep >= 3 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>&gt; MOUNTING FILESYSTEM... OK</motion.div>}
                    {bootStep >= 4 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-500">&gt; SYSTEM READY</motion.div>}
                </div>

                {bootStep >= 5 && (
                    <>
                        <Heading delay={0.2} className="text-white">
                            SYSTEM <span className="text-gray-500">ONLINE</span>
                        </Heading>

                        <Body delay={0.4}>
                            Welcome to the digital infrastructure.
                            <br />
                            Scroll to begin the diagnostic.
                        </Body>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5, duration: 1 }}
                            className="absolute bottom-12"
                        >
                            <div className="flex flex-col items-center gap-2">
                                <span className="text-[10px] font-mono text-gray-600 tracking-widest uppercase">Scroll</span>
                                <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
                            </div>
                        </motion.div>
                    </>
                )}
            </div>
        </Section>
    );
}
