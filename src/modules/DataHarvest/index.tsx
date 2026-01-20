import { Section } from "../../components/ui/Section";
import { Heading, Body } from "../../components/ui/Text";
import { DataHarvestBackground } from "./DataHarvestBackground";
import { ShadowProfileAnalysis } from "./ShadowProfileAnalysis";
import { DataMonetization } from "./DataMonetization";
import { motion } from "motion/react";

export const DataHarvest = () => {
  return (
    <section
      id="data-harvest"
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      <DataHarvestBackground />

      <Section className="relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="h-[50vh]" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <div className="inline-block px-3 py-1 mb-4 text-xs font-mono border border-[var(--color-module-5)] text-[var(--color-module-5)] rounded-full bg-[var(--color-module-5)]/10">
              MODULE 05
            </div>
            <Heading className="text-6xl md:text-8xl font-bold tracking-tighter mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
                Data Harvest
              </span>
            </Heading>
            <Body className="text-xl text-gray-400 max-w-3xl mx-auto">
              In the digital age, you are not the customer. You are the raw
              material. Every click, step, and purchase is harvested, refined,
              and sold. This module explores the invisible economy of
              surveillance capitalism and the devastating consequences when that
              data falls into the wrong hands.
            </Body>
          </motion.div>

          <div className="h-[70vh]" />

          <ShadowProfileAnalysis />

          <div className="h-[70vh]" />

          <DataMonetization />

          <div className="h-[50vh]" />
        </div>
      </Section>
    </section>
  );
};
