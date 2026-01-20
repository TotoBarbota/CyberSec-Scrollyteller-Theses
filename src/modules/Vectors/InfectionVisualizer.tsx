import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface InfectionVisualizerProps {
  intensity?: number; // 0 to 1
  colorMode?: "orange" | "red" | "mixed";
}

export function InfectionVisualizer({
  intensity = 0.2,
  colorMode = "orange",
}: InfectionVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Keep the animation running once and smoothly react to prop changes.
  const targetIntensityRef = useRef(intensity);
  const colorModeRef = useRef(colorMode);

  useEffect(() => {
    targetIntensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    colorModeRef.current = colorMode;
  }, [colorMode]);

  useEffect(() => {
    const canvasInstance = canvasRef.current;
    if (!canvasInstance) return;
    const canvasElement: HTMLCanvasElement = canvasInstance;

    const context = canvasElement.getContext("2d");
    if (!context) return;
    const ctx: CanvasRenderingContext2D = context;

    let animationFrameId = 0;
    let particles: Particle[] = [];
    let currentIntensity = targetIntensityRef.current;
    let lastTime = 0;

    const resize = () => {
      canvasElement.width = canvasElement.offsetWidth;
      canvasElement.height = canvasElement.offsetHeight;
    };

    const getParticleColor = () => {
      const alpha = Math.random() * 0.5 + 0.2;
      const mode = colorModeRef.current;
      if (mode === "red") return `rgba(239, 68, 68, ${alpha})`;
      if (mode === "mixed")
        return Math.random() > 0.5
          ? `rgba(249, 115, 22, ${alpha})`
          : `rgba(239, 68, 68, ${alpha})`;
      return `rgba(249, 115, 22, ${alpha})`;
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      baseSize: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvasElement.width;
        this.y = Math.random() * canvasElement.height;
        const speed = 0.25 + Math.random() * 0.35; // Base speed, decoupled from scroll velocity
        this.vx = (Math.random() - 0.5) * speed;
        this.vy = (Math.random() - 0.5) * speed;
        this.baseSize = Math.random() * 2 + 1;
        this.size = this.baseSize;
        this.color = getParticleColor();
      }

      update(delta: number, intensityLevel: number) {
        const speedScale = 0.6 + intensityLevel * 1.2;
        const frameScale = delta / 16.67; // Normalize against ~60fps

        this.x += this.vx * speedScale * frameScale;
        this.y += this.vy * speedScale * frameScale;

        // Wrap around viewport
        if (this.x < 0) this.x = canvasElement.width;
        if (this.x > canvasElement.width) this.x = 0;
        if (this.y < 0) this.y = canvasElement.height;
        if (this.y > canvasElement.height) this.y = 0;

        // Gentle size pulse tied to intensity
        this.size = this.baseSize * (1 + intensityLevel * 0.8);
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const adjustParticleCount = (target: number) => {
      if (particles.length < target) {
        const missing = target - particles.length;
        for (let i = 0; i < missing; i++) particles.push(new Particle());
      } else if (particles.length > target) {
        particles.length = target;
      }
    };

    const animate = (timestamp: number) => {
      if (!lastTime) lastTime = timestamp;
      const delta = Math.min(60, timestamp - lastTime);
      lastTime = timestamp;

      // Smoothly approach the desired intensity to prevent scroll spikes
      currentIntensity +=
        (targetIntensityRef.current - currentIntensity) * 0.08;

      const targetCount = 70 + Math.floor(currentIntensity * 80);
      adjustParticleCount(targetCount);

      ctx.fillStyle = "rgba(10, 10, 10, 0.2)";
      ctx.fillRect(0, 0, canvasElement.width, canvasElement.height);
      ctx.lineWidth = 0.5;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update(delta, currentIntensity);
        p.draw();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 110) {
            const opacity =
              (1 - distance / 110) * 0.18 * (1 + currentIntensity);
            const mode = colorModeRef.current;
            const stroke =
              mode === "red"
                ? `rgba(239, 68, 68, ${opacity})`
                : mode === "mixed"
                ? Math.random() > 0.5
                  ? `rgba(249, 115, 22, ${opacity})`
                  : `rgba(239, 68, 68, ${opacity})`
                : `rgba(249, 115, 22, ${opacity})`;
            ctx.strokeStyle = stroke;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    resize();
    adjustParticleCount(70 + Math.floor(currentIntensity * 80));
    animationFrameId = requestAnimationFrame(animate);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="w-full h-full relative overflow-hidden"
    >
      <canvas ref={canvasRef} className="w-full h-full" />
    </motion.div>
  );
}
