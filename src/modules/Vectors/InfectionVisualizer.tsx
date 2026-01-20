import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface InfectionVisualizerProps {
    intensity?: number; // 0 to 1
    colorMode?: 'orange' | 'red' | 'mixed';
}

export function InfectionVisualizer({ intensity = 0.2, colorMode = 'orange' }: InfectionVisualizerProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            color: string;
            life: number;

            constructor() {
                this.x = Math.random() * canvas!.width;
                this.y = Math.random() * canvas!.height;
                // Velocity scales with intensity
                const speed = 0.5 + (intensity * 2);
                this.vx = (Math.random() - 0.5) * speed;
                this.vy = (Math.random() - 0.5) * speed;
                this.size = Math.random() * 2 + 1;
                this.life = Math.random() * 100;

                // Color based on mode
                if (colorMode === 'red') {
                    this.color = `rgba(239, 68, 68, ${Math.random() * 0.5 + 0.2})`; // Red-500
                } else if (colorMode === 'mixed') {
                    this.color = Math.random() > 0.5
                        ? `rgba(249, 115, 22, ${Math.random() * 0.5 + 0.2})` // Orange
                        : `rgba(239, 68, 68, ${Math.random() * 0.5 + 0.2})`; // Red
                } else {
                    this.color = `rgba(249, 115, 22, ${Math.random() * 0.5 + 0.2})`; // Orange-500
                }
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Wrap around
                if (this.x < 0) this.x = canvas!.width;
                if (this.x > canvas!.width) this.x = 0;
                if (this.y < 0) this.y = canvas!.height;
                if (this.y > canvas!.height) this.y = 0;

                // Pulse size based on intensity
                this.size = (Math.random() * 2 + 1) * (1 + intensity);
            }

            draw() {
                if (!ctx) return;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const init = () => {
            particles = [];
            // Particle count scales with intensity
            const count = 50 + Math.floor(intensity * 100);
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            if (!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Connection lines
            ctx.lineWidth = 0.5;
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                // Draw connections if close enough
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        const opacity = (1 - distance / 100) * 0.2 * (1 + intensity);
                        ctx.strokeStyle = colorMode === 'red'
                            ? `rgba(239, 68, 68, ${opacity})`
                            : `rgba(249, 115, 22, ${opacity})`;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        resize();
        init();
        animate();

        window.addEventListener('resize', resize);

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [intensity, colorMode]); // Re-run when props change

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full h-full relative overflow-hidden"
        >
            <canvas ref={canvasRef} className="w-full h-full" />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 to-transparent" />

            {/* Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(249,115,22,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
        </motion.div>
    );
}
