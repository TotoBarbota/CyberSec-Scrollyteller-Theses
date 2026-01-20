import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Packet {
    id: number;
    x: number;
    y: number;
    speed: number;
    type: 'malicious' | 'safe';
    isBlocked: boolean;
}

export function FirewallDefenseGame() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [score, setScore] = useState(0);
    const [health, setHealth] = useState(100);
    const [gameOver, setGameOver] = useState(false);

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const requestRef = useRef<number | null>(null);
    const scoreRef = useRef(0);
    const healthRef = useRef(100);
    const packetsRef = useRef<Packet[]>([]);
    const lastSpawnTime = useRef(0);

    const spawnPacket = useCallback((width: number) => {
        const type = Math.random() > 0.6 ? 'malicious' : 'safe';
        const packet: Packet = {
            id: Date.now() + Math.random(),
            x: Math.random() * (width - 40) + 20,
            y: -20,
            speed: Math.random() * 2 + 1.5,
            type,
            isBlocked: false
        };
        packetsRef.current.push(packet);
    }, []);

    const startGame = () => {
        setIsPlaying(true);
        setGameOver(false);
        setScore(0);
        setHealth(100);
        scoreRef.current = 0;
        healthRef.current = 100;
        packetsRef.current = [];
        lastSpawnTime.current = performance.now();
        requestRef.current = requestAnimationFrame(gameLoop);
    };

    const gameLoop = useCallback((time: number) => {
        if (healthRef.current <= 0) {
            setGameOver(true);
            setIsPlaying(false);
            return;
        }

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Spawn packets
        if (time - lastSpawnTime.current > 1000) {
            spawnPacket(canvas.width);
            lastSpawnTime.current = time;
        }

        // Update and draw packets
        packetsRef.current.forEach((packet, index) => {
            packet.y += packet.speed;

            // Draw packet
            if (!packet.isBlocked) {
                ctx.fillStyle = packet.type === 'malicious' ? '#EF4444' : '#10B981';
                ctx.fillRect(packet.x - 10, packet.y - 10, 20, 20);

                // Glow effect
                ctx.shadowBlur = 10;
                ctx.shadowColor = packet.type === 'malicious' ? '#EF4444' : '#10B981';
                ctx.fillRect(packet.x - 10, packet.y - 10, 20, 20);
                ctx.shadowBlur = 0;
            }

            // Check boundaries
            if (packet.y > canvas.height) {
                if (!packet.isBlocked) {
                    if (packet.type === 'malicious') {
                        healthRef.current -= 10;
                        setHealth(healthRef.current);
                    } else {
                        scoreRef.current += 10;
                        setScore(scoreRef.current);
                    }
                }
                packetsRef.current.splice(index, 1);
            }
        });

        requestRef.current = requestAnimationFrame(gameLoop);
    }, [spawnPacket]);

    const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isPlaying) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        packetsRef.current.forEach((packet, index) => {
            if (packet.isBlocked) return;

            const dx = x - packet.x;
            const dy = y - packet.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 30) { // Hit radius
                if (packet.type === 'malicious') {
                    packet.isBlocked = true;
                    scoreRef.current += 20;
                    setScore(scoreRef.current);
                    packetsRef.current.splice(index, 1);
                } else {
                    // Penalty for blocking safe packets
                    healthRef.current -= 5;
                    setHealth(healthRef.current);
                    packet.isBlocked = true; // Visual feedback could be added here
                    packetsRef.current.splice(index, 1);
                }
            }
        });
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, []);

    return (
        <div className="relative w-full h-[500px] border border-orange-500/30 bg-black/80 overflow-hidden font-mono">
            {/* HUD */}
            <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-10 pointer-events-none">
                <div className="flex flex-col">
                    <span className="text-xs text-orange-500/70">SYSTEM INTEGRITY</span>
                    <div className="w-32 h-2 bg-gray-800 mt-1">
                        <motion.div
                            className="h-full bg-orange-500"
                            initial={{ width: '100%' }}
                            animate={{ width: `${health}%` }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                    </div>
                </div>
                <div className="text-right">
                    <span className="text-xs text-orange-500/70">THREATS BLOCKED</span>
                    <div className="text-2xl font-bold text-orange-500">{score}</div>
                </div>
            </div>

            {/* Game Canvas */}
            <canvas
                ref={canvasRef}
                className="w-full h-full cursor-crosshair"
                onClick={handleClick}
            />

            {/* Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(249,115,22,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

            {/* Start/Game Over Screen */}
            <AnimatePresence>
                {(!isPlaying || gameOver) && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-20"
                    >
                        <div className="text-center p-8 border border-orange-500/50 bg-black">
                            <h3 className="text-2xl font-bold text-orange-500 mb-2">
                                {gameOver ? 'SYSTEM BREACHED' : 'FIREWALL OFFLINE'}
                            </h3>
                            <p className="text-gray-400 mb-6 text-sm max-w-xs mx-auto">
                                {gameOver
                                    ? `Final Score: ${score}. The network was overwhelmed.`
                                    : 'Initialize defense protocols. Block malicious (RED) packets. Allow safe (GREEN) traffic.'}
                            </p>
                            <button
                                onClick={startGame}
                                className="px-6 py-2 bg-orange-500 text-black font-bold hover:bg-orange-400 transition-colors uppercase tracking-wider text-sm"
                            >
                                {gameOver ? 'Reboot System' : 'Initialize'}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
