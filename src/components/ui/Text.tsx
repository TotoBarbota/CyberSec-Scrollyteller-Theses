import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface TextProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}

export function Heading({ children, className, delay = 0 }: TextProps) {
    return (
        <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
                "text-4xl md:text-6xl font-bold tracking-tighter mb-6",
                className
            )}
        >
            {children}
        </motion.h2>
    );
}

export function Body({ children, className, delay = 0.1 }: TextProps) {
    return (
        <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
                "text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl",
                className
            )}
        >
            {children}
        </motion.p>
    );
}

export function Code({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <code className={cn(
            "font-mono text-sm bg-white/5 px-1.5 py-0.5 rounded-none border border-white/10 text-indigo-400",
            className
        )}>
            {children}
        </code>
    );
}
