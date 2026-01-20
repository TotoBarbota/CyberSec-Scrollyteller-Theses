import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface NeuralBackgroundProps {
  intensity?: number;
}

interface Neuron {
  x: number;
  y: number;
  vx: number;
  vy: number;
  connections: number[];
  pulsePhase: number;
  size: number;
  layer: number;
}

interface Synapse {
  from: number;
  to: number;
  strength: number;
  firing: boolean;
  fireProgress: number;
  fireSpeed: number;
  lastFired: number;
}

export function NeuralBackground({ intensity = 0.4 }: NeuralBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let neurons: Neuron[] = [];
    let synapses: Synapse[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      init();
    };

    const init = () => {
      neurons = [];
      synapses = [];

      // Create neurons in a brain-like cluster pattern
      const neuronCount = 36 + Math.floor(intensity * 28);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const maxRadius = Math.min(canvas.width, canvas.height) * 0.38;

      for (let i = 0; i < neuronCount; i++) {
        // Create clusters that look like brain regions
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * maxRadius;
        const clusterOffset = Math.sin(angle * 3) * 35;

        neurons.push({
          x: centerX + Math.cos(angle) * (radius + clusterOffset),
          y: centerY + Math.sin(angle) * (radius + clusterOffset) * 0.7,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          connections: [],
          pulsePhase: Math.random() * Math.PI * 2,
          size: Math.random() * 3 + 2,
          layer: Math.floor(Math.random() * 3),
        });
      }

      // Create synaptic connections
      neurons.forEach((neuron, idx) => {
        const connectionCount = 1 + Math.floor(Math.random() * 2);
        const nearby = neurons
          .map((n, i) => ({
            dist: Math.hypot(n.x - neuron.x, n.y - neuron.y),
            idx: i,
          }))
          .filter((n) => n.dist > 0 && n.dist < 180)
          .sort((a, b) => a.dist - b.dist)
          .slice(0, connectionCount * 2);

        nearby.forEach((target) => {
          if (Math.random() > 0.5 && !neuron.connections.includes(target.idx)) {
            neuron.connections.push(target.idx);
            synapses.push({
              from: idx,
              to: target.idx,
              strength: Math.random() * 0.5 + 0.3,
              firing: false,
              fireProgress: 0,
              fireSpeed: 0.02 + Math.random() * 0.03,
              lastFired: 0,
            });
          }
        });
      });
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const time = Date.now() * 0.001;

      // Subtle movement of neurons
      neurons.forEach((neuron) => {
        neuron.x += neuron.vx;
        neuron.y += neuron.vy;

        // Bounce off edges gently
        if (neuron.x < 50 || neuron.x > canvas.width - 50) neuron.vx *= -1;
        if (neuron.y < 50 || neuron.y > canvas.height - 50) neuron.vy *= -1;

        // Add some wandering
        neuron.vx += (Math.random() - 0.5) * 0.02;
        neuron.vy += (Math.random() - 0.5) * 0.02;
        neuron.vx *= 0.99;
        neuron.vy *= 0.99;
      });

      // Draw synaptic connections
      synapses.forEach((synapse) => {
        const from = neurons[synapse.from];
        const to = neurons[synapse.to];
        if (!from || !to) return;

        // Draw base connection (dendrite-like curve)
        const midX = (from.x + to.x) / 2 + Math.sin(time + synapse.from) * 20;
        const midY = (from.y + to.y) / 2 + Math.cos(time + synapse.to) * 20;

        ctx.strokeStyle = `rgba(139, 92, 246, ${
          0.08 * synapse.strength * intensity
        })`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.quadraticCurveTo(midX, midY, to.x, to.y);
        ctx.stroke();

        // Randomly fire synapses
        if (
          !synapse.firing &&
          Math.random() < 0.0015 * intensity &&
          time - synapse.lastFired > 2.2
        ) {
          synapse.firing = true;
          synapse.fireProgress = 0;
        }

        // Animate firing
        if (synapse.firing) {
          synapse.fireProgress += synapse.fireSpeed * (1 + intensity);

          // Calculate position along the curve
          const t = synapse.fireProgress;
          const x =
            (1 - t) * (1 - t) * from.x + 2 * (1 - t) * t * midX + t * t * to.x;
          const y =
            (1 - t) * (1 - t) * from.y + 2 * (1 - t) * t * midY + t * t * to.y;

          // Draw firing pulse
          const pulseGradient = ctx.createRadialGradient(x, y, 0, x, y, 15);
          pulseGradient.addColorStop(0, "rgba(167, 139, 250, 0.7)");
          pulseGradient.addColorStop(0.5, "rgba(139, 92, 246, 0.35)");
          pulseGradient.addColorStop(1, "rgba(139, 92, 246, 0)");
          ctx.fillStyle = pulseGradient;
          ctx.beginPath();
          ctx.arc(x, y, 15, 0, Math.PI * 2);
          ctx.fill();

          // Trail effect
          for (let i = 1; i <= 3; i++) {
            const trailT = Math.max(0, t - i * 0.11);
            const trailX =
              (1 - trailT) * (1 - trailT) * from.x +
              2 * (1 - trailT) * trailT * midX +
              trailT * trailT * to.x;
            const trailY =
              (1 - trailT) * (1 - trailT) * from.y +
              2 * (1 - trailT) * trailT * midY +
              trailT * trailT * to.y;

            ctx.fillStyle = `rgba(167, 139, 250, ${0.16 / i})`;
            ctx.beginPath();
            ctx.arc(trailX, trailY, 8 / i, 0, Math.PI * 2);
            ctx.fill();
          }

          if (synapse.fireProgress >= 1) {
            synapse.firing = false;
            synapse.lastFired = time;

            // Trigger connected neurons to fire
            const targetNeuron = neurons[synapse.to];
            if (targetNeuron) {
              targetNeuron.pulsePhase = time;
            }
          }
        }
      });

      // Draw neurons
      neurons.forEach((neuron, idx) => {
        const pulse = Math.sin(time * 3 + neuron.pulsePhase) * 0.5 + 0.5;
        const recentlyActivated = synapses.some(
          (s) => s.to === idx && s.firing
        );
        const glowIntensity = recentlyActivated ? 1 : pulse * 0.5;

        // Outer glow (soma glow)
        const gradient = ctx.createRadialGradient(
          neuron.x,
          neuron.y,
          0,
          neuron.x,
          neuron.y,
          neuron.size * 6
        );
        gradient.addColorStop(
          0,
          `rgba(167, 139, 250, ${0.26 * glowIntensity * intensity})`
        );
        gradient.addColorStop(
          0.5,
          `rgba(139, 92, 246, ${0.09 * glowIntensity * intensity})`
        );
        gradient.addColorStop(1, "rgba(139, 92, 246, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(neuron.x, neuron.y, neuron.size * 6, 0, Math.PI * 2);
        ctx.fill();

        // Neuron body (soma)
        const bodyGradient = ctx.createRadialGradient(
          neuron.x - neuron.size * 0.3,
          neuron.y - neuron.size * 0.3,
          0,
          neuron.x,
          neuron.y,
          neuron.size
        );
        bodyGradient.addColorStop(
          0,
          `rgba(192, 168, 252, ${0.8 + glowIntensity * 0.2})`
        );
        bodyGradient.addColorStop(
          1,
          `rgba(139, 92, 246, ${0.5 + glowIntensity * 0.3})`
        );
        ctx.fillStyle = bodyGradient;
        ctx.beginPath();
        ctx.arc(
          neuron.x,
          neuron.y,
          neuron.size * (1 + glowIntensity * 0.3),
          0,
          Math.PI * 2
        );
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      <canvas ref={canvasRef} className="w-full h-full" />

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />

      {/* Vignette effect */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.8) 100%)",
        }}
      />
    </motion.div>
  );
}
