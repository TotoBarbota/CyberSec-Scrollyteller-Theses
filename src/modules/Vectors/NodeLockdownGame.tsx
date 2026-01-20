import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Node {
    id: number;
    status: 'clean' | 'infected' | 'quarantined';
    x: number;
    y: number;
}

export function NodeLockdownGame() {
    const GRID_SIZE = 5;
    const TOTAL_NODES = GRID_SIZE * GRID_SIZE;
    const GAME_DURATION = 30; // seconds

    const [nodes, setNodes] = useState<Node[]>([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
    const [infectionRate, setInfectionRate] = useState(1000); // ms

    const timerRef = useRef<number | null>(null);
    const infectionTimerRef = useRef<number | null>(null);

    // Initialize Grid
    useEffect(() => {
        const initialNodes: Node[] = [];
        for (let i = 0; i < TOTAL_NODES; i++) {
            initialNodes.push({
                id: i,
                status: 'clean',
                x: i % GRID_SIZE,
                y: Math.floor(i / GRID_SIZE),
            });
        }
        setNodes(initialNodes);
    }, []);

    const startGame = () => {
        setIsPlaying(true);
        setGameOver(false);
        setScore(0);
        setTimeLeft(GAME_DURATION);
        setInfectionRate(1000);

        // Reset nodes
        setNodes(prev => prev.map(n => ({ ...n, status: 'clean' })));

        // Start timers
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = window.setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    endGame();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        startInfectionCycle();
    };

    const startInfectionCycle = () => {
        if (infectionTimerRef.current) clearInterval(infectionTimerRef.current);

        infectionTimerRef.current = window.setInterval(() => {
            spreadInfection();
        }, 1000); // Initial rate
    };

    const spreadInfection = () => {
        setNodes(prevNodes => {
            const newNodes = [...prevNodes];
            const cleanNodes = newNodes.filter(n => n.status === 'clean');
            const infectedNodes = newNodes.filter(n => n.status === 'infected');

            // Game Over if all infected
            if (infectedNodes.length === TOTAL_NODES) {
                endGame();
                return newNodes;
            }

            // Infect a random clean node
            if (cleanNodes.length > 0) {
                const randomIndex = Math.floor(Math.random() * cleanNodes.length);
                const targetNode = cleanNodes[randomIndex];
                newNodes[targetNode.id] = { ...targetNode, status: 'infected' };
            }

            return newNodes;
        });
    };

    const endGame = () => {
        setIsPlaying(false);
        setGameOver(true);
        if (timerRef.current) clearInterval(timerRef.current);
        if (infectionTimerRef.current) clearInterval(infectionTimerRef.current);
    };

    const handleNodeClick = (id: number) => {
        if (!isPlaying) return;

        setNodes(prev => {
            const newNodes = [...prev];
            const node = newNodes[id];

            if (node.status === 'infected') {
                // Quarantine success
                newNodes[id] = { ...node, status: 'quarantined' };
                setScore(s => s + 100);

                // Reset to clean after short delay
                setTimeout(() => {
                    setNodes(current => {
                        const updated = [...current];
                        if (updated[id].status === 'quarantined') {
                            updated[id] = { ...updated[id], status: 'clean' };
                        }
                        return updated;
                    });
                }, 500);
            }
            return newNodes;
        });
    };

    // Cleanup
    useEffect(() => {
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
            if (infectionTimerRef.current) clearInterval(infectionTimerRef.current);
        };
    }, []);

    // Dynamic infection rate
    useEffect(() => {
        if (isPlaying) {
            const newRate = Math.max(200, 1000 - (score / 5)); // Speed up as score increases
            if (newRate !== infectionRate) {
                setInfectionRate(newRate);
                if (infectionTimerRef.current) clearInterval(infectionTimerRef.current);
                infectionTimerRef.current = window.setInterval(spreadInfection, newRate);
            }
        }
    }, [score, isPlaying]);

    return (
        <div className="relative w-full max-w-md mx-auto aspect-square bg-black/80 border border-orange-500/30 p-4 rounded-lg overflow-hidden">
            {/* HUD */}
            <div className="flex justify-between items-center mb-4 font-mono text-sm">
                <div className="text-orange-500">
                    SCORE: <span className="font-bold text-white">{score}</span>
                </div>
                <div className={`${timeLeft < 10 ? 'text-red-500 animate-pulse' : 'text-orange-500'}`}>
                    TIME: <span className="font-bold text-white">{timeLeft}s</span>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-5 gap-2 h-[80%]">
                {nodes.map(node => (
                    <motion.button
                        key={node.id}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleNodeClick(node.id)}
                        className={`
                            relative rounded-sm transition-colors duration-200
                            ${node.status === 'clean' ? 'bg-gray-800/50 border border-white/5' : ''}
                            ${node.status === 'infected' ? 'bg-orange-500 border border-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.5)]' : ''}
                            ${node.status === 'quarantined' ? 'bg-green-500 border border-green-400' : ''}
                        `}
                    >
                        {node.status === 'infected' && (
                            <motion.div
                                layoutId="infection"
                                className="absolute inset-0 bg-orange-400/30 animate-pulse"
                            />
                        )}
                    </motion.button>
                ))}
            </div>

            {/* Overlay */}
            <AnimatePresence>
                {(!isPlaying || gameOver) && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center z-10"
                    >
                        <h3 className="text-2xl font-bold text-orange-500 mb-2 font-mono">
                            {gameOver ? (timeLeft === 0 ? 'SYSTEM SECURED' : 'SYSTEM COMPROMISED') : 'NODE LOCKDOWN'}
                        </h3>
                        <p className="text-gray-400 text-center text-sm mb-6 max-w-[80%]">
                            {gameOver
                                ? `Final Score: ${score}`
                                : 'Tap infected nodes (ORANGE) to quarantine them before the network is overrun.'}
                        </p>
                        <button
                            onClick={startGame}
                            className="px-8 py-3 bg-orange-500 text-black font-bold font-mono hover:bg-orange-400 transition-colors"
                        >
                            {gameOver ? 'RETRY' : 'START SEQUENCE'}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
