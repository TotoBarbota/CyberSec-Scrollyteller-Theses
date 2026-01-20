import { useState } from 'react';
import { Heading, Body } from '../../components/ui/Text';

export function IcebergVisualization() {
    const [hoveredLayer, setHoveredLayer] = useState<'surface' | 'deep' | 'dark' | null>(null);

    const layers = {
        surface: {
            title: "Surface Web",
            depth: "Top 10%",
            content: "Google, Wikipedia, News Sites, E-commerce",
            description: "The visible portion of the internet, indexed by standard search engines.",
            color: "fill-cyan-400"
        },
        deep: {
            title: "Deep Web",
            depth: "Middle 80%",
            content: "Academic Databases, Medical Records, Corporate Networks, Legal Documents",
            description: "Content not indexed by search engines. Accessible only with authorization (login).",
            color: "fill-blue-600"
        },
        dark: {
            title: "Dark Web",
            depth: "Bottom 10%",
            content: "Tor Services, Encrypted Comms, Illicit Markets, Whistleblowing Platforms",
            description: "Intentionally hidden networks requiring specific software (like Tor) to access.",
            color: "fill-indigo-900"
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto py-20 px-6 flex flex-col md:flex-row items-center gap-12">

            {/* SVG Visualization */}
            <div className="w-full md:w-1/2 relative h-[600px] flex items-center justify-center">
                <svg viewBox="0 0 400 600" className="w-full h-full drop-shadow-2xl">
                    {/* Water Line */}
                    <path d="M0,150 Q200,160 400,150" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                    <rect x="0" y="150" width="400" height="450" fill="rgba(0, 100, 255, 0.05)" />

                    {/* Surface Web (Tip) */}
                    <path
                        d="M150,50 L250,50 L280,150 L120,150 Z"
                        className={`transition-all duration-300 cursor-pointer ${layers.surface.color} ${hoveredLayer === 'surface' ? 'opacity-100 scale-105' : 'opacity-80'}`}
                        onMouseEnter={() => setHoveredLayer('surface')}
                        onMouseLeave={() => setHoveredLayer(null)}
                    />

                    {/* Deep Web (Middle) */}
                    <path
                        d="M120,150 L280,150 L320,450 L80,450 Z"
                        className={`transition-all duration-300 cursor-pointer ${layers.deep.color} ${hoveredLayer === 'deep' ? 'opacity-100 scale-105' : 'opacity-80'}`}
                        onMouseEnter={() => setHoveredLayer('deep')}
                        onMouseLeave={() => setHoveredLayer(null)}
                    />

                    {/* Dark Web (Bottom) */}
                    <path
                        d="M80,450 L320,450 L200,580 Z"
                        className={`transition-all duration-300 cursor-pointer ${layers.dark.color} ${hoveredLayer === 'dark' ? 'opacity-100 scale-105' : 'opacity-80'}`}
                        onMouseEnter={() => setHoveredLayer('dark')}
                        onMouseLeave={() => setHoveredLayer(null)}
                    />
                </svg>

                {/* Labels on SVG */}
                <div className="absolute top-[10%] left-[60%] pointer-events-none">
                    <span className="text-cyan-300 text-sm font-mono">Surface Web (4%)</span>
                </div>
                <div className="absolute top-[50%] left-[70%] pointer-events-none">
                    <span className="text-blue-300 text-sm font-mono">Deep Web (90%)</span>
                </div>
                <div className="absolute bottom-[10%] left-[60%] pointer-events-none">
                    <span className="text-indigo-300 text-sm font-mono">Dark Web (6%)</span>
                </div>
            </div>

            {/* Info Panel */}
            <div className="w-full md:w-1/2 min-h-[300px]">
                <div className={`transition-all duration-500 ${hoveredLayer ? 'opacity-100 translate-x-0' : 'opacity-50 translate-x-4'}`}>
                    {hoveredLayer ? (
                        <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
                            <div className="flex items-center justify-between mb-4">
                                <Heading className="text-3xl text-white">{layers[hoveredLayer].title}</Heading>
                                <span className="px-3 py-1 rounded-full bg-white/10 text-sm font-mono text-gray-300">
                                    {layers[hoveredLayer].depth}
                                </span>
                            </div>
                            <Body className="text-xl text-gray-300 mb-6">
                                {layers[hoveredLayer].description}
                            </Body>
                            <div>
                                <span className="text-sm uppercase tracking-wider text-gray-500 font-bold block mb-2">Examples</span>
                                <p className="text-indigo-300 font-mono">
                                    {layers[hoveredLayer].content}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                            <p className="text-xl">Hover over the iceberg layers to explore the depths of the internet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
