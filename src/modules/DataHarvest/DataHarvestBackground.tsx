import { motion } from "motion/react";
import { useEffect, useState } from "react";

const DataStream = ({ delay, x }: { delay: number; x: string }) => {
  return (
    <motion.div
      className="absolute top-0 w-[1px] bg-gradient-to-b from-transparent via-[var(--color-module-5)] to-transparent opacity-20"
      style={{ left: x, height: "100%" }}
      initial={{ y: "-100%" }}
      animate={{ y: "100%" }}
      transition={{
        duration: 3 + Math.random() * 2,
        repeat: Infinity,
        ease: "linear",
        delay: delay,
      }}
    />
  );
};

const FloatingIcon = ({
  icon,
  x,
  y,
  delay,
}: {
  icon: string;
  x: string;
  y: string;
  delay: number;
}) => (
  <motion.div
    className="absolute text-[var(--color-module-5)] opacity-10 text-4xl font-mono"
    style={{ left: x, top: y }}
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{
      opacity: [0, 0.2, 0],
      scale: [0.5, 1, 0.5],
      y: ["-20px", "20px"],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      delay: delay,
      ease: "easeInOut",
    }}
  >
    {icon}
  </motion.div>
);

export const DataHarvestBackground = () => {
  const [streams, setStreams] = useState<number[]>([]);

  useEffect(() => {
    setStreams(Array.from({ length: 20 }, (_, i) => i));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-module-5) 1px, transparent 1px), linear-gradient(90deg, var(--color-module-5) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Data Streams */}
      {streams.map((i) => (
        <DataStream
          key={i}
          delay={Math.random() * 5}
          x={`${Math.random() * 100}%`}
        />
      ))}

      {/* Floating Data Symbols */}
      <FloatingIcon icon="$" x="10%" y="20%" delay={0} />
      <FloatingIcon icon="@" x="80%" y="15%" delay={1} />
      <FloatingIcon icon="{}" x="30%" y="60%" delay={2} />
      <FloatingIcon icon="ID" x="70%" y="70%" delay={3} />
      <FloatingIcon icon="GPS" x="50%" y="40%" delay={1.5} />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-transparent to-[var(--background)]" />
    </div>
  );
};
