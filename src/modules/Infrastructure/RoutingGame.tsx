import { useState } from 'react';
import { Heading, Body } from '../../components/ui/Text';

type GameStep = {
    title: string;
    description: string;
    options: {
        id: 'A' | 'B';
        label: string;
        description: string;
        isCorrect: boolean;
        feedback: string;
    }[];
};

const STEPS: GameStep[] = [
    {
        title: "Step 1: Establishing Connection",
        description: "You need to connect to the destination server without revealing your IP address.",
        options: [
            {
                id: 'A',
                label: "Direct IP Connection",
                description: "Connect directly to the server for maximum speed.",
                isCorrect: false,
                feedback: "Compromised! Direct connection reveals your IP address to the destination."
            },
            {
                id: 'B',
                label: "Connect via Entry Guard",
                description: "Route traffic through a trusted entry node.",
                isCorrect: true,
                feedback: "Secure! The Entry Guard knows your IP but not the destination."
            }
        ]
    },
    {
        title: "Step 2: Relaying Traffic",
        description: "Your traffic is at the Entry Node. How should it proceed to ensure anonymity?",
        options: [
            {
                id: 'A',
                label: "Route directly to Exit",
                description: "Skip the middle node to reduce latency.",
                isCorrect: false,
                feedback: "Compromised! Traffic analysis can correlate timing to trace you."
            },
            {
                id: 'B',
                label: "Route through Middle Relay",
                description: "Pass through an intermediate node.",
                isCorrect: true,
                feedback: "Secure! The Middle Relay knows neither the source nor the destination."
            }
        ]
    },
    {
        title: "Step 3: Exiting the Network",
        description: "The traffic reaches the Exit Node. How should it be delivered to the final server?",
        options: [
            {
                id: 'A',
                label: "Exit using HTTP",
                description: "Standard unencrypted web protocol.",
                isCorrect: false,
                feedback: "Compromised! The Exit Node can read your unencrypted data."
            },
            {
                id: 'B',
                label: "Exit using HTTPS",
                description: "End-to-end encrypted web protocol.",
                isCorrect: true,
                feedback: "Secure! Even the Exit Node cannot read the payload."
            }
        ]
    }
];

export function RoutingGame() {
    const [currentStep, setCurrentStep] = useState(0);
    const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');
    const [feedback, setFeedback] = useState<string | null>(null);

    const handleChoice = (isCorrect: boolean, feedbackMsg: string) => {
        setFeedback(feedbackMsg);

        if (isCorrect) {
            if (currentStep < STEPS.length - 1) {
                setTimeout(() => {
                    setCurrentStep(prev => prev + 1);
                    setFeedback(null);
                }, 1500);
            } else {
                setTimeout(() => {
                    setGameState('won');
                }, 1500);
            }
        } else {
            setGameState('lost');
        }
    };

    const resetGame = () => {
        setCurrentStep(0);
        setGameState('playing');
        setFeedback(null);
    };

    if (gameState === 'won') {
        return (
            <div className="w-full max-w-4xl mx-auto py-12 px-6">
                <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-12 text-center">
                    <Heading className="text-4xl text-green-400 mb-6">Transmission Secure</Heading>
                    <Body className="text-xl text-gray-300 mb-8">
                        You successfully navigated the network using onion routing principles and end-to-end encryption. Your identity and data remained secure.
                    </Body>
                    <button
                        onClick={resetGame}
                        className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-bold transition-colors"
                    >
                        Run Another Simulation
                    </button>
                </div>
            </div>
        );
    }

    const step = STEPS[currentStep];

    return (
        <div className="w-full max-w-4xl mx-auto py-12 px-6">
            <div className="text-center mb-12">
                <Heading className="text-3xl mb-4">Secure Routing Challenge</Heading>
                <Body className="text-gray-400">
                    Make the correct choices to guide your packet securely through the network.
                </Body>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-2xl p-8 md:p-12 relative overflow-hidden min-h-[400px] flex flex-col justify-center">

                {/* Progress Bar */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gray-800">
                    <div
                        className="h-full bg-indigo-500 transition-all duration-500"
                        style={{ width: `${((currentStep) / STEPS.length) * 100}%` }}
                    />
                </div>

                {gameState === 'lost' ? (
                    <div className="text-center animate-in fade-in zoom-in duration-300">
                        <div className="text-6xl mb-6">⚠️</div>
                        <Heading className="text-3xl text-red-400 mb-4">Connection Compromised</Heading>
                        <Body className="text-xl text-gray-300 mb-8 max-w-xl mx-auto">
                            {feedback}
                        </Body>
                        <button
                            onClick={resetGame}
                            className="px-8 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg font-bold transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                ) : (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="text-center mb-10">
                            <span className="text-indigo-400 font-mono text-sm tracking-wider uppercase mb-2 block">
                                Decision Point {currentStep + 1}/{STEPS.length}
                            </span>
                            <Heading className="text-2xl md:text-3xl text-white mb-4">{step.title}</Heading>
                            <Body className="text-gray-300">{step.description}</Body>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {step.options.map((option) => (
                                <button
                                    key={option.id}
                                    onClick={() => handleChoice(option.isCorrect, option.feedback)}
                                    disabled={!!feedback}
                                    className={`group relative p-6 rounded-xl border text-left transition-all duration-300
                                        ${feedback
                                            ? option.isCorrect
                                                ? 'bg-green-500/10 border-green-500/50'
                                                : 'bg-gray-800/50 border-gray-700 opacity-50'
                                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-indigo-500/50 hover:shadow-[0_0_20px_rgba(99,102,241,0.1)]'
                                        }
                                    `}
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <span className={`text-lg font-bold ${feedback && option.isCorrect ? 'text-green-400' : 'text-white group-hover:text-indigo-300'}`}>
                                            {option.label}
                                        </span>
                                        {feedback && option.isCorrect && (
                                            <span className="text-green-400">✓</span>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        {option.description}
                                    </p>
                                </button>
                            ))}
                        </div>

                        {feedback && (
                            <div className="mt-8 text-center animate-in fade-in duration-300">
                                <p className={`text-lg font-bold ${gameState === 'playing' ? 'text-green-400' : 'text-red-400'}`}>
                                    {feedback}
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
