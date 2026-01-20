import { useEffect, useRef, useState } from 'react';
import { Heading, Body, Code } from '../../components/ui/Text';

export function ArchitectureAnalysis() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeStep, setActiveStep] = useState(0);
    const [positionState, setPositionState] = useState<'default' | 'fixed' | 'bottom'>('default');

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            const totalHeight = rect.height;

            // Logic for Fixed Positioning
            // If the top of the container is above the viewport top (rect.top <= 0)
            // AND the bottom of the container is still below the viewport bottom (rect.bottom >= viewportHeight)
            // Then we should be FIXED.

            // If the bottom of the container is above the viewport bottom (rect.bottom < viewportHeight)
            // Then we should be at the BOTTOM (absolute).

            // Otherwise (rect.top > 0), we are at the default state (absolute top).

            let newPositionState: 'default' | 'fixed' | 'bottom' = 'default';

            if (rect.top <= 0) {
                if (rect.bottom >= viewportHeight) {
                    newPositionState = 'fixed';
                } else {
                    newPositionState = 'bottom';
                }
            } else {
                newPositionState = 'default';
            }

            setPositionState(newPositionState);

            // Logic for Animation Steps
            // We calculate progress based on how far we've scrolled into the container.
            // Effective scrollable distance is totalHeight - viewportHeight.

            const scrollDistance = totalHeight - viewportHeight;
            const scrolled = -rect.top; // How many pixels we've scrolled past the top

            let progress = 0;
            if (scrollDistance > 0) {
                progress = scrolled / scrollDistance;
            }

            // Clamp progress
            if (progress < 0) progress = 0;
            if (progress > 1) progress = 1;

            // Define steps based on progress
            if (progress < 0.10) setActiveStep(0);
            else if (progress < 0.30) setActiveStep(1);
            else if (progress < 0.50) setActiveStep(2);
            else if (progress < 0.70) setActiveStep(3);
            else setActiveStep(4);
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleScroll);
        // Call once to set initial state
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    const getOpacity = (stepIndex: number) => {
        return activeStep >= stepIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10';
    };

    // Dynamic styles for the inner container based on positionState
    const getContainerStyle = () => {
        switch (positionState) {
            case 'fixed':
                return { position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 10 };
            case 'bottom':
                return { position: 'absolute', bottom: 0, left: 0, width: '100%', height: '100vh' };
            default:
                return { position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh' };
        }
    };

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-black/90 w-full">
            {/* Background Elements - Fixed to viewport if we want them to stay, or absolute to container */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
                </div>
            </div>

            <div
                className="flex flex-col items-center justify-center overflow-hidden pointer-events-none h-full py-12 md:py-20"
                // @ts-ignore
                style={getContainerStyle()}
            >
                <div className="max-w-3xl px-6 w-full flex flex-col items-center transition-all duration-700 pointer-events-auto">

                    {/* Title Section */}
                    <div className={`text-center mb-8 md:mb-12 relative z-10 transition-all duration-700 ${activeStep > 0 ? '-translate-y-4 scale-90' : 'translate-y-0 scale-100'}`}>
                        <Heading className="text-3xl md:text-5xl text-indigo-400">
                            The Architecture of Vulnerability
                        </Heading>
                    </div>

                    {/* Content Container */}
                    <div className="space-y-6 md:space-y-8 relative z-0 w-full max-w-2xl">

                        {/* Paragraph 1: Intro */}
                        <div className={`transition-all duration-700 ease-out ${getOpacity(1)}`}>
                            <Body className="text-lg md:text-xl leading-relaxed text-gray-300 text-center">
                                The history of the internet is not just a timeline of innovation, but a genealogy of vulnerability.
                                When ARPANET was conceived in 1969, the primary design goal was resilience—the ability to survive a nuclear strike—not security against malicious actors.
                            </Body>
                        </div>

                        {/* Paragraph 2: Code War */}
                        <div className={`transition-all duration-700 ease-out ${getOpacity(2)}`}>
                            <Body className="text-lg md:text-xl leading-relaxed text-gray-300 text-center">
                                This foundational oversight birthed a silent war of code. From the playful "Creeper" worm to the weaponized precision of "Stuxnet", software has evolved from digital graffiti to state-sponsored munitions.
                                The Morris Worm of 1988 taught us that a single buffer overflow—a trivial error in C—could bring the network to its knees.
                            </Body>
                        </div>

                        {/* Paragraph 3: Human Factor */}
                        <div className={`transition-all duration-700 ease-out ${getOpacity(3)}`}>
                            <Body className="text-lg md:text-xl leading-relaxed text-gray-300 text-center">
                                Yet, the most critical vulnerability isn't in the code; it's in the chair. The "ILOVEYOU" virus proved that the strongest encryption is rendered useless if a user can be tricked into clicking "Open".
                                Social engineering bypasses firewalls entirely, targeting the human operating system.
                            </Body>
                        </div>

                        {/* Paragraph 4: Conclusion */}
                        <div className={`transition-all duration-700 ease-out ${getOpacity(4)}`}>
                            <Body className="text-lg md:text-xl leading-relaxed text-gray-300 text-center italic text-indigo-200/80">
                                "We built a library for open sharing, and then tried to retrofit it into a bank vault. The structural cracks we see today are not bugs; they are the architectural debt of a system designed to trust by default."
                            </Body>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
