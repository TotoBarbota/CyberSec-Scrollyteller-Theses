import { motion } from "framer-motion";

export function BootBackground() {
  const pulses = Array.from({ length: 3 }).map((_, index) => (
    <motion.div
      // Use staggered timing so the pulses feel like diagnostic sweeps
      key={index}
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(circle at 50% 20%, rgba(0, 255, 255, 0.2), transparent 45%)",
      }}
      initial={{ scale: 0.6, opacity: 0.4 }}
      animate={{ scale: 1.4, opacity: 0 }}
      transition={{
        duration: 6,
        delay: index * 1.2,
        repeat: Infinity,
        ease: "easeOut",
      }}
    />
  ));

  return (
    <div className="relative w-full h-full bg-black pointer-events-none">
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(0, 255, 255, 0.18), transparent 40%), radial-gradient(circle at 80% 10%, rgba(255, 0, 85, 0.14), transparent 35%), radial-gradient(circle at 50% 80%, rgba(18, 153, 52, 0.16), transparent 45%)",
          backgroundSize: "160% 160%",
        }}
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0, 255, 179, 0.08) 0px, rgba(0, 255, 179, 0.08) 2px, transparent 2px, transparent 4px)",
          backgroundSize: "100% 12px",
          mixBlendMode: "screen",
        }}
        animate={{ backgroundPositionY: ["0%", "100%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(0, 255, 255, 0.08) 0px, rgba(0, 255, 255, 0.08) 1px, transparent 1px, transparent 30px)",
        }}
        animate={{ backgroundPositionX: ["0%", "100%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />

      {pulses}

      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-80" />
    </div>
  );
}
