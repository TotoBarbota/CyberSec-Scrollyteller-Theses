import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface CircuitBackgroundProps {
  intensity?: number;
}

export function CircuitBackground({ intensity = 0.5 }: CircuitBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let nodes: Node[] = [];
    let dataPackets: DataPacket[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      init();
    };

    interface Node {
      x: number;
      y: number;
      connections: number[];
      pulsePhase: number;
      size: number;
    }

    interface DataPacket {
      fromNode: number;
      toNode: number;
      progress: number;
      speed: number;
      color: string;
    }

    const init = () => {
      nodes = [];
      dataPackets = [];

      // Create grid of nodes
      const gridSize = 80;
      const cols = Math.ceil(canvas.width / gridSize) + 1;
      const rows = Math.ceil(canvas.height / gridSize) + 1;

      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          // Add some randomness to positions
          const offsetX = (Math.random() - 0.5) * 20;
          const offsetY = (Math.random() - 0.5) * 20;

          nodes.push({
            x: j * gridSize + offsetX,
            y: i * gridSize + offsetY,
            connections: [],
            pulsePhase: Math.random() * Math.PI * 2,
            size: Math.random() * 2 + 2,
          });
        }
      }

      // Create connections (circuit traces)
      nodes.forEach((node) => {
        const maxConnections = 2 + Math.floor(Math.random() * 2);
        for (let c = 0; c < maxConnections; c++) {
          // Connect to nearby nodes
          const nearbyIndices = nodes
            .map((n, i) => ({
              dist: Math.hypot(n.x - node.x, n.y - node.y),
              idx: i,
            }))
            .filter((n) => n.dist > 0 && n.dist < gridSize * 1.5)
            .sort((a, b) => a.dist - b.dist)
            .slice(0, 4);

          if (nearbyIndices.length > 0) {
            const target =
              nearbyIndices[Math.floor(Math.random() * nearbyIndices.length)];
            if (!node.connections.includes(target.idx)) {
              node.connections.push(target.idx);
            }
          }
        }
      });

      // Spawn initial data packets
      spawnPackets();
    };

    const spawnPackets = () => {
      const packetCount = Math.floor(10 + intensity * 20);
      for (let i = 0; i < packetCount; i++) {
        const nodeIdx = Math.floor(Math.random() * nodes.length);
        const node = nodes[nodeIdx];
        if (node.connections.length > 0) {
          const targetIdx =
            node.connections[
              Math.floor(Math.random() * node.connections.length)
            ];
          dataPackets.push({
            fromNode: nodeIdx,
            toNode: targetIdx,
            progress: Math.random(),
            speed: 0.005 + Math.random() * 0.01 * (1 + intensity),
            color: Math.random() > 0.7 ? "#00ffff" : "#0891b2",
          });
        }
      }
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const time = Date.now() * 0.001;

      // Draw circuit traces (connections)
      ctx.lineWidth = 1;
      nodes.forEach((node) => {
        node.connections.forEach((targetIdx) => {
          const target = nodes[targetIdx];
          if (!target) return;

          // Create orthogonal circuit-like paths
          const midX = node.x + (target.x - node.x) * 0.5;

          ctx.strokeStyle = `rgba(6, 182, 212, ${0.1 + intensity * 0.1})`;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(midX, node.y);
          ctx.lineTo(midX, target.y);
          ctx.lineTo(target.x, target.y);
          ctx.stroke();
        });
      });

      // Draw nodes
      nodes.forEach((node) => {
        const pulse = Math.sin(time * 2 + node.pulsePhase) * 0.5 + 0.5;
        const glowSize = node.size + pulse * 2 * intensity;

        // Outer glow
        const gradient = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          glowSize * 3
        );
        gradient.addColorStop(0, `rgba(6, 182, 212, ${0.3 * intensity})`);
        gradient.addColorStop(1, "rgba(6, 182, 212, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, glowSize * 3, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = `rgba(6, 182, 212, ${0.5 + pulse * 0.3})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw and update data packets
      dataPackets.forEach((packet) => {
        const from = nodes[packet.fromNode];
        const to = nodes[packet.toNode];
        if (!from || !to) return;

        // Calculate position along path
        const midX = from.x + (to.x - from.x) * 0.5;
        let x, y;

        if (packet.progress < 0.33) {
          // First segment
          const t = packet.progress / 0.33;
          x = from.x + (midX - from.x) * t;
          y = from.y;
        } else if (packet.progress < 0.66) {
          // Second segment
          const t = (packet.progress - 0.33) / 0.33;
          x = midX;
          y = from.y + (to.y - from.y) * t;
        } else {
          // Third segment
          const t = (packet.progress - 0.66) / 0.34;
          x = midX + (to.x - midX) * t;
          y = to.y;
        }

        // Draw packet with glow
        const packetGradient = ctx.createRadialGradient(x, y, 0, x, y, 8);
        packetGradient.addColorStop(0, packet.color);
        packetGradient.addColorStop(1, "rgba(0, 255, 255, 0)");
        ctx.fillStyle = packetGradient;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();

        // Update progress
        packet.progress += packet.speed;

        // Reset packet when it reaches destination
        if (packet.progress >= 1) {
          const newFrom = packet.toNode;
          const fromNode = nodes[newFrom];
          if (fromNode && fromNode.connections.length > 0) {
            packet.fromNode = newFrom;
            packet.toNode =
              fromNode.connections[
                Math.floor(Math.random() * fromNode.connections.length)
              ];
            packet.progress = 0;
            packet.color = Math.random() > 0.7 ? "#00ffff" : "#0891b2";
          }
        }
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

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />

      {/* Scan line effect */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 255, 255, 0.1) 2px, rgba(0, 255, 255, 0.1) 4px)",
        }}
      />
    </motion.div>
  );
}
