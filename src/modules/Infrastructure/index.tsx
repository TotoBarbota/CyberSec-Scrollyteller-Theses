import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Section } from "../../components/ui/Section";
import { Heading, Body } from "../../components/ui/Text";
import { THEME } from "../../styles/theme";
import { TimelineScroller } from "./TimelineScroller";
import { ArchitectureAnalysis } from "./ArchitectureAnalysis";
import { IcebergVisualization } from "./IcebergVisualization";
import { RoutingGame } from "./RoutingGame";
import { CircuitBackground } from "./CircuitBackground";

export function Infrastructure() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const backgroundOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0]
  );
  return (
    <Section
      id="infrastructure"
      themeColor={THEME.colors.modules.infrastructure}
      className="relative"
      disableAnimation
    >
      <div ref={containerRef} className="relative w-full">
        <motion.div
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{ opacity: backgroundOpacity }}
        >
          <CircuitBackground intensity={0.6} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50 pointer-events-none" />
        </motion.div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-20 pt-32">
          <div className="h-[20vh]" />
          <div className="mb-20 text-center">
            <Heading>THE INFRASTRUCTURE</Heading>
            <Body className="mx-auto">
              Before we can break the system, we must understand how it was
              built. From the first packet sent across ARPANET to the hidden
              layers of the Dark Web.
            </Body>
          </div>
          <div className="h-[50vh]" />
          <TimelineScroller />
          <div className="h-[70vh]" />
          <ArchitectureAnalysis />
          <div className="h-[70vh]" />
          {/* Interactive Visualizations */}
          <div className="mt-32 space-y-32">
            {/* Iceberg Visualization */}
            <div className="space-y-8">
              <div className="text-center">
                <Heading className="text-3xl md:text-4xl text-cyan-400">
                  The Depths of the Network
                </Heading>
                <Body className="text-gray-400 max-w-2xl mx-auto">
                  The internet we see is just the tip of the iceberg. Explore
                  the layers below.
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
      </div>
    </Section>
  );
}
