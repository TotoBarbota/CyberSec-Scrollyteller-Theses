import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '../../lib/utils';

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
    themeColor?: string;
    disableAnimation?: boolean;
}

export function Section({ children, className, id, themeColor, disableAnimation = false }: SectionProps) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95]);

    const content = (
        <div className="w-full max-w-7xl mx-auto">
            {children}
        </div>
    );

    return (
        <section
            ref={ref}
            id={id}
            className={cn(
                "relative min-h-screen w-full flex flex-col items-center justify-center p-6 snap-center",
                className
            )}
            style={{
                // @ts-ignore - Custom property for dynamic theming if needed
                "--section-theme": themeColor
            }}
        >
            {disableAnimation ? content : (
                <motion.div style={{ opacity, scale }} className="w-full max-w-7xl mx-auto">
                    {children}
                </motion.div>
            )}
        </section>
    );
}
