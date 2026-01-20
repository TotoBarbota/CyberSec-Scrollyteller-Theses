import { Section } from '../../components/ui/Section';
import { Heading, Body } from '../../components/ui/Text';
import { THEME } from '../../styles/theme';
import { TimelineScroller } from './TimelineScroller';
import { ArchitectureAnalysis } from './ArchitectureAnalysis';
import { IcebergVisualization } from './IcebergVisualization';
import { RoutingGame } from './RoutingGame';

export function Infrastructure() {
    return (
        <Section themeColor={THEME.colors.modules.infrastructure} className="bg-black/90" disableAnimation>
            <div className="w-full max-w-6xl mx-auto">
                <div className="mb-20 text-center">
                    <Heading>THE INFRASTRUCTURE</Heading>
                    <Body className="mx-auto">
                        Before we can break the system, we must understand how it was built.
                        From the first packet sent across ARPANET to the hidden layers of the Dark Web.
                    </Body>
                </div>

                <TimelineScroller />

                <ArchitectureAnalysis />

                {/* Interactive Visualizations */}
                <div className="mt-32 space-y-32">

                    {/* Iceberg Visualization */}
                    <div className="space-y-8">
                        <div className="text-center">
                            <Heading className="text-3xl md:text-4xl text-cyan-400">The Depths of the Network</Heading>
                            <Body className="text-gray-400 max-w-2xl mx-auto">
                                The internet we see is just the tip of the iceberg. Explore the layers below.
                            </Body>
                        </div>
                        <IcebergVisualization />
                    </div>

                    {/* Secure Routing Challenge */}
                    <div className="space-y-8">
                        <RoutingGame />
                    </div>

                </div>
            </div>
        </Section>
    );
}
