import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '../../lib/utils';

const TIMELINE_EVENTS = [
    {
        year: '1969',
        title: 'ARPANET',
        description: 'The first packet-switching network. The first message "LO" (meant to be LOGIN) crashed the system. It introduced the concept of breaking data into packets.',
        source: 'RFC 1'
    },
    {
        year: '1971',
        title: 'Creeper & Reaper',
        description: 'Bob Thomas created "Creeper", a program that moved between computers. Ray Tomlinson wrote "Reaper" to chase and delete it—the first antivirus.',
        source: 'Core War'
    },
    {
        year: '1986',
        title: 'The CFAA',
        description: 'The Computer Fraud and Abuse Act was enacted by US Congress, criminalizing unauthorized access and setting the legal stage for cyber prosecutions.',
        source: 'US Congress'
    },
    {
        year: '1988',
        title: 'The Morris Worm',
        description: 'Robert Tappan Morris released a worm to gauge the size of the internet. It infected ~10% of all connected machines via buffer overflows.',
        source: 'FBI Case File'
    },
    {
        year: '1995',
        title: 'SSL 2.0',
        description: 'Netscape released the Secure Sockets Layer protocol, allowing credit card numbers to be transmitted securely and birthing e-commerce.',
        source: 'Netscape'
    },
    {
        year: '2000',
        title: 'ILOVEYOU',
        description: 'A love letter email attachment that infected 45 million computers, demonstrating the devastating power of simple social engineering.',
        source: 'NBI Philippines'
    },
    {
        year: '2004',
        title: 'The Onion Router',
        description: 'Tor is presented at USENIX. It proved that privacy and anonymity could be engineered, creating a haven for both freedom fighters and criminals.',
        source: 'Dingledine et al.'
    },
    {
        year: '2010',
        title: 'Stuxnet',
        description: 'A worm targeting Iranian nuclear centrifuges. The dawn of Cyberwarfare—code causing physical destruction in the real world.',
        source: 'Symantec'
    }
];

export function TimelineScroller() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    return (
        <div ref={containerRef} className="relative py-40">
            {/* Central Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-indigo-500/30 to-transparent" />

            <div className="space-y-64"> {/* Increased spacing significantly */}
                {TIMELINE_EVENTS.map((event, index) => (
                    <TimelineItem key={index} event={event} index={index} />
                ))}
            </div>
        </div>
    );
}

function TimelineItem({ event, index }: { event: any, index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const isEven = index % 2 === 0;

    // Parallax Logic:
    // The image moves faster than the text.
    // At 0 (enter), it's pushed down (positive Y).
    // At 0.5 (center), it's at 0 (aligned).
    // At 1 (exit), it's pulled up (negative Y).
    // A larger range (e.g., 400 to -400) creates a faster perceived speed.
    const imageY = useTransform(scrollYProgress, [0, 0.5, 1], [400, 0, -400]);

    // Text moves slightly in the opposite direction or stays static? 
    // Let's keep text static relative to the container flow, but maybe a subtle fade.
    const opacity = useTransform(scrollYProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]);

    return (
        <div ref={ref} className={`relative flex flex-col md:flex-row items-center gap-24 ${isEven ? 'md:flex-row-reverse' : ''}`}>

            {/* Text Content - Static in flow */}
            <motion.div
                style={{ opacity }}
                className="flex-1 w-full md:text-right"
            >
                {isEven ? (
                    <div className="md:text-left">
                        <div className="text-indigo-500 font-mono text-sm mb-2 tracking-widest">{event.year}</div>
                        <h3 className="text-5xl font-bold mb-6 text-white">{event.title}</h3>
                        <p className="text-gray-400 text-xl leading-relaxed">{event.description}</p>
                        <div className="mt-6 text-xs text-gray-600 font-mono">SRC: {event.source}</div>
                    </div>
                ) : (
                    <div className="md:text-right">
                        <div className="text-indigo-500 font-mono text-sm mb-2 tracking-widest">{event.year}</div>
                        <h3 className="text-5xl font-bold mb-6 text-white">{event.title}</h3>
                        <p className="text-gray-400 text-xl leading-relaxed">{event.description}</p>
                        <div className="mt-6 text-xs text-gray-600 font-mono">SRC: {event.source}</div>
                    </div>
                )}
            </motion.div>

            {/* Center Node */}
            <div className="relative z-10 flex-shrink-0 w-4 h-4 rounded-full bg-indigo-500 border-4 border-black shadow-[0_0_20px_rgba(79,70,229,0.5)]" />

            {/* Parallax Image Container */}
            <div className="flex-1 w-full h-[400px] relative flex items-center justify-center">
                <motion.div
                    style={{ y: imageY }}
                    className={cn(
                        "w-full h-full rounded-xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden relative shadow-2xl",
                        isEven ? "origin-left" : "origin-right"
                    )}
                >
                    {/* Placeholder for actual image */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-900/20 to-black">
                        <span className="font-mono text-indigo-500/20 text-8xl font-bold">{event.year}</span>
                    </div>

                    {/* Grid Overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
                </motion.div>
            </div>
        </div>
    );
}
