import { motion } from "motion/react";
import { Card } from "../../components/ui/Card";
import { Heading, Body } from "../../components/ui/Text";

const STEPS = [
  {
    title: "Exfiltration",
    description:
      "Attackers bypass defenses and copy database contents (SQL Injection, Phishing, etc.).",
    icon: "🔓",
  },
  {
    title: "Aggregation",
    description:
      "Stolen data is cleaned, formatted, and combined with other breaches (Combo Lists).",
    icon: "📦",
  },
  {
    title: "The Marketplace",
    description:
      "Data is listed on Dark Web forums (e.g., XSS, BreachForums) or Telegram channels.",
    icon: "⚖️",
  },
  {
    title: "Monetization",
    description:
      "Buyers use data for Identity Theft, Credential Stuffing, or Targeted Phishing.",
    icon: "💰",
  },
];

export const DataMonetization = () => {
  return (
    <div className="space-y-[20vh]">
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <Heading className="text-[var(--color-module-5)]">
          The Data Black Market
        </Heading>
        <Body className="text-lg text-gray-300">
          When a breach happens, your data doesn't just disappear. It enters a
          sophisticated supply chain designed to extract maximum value from your
          identity.
        </Body>
      </div>

      {/* Flowchart Visualization */}
      <div className="relative">
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 hidden md:block" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
          {STEPS.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="h-full p-6 bg-black border-white/10 hover:border-[var(--color-module-5)] transition-colors group">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-module-5)]/10 flex items-center justify-center text-3xl border border-[var(--color-module-5)]/20 group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="space-y-8">
          <Heading>Who Buys Your Data?</Heading>
          <ul className="space-y-4">
            <li className="flex gap-4 items-start">
              <span className="text-[var(--color-module-5)] font-mono">01</span>
              <div>
                <strong className="block text-white">
                  Initial Access Brokers (IABs)
                </strong>
                <span className="text-gray-400 text-sm">
                  They don't hack to steal data; they hack to steal{" "}
                  <i>access</i>. They sell VPN credentials or RDP access to
                  ransomware gangs who then deploy the payload.
                </span>
              </div>
            </li>
            <li className="flex gap-4 items-start">
              <span className="text-[var(--color-module-5)] font-mono">02</span>
              <div>
                <strong className="block text-white">
                  Fraudsters & Carders
                </strong>
                <span className="text-gray-400 text-sm">
                  They buy "Fullz" (full info packages: Name, SSN, DOB) to open
                  fraudulent bank accounts, take out loans, or file fake tax
                  returns in your name.
                </span>
              </div>
            </li>
            <li className="flex gap-4 items-start">
              <span className="text-[var(--color-module-5)] font-mono">03</span>
              <div>
                <strong className="block text-white">Corporate Spies</strong>
                <span className="text-gray-400 text-sm">
                  Competitors buy customer lists, pricing strategies, and R&D
                  documents to undercut market position.
                </span>
              </div>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <Heading>The Price of Identity</Heading>
          <div className="grid grid-cols-1 gap-4">
            <div className="p-4 bg-white/5 border border-white/10 rounded flex justify-between items-center">
              <span>Credit Card (with CVV)</span>
              <span className="font-mono text-[var(--color-module-5)]">
                $15 - $100
              </span>
            </div>
            <div className="p-4 bg-white/5 border border-white/10 rounded flex justify-between items-center">
              <span>Scanned Passport</span>
              <span className="font-mono text-[var(--color-module-5)]">
                $10 - $35
              </span>
            </div>
            <div className="p-4 bg-white/5 border border-white/10 rounded flex justify-between items-center">
              <span>Online Banking Login</span>
              <span className="font-mono text-[var(--color-module-5)]">
                $40 - $500+
              </span>
            </div>
            <div className="p-4 bg-white/5 border border-white/10 rounded flex justify-between items-center">
              <span>"Fullz" (Full ID Pack)</span>
              <span className="font-mono text-[var(--color-module-5)]">
                $30 - $100
              </span>
            </div>
            <div className="p-4 bg-white/5 border border-white/10 rounded flex justify-between items-center">
              <span>Email Dump (1M lines)</span>
              <span className="font-mono text-[var(--color-module-5)]">
                $10 - $50
              </span>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-right italic">
            *Prices fluctuate based on supply, freshness, and region.
          </p>
        </div>
      </div>
    </div>
  );
};
