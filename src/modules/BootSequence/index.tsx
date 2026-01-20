import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { Section } from "../../components/ui/Section";
import { THEME } from "../../styles/theme";
import { BootBackground } from "./BootBackground";

interface BootSequenceProps {
  onStart?: () => void;
}

export function BootSequence({ onStart }: BootSequenceProps) {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const backgroundOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => Math.min(100, prev + 3));
    }, 80);
    return () => clearInterval(timer);
  }, []);

  const ready = progress >= 100;

  return (
    <Section
      themeColor={THEME.colors.modules.boot}
      className="relative overflow-hidden"
      disableAnimation
    >
      <div ref={containerRef} className="relative w-full">
        <motion.div
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{ opacity: backgroundOpacity }}
        >
          <BootBackground />
        </motion.div>

        <div className="relative z-10 w-full max-w-xl mx-auto space-y-6 text-center">
          <p className="text-[10px] font-mono uppercase tracking-[0.28em] text-gray-500">
            Loading
          </p>

          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary,#129934)] via-[var(--color-cyan,#00ffff)] to-[var(--color-accent,#ff0055)]"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            />
          </div>
          <div className="text-xs font-mono text-gray-500">
            {Math.round(progress)}%
          </div>

          <AnimatePresence>
            {ready && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                onClick={onStart}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-mono uppercase tracking-[0.22em] text-white hover:border-white/30 hover:bg-white/10 transition"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--color-cyan,#00ffff)] animate-pulse" />
                Start from the beginning
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
