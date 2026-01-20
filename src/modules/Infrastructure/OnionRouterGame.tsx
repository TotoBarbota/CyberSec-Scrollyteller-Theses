import { useState, useEffect } from 'react';
import { Heading, Body, Code } from '../../components/ui/Text';

export function OnionRouterGame() {
    const [gameState, setGameState] = useState<'start' | 'playing' | 'won'>('start');
    const [packetLocation, setPacketLocation] = useState(0); // 0: Start, 1: Entry, 2: Middle, 3: Exit, 4: Destination
    const [encryptionLayers, setEncryptionLayers] = useState(3);

    const nodes = [
        { id: 1, name: "Entry Node", role: "Guard", description: "Knows your IP" },
        { id: 2, name: "Middle Node", role: "Relay", description: "Knows nothing" },
        { id: 3, name: "Exit Node", role: "Exit", description: "Knows destination" }
    ];

    const resetGame = () => {
        setGameState('start');
        setPacketLocation(0);
        setEncryptionLayers(3);
    };

    const advancePacket = () => {
        if (packetLocation < 4) {
            setPacketLocation(prev => prev + 1);
            if (packetLocation >= 0 && packetLocation < 3) {
                setEncryptionLayers(prev => Math.max(0, prev - 1));
            }
        }
    };

    useEffect(() => {
        if (packetLocation === 4) {
            setGameState('won');
        }
    }, [packetLocation]);

    return (
        <div className="w-full max-w-4xl mx-auto py-20 px-6">
            <div className="text-center mb-12">
                <Heading className="text-3xl mb-4">The Onion Router (Tor)</Heading>
                <Body className="text-gray-400">
                    Guide the packet through the network. At each node, a layer of encryption is peeled off.
                </Body>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-2xl p-8 md:p-12 relative overflow-hidden">

                {/* Connection Lines */}
                <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-800 -translate-y-1/2 z-0" />
                <div
                    className="absolute top-1/2 left-0 h-1 bg-indigo-500 -translate-y-1/2 z-0 transition-all duration-1000 ease-out"
                    style={{ width: `${(packetLocation / 4) * 100}%` }}
                />

                {/* Nodes Container */}
                <div className="relative z-10 flex justify-between items-center h-48">

                    {/* User (Start) */}
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-gray-600 flex items-center justify-center relative">
                            <span className="text-2xl">👤</span>
                            {packetLocation === 0 && (
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-indigo-500 rounded-full animate-ping" />
                            )}
                        </div>
                        <span className="text-sm font-mono text-gray-400">You</span>
                    </div>

                    {/* Network Nodes */}
                    {nodes.map((node, index) => (
                        <div
                            key={node.id}
                            className={`flex flex-col items-center gap-4 transition-all duration-500 ${packetLocation > index ? 'opacity-100' : 'opacity-50'}`}
                        >
                            <button
                                onClick={advancePacket}
                                disabled={packetLocation !== index}
                                className={`w-20 h-20 rounded-lg border-2 flex items-center justify-center transition-all duration-300
                                    ${packetLocation === index
                                        ? 'border-indigo-500 bg-indigo-500/20 cursor-pointer hover:scale-110 shadow-[0_0_30px_rgba(99,102,241,0.3)]'
                                        : 'border-gray-700 bg-gray-900 cursor-default'}
                                `}
                            >
                                <span className="text-2xl">🖥️</span>
                            </button>
                            <div className="text-center">
                                <span className="text-sm font-bold block text-gray-300">{node.name}</span>
                                <span className="text-xs text-gray-500">{node.description}</span>
                            </div>
                        </div>
                    ))}

                    {/* Destination */}
                    <div className="flex flex-col items-center gap-4">
                        <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center transition-all duration-500
                            ${gameState === 'won' ? 'bg-green-500/20 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]' : 'bg-gray-800 border-gray-600'}
                        `}>
                            <span className="text-2xl">🌐</span>
                        </div>
                        <span className="text-sm font-mono text-gray-400">Server</span>
                    </div>

                </div>

                {/* The Packet */}
                <div
                    className="absolute top-1/2 left-[10%] -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out z-20 pointer-events-none"
                    style={{ left: `${10 + (packetLocation * 20)}%` }}
                >
                    <div className="relative w-8 h-8 flex items-center justify-center">
                        {/* Layer 3 (Outer) */}
                        <div className={`absolute inset-0 rounded-full border-4 border-indigo-500 bg-indigo-900 transition-all duration-500 ${encryptionLayers < 3 ? 'scale-150 opacity-0' : 'scale-100 opacity-100'}`} />
                        {/* Layer 2 (Middle) */}
                        <div className={`absolute inset-1 rounded-full border-4 border-blue-500 bg-blue-900 transition-all duration-500 ${encryptionLayers < 2 ? 'scale-150 opacity-0' : 'scale-100 opacity-100'}`} />
                        {/* Layer 1 (Inner) */}
                        <div className={`absolute inset-2 rounded-full border-4 border-cyan-500 bg-cyan-900 transition-all duration-500 ${encryptionLayers < 1 ? 'scale-150 opacity-0' : 'scale-100 opacity-100'}`} />

                        {/* Payload */}
                        <div className="absolute inset-3 rounded-full bg-white animate-pulse" />
                    </div>
                </div>

                {/* Instructions / Status */}
                <div className="absolute bottom-8 left-0 w-full text-center">
                    {gameState === 'start' && (
                        <div className="animate-bounce text-indigo-400 font-mono">
                            Click the flashing node to route the packet
                        </div>
                    )}
                    {gameState === 'playing' && (
                        <div className="text-gray-400 font-mono">
                            Peeling layer {4 - encryptionLayers}...
                        </div>
                    )}
                    {gameState === 'won' && (
                        <div className="text-green-400 font-bold text-xl animate-pulse">
                            Connection Secure. Data Received.
                            <button
                                onClick={resetGame}
                                className="block mx-auto mt-2 text-sm text-gray-500 hover:text-white underline"
                            >
                                Replay Simulation
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
