import {
  motion,
  type Variants,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import { Section } from "../../components/ui/Section";
import { Heading, Body, Code } from "../../components/ui/Text";
import { Card } from "../../components/ui/Card";
import { PhishSpotterGame } from "./PhishSpotterGame";
import { NeuralBackground } from "./NeuralBackground";
import {
  Brain,
  AlertOctagon,
  Lock,
  EyeOff,
  MessageSquare,
  ShieldCheck,
  Siren,
  MousePointerClick,
} from "lucide-react";

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

interface FirewallStep {
  id: string;
  title: string;
  icon: any;
  description: string[];
}

const FIREWALL_STEPS: FirewallStep[] = [
  {
    id: "verify",
    title: "Verify",
    icon: ShieldCheck,
    description: [
      "Verification is the first line of defense. Before acting on any request—especially those involving money or sensitive data—verify the sender's identity through a secondary channel.",
      "Do not reply to the email or use numbers provided in the message. Instead, call the official number listed on their website or reach out via an internal directory to confirm the request is legitimate.",
    ],
  },
  {
    id: "authenticate",
    title: "Authenticate",
    icon: Lock,
    description: [
      "Passwords alone are no longer sufficient. Multi-Factor Authentication (MFA) adds a critical layer of security by requiring something you know (password) and something you have (token or phone).",
      "Enable MFA on all accounts, especially email and financial services. Even if an attacker steals your credentials, they cannot access your account without the second factor.",
    ],
  },
  {
    id: "train",
    title: "Train",
    icon: Brain,
    description: [
      "Security awareness is not a one-time event but an ongoing process. Regular training helps you stay updated on the latest phishing tactics and social engineering trends.",
      "Participate in simulated phishing exercises and keep abreast of new threats. The more you practice identifying suspicious signs, the faster your instincts will react to real threats.",
    ],
  },
  {
    id: "report",
    title: "Report",
    icon: Siren,
    description: [
      "If you spot something suspicious, report it immediately. Your report could be the warning that saves the entire organization from a breach.",
      "Most organizations have a 'Report Phishing' button or a dedicated security email. Use these tools without hesitation—security teams prefer false alarms to missed attacks.",
    ],
  },
];

export default function HumanErrorModule() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedFirewallStep, setSelectedFirewallStep] = useState<string>(
    FIREWALL_STEPS[0].id
  );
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
    <div
      id="human-error"
      ref={containerRef}
      className="text-white relative mt-48"
    >
      <div className="relative w-full">
        <motion.div
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{ opacity: backgroundOpacity }}
        >
          <NeuralBackground intensity={0.45} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50 pointer-events-none" />
        </motion.div>

        {/* CONTENT */}
        <div className="h-[70vh]" />
        <div className="relative z-10">
          {/* INTRO SECTION */}
          <Section
            themeColor="#8B5CF6"
            className="min-h-screen flex flex-col justify-center"
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="max-w-4xl mx-auto w-full text-center px-6 mb-24"
            >
              <motion.div variants={FADE_UP} className="mb-8">
                <Heading className="text-7xl md:text-9xl tracking-tighter text-purple-400">
                  HUMAN ERROR
                </Heading>
              </motion.div>

              <motion.div variants={FADE_UP} className="max-w-2xl mx-auto">
                <Body className="text-xl md:text-2xl text-gray-300 leading-relaxed">
                  No matter how strong the encryption or how high the firewall,
                  the weakest link in any security chain is always the user.
                  <span className="text-white font-semibold">
                    {" "}
                    95% of cybersecurity breaches
                  </span>{" "}
                  are caused by human error.
                </Body>
              </motion.div>
            </motion.div>
          </Section>
          <div className="h-[70vh]" />

          {/* PSYCHOLOGY SECTION */}
          <Section themeColor="#A78BFA" className="py-48">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="w-full grid grid-cols-1 md:grid-cols-3 gap-12 mb-48"
              >
                <Card className="p-10 border-t-4 border-t-purple-500 bg-white/5 backdrop-blur-sm hover:-translate-y-2 transition-transform duration-300">
                  <Brain className="text-purple-400 mb-6" size={40} />
                  <h3 className="text-2xl font-bold mb-4">
                    Cognitive Laziness
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    Our brains evolved to conserve energy. We rely on
                    heuristics—mental shortcuts—that hackers exploit. If it
                    looks official, we assume it is.
                  </p>
                </Card>
                <Card className="p-10 border-t-4 border-t-indigo-500 bg-white/5 backdrop-blur-sm hover:-translate-y-2 transition-transform duration-300">
                  <AlertOctagon className="text-indigo-400 mb-6" size={40} />
                  <h3 className="text-2xl font-bold mb-4">Urgency & Fear</h3>
                  <p className="text-gray-400 leading-relaxed">
                    When panicked ("Your account is deleting in 5 minutes!"),
                    the amygdala hijacks the prefrontal cortex, shutting down
                    critical thinking.
                  </p>
                </Card>
                <Card className="p-10 border-t-4 border-t-pink-500 bg-white/5 backdrop-blur-sm hover:-translate-y-2 transition-transform duration-300">
                  <MessageSquare className="text-pink-400 mb-6" size={40} />
                  <h3 className="text-2xl font-bold mb-4">Authority Bias</h3>
                  <p className="text-gray-400 leading-relaxed">
                    We are conditioned to obey authority. A request from "The
                    CEO" or "IT Support" often bypasses our standard
                    verification procedures.
                  </p>
                </Card>
              </motion.div>
              <div className="h-[40vh]" />
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-16">
                  Social Engineering
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Social engineering is the art of manipulating people so they
                  give up confidential information. It's not about hacking
                  computers; it's about hacking{" "}
                  <span className="text-purple-400 font-mono">people</span>.
                </p>
              </div>
            </div>
          </Section>

          {/* GAME SECTION */}
          <Section themeColor="#7C3AED" className="py-48">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center w-full max-w-7xl mx-auto">
              <div className="order-2 lg:order-1 transform hover:scale-[1.02] transition-transform duration-500">
                <PhishSpotterGame />
              </div>

              <div className="order-1 lg:order-2 space-y-12">
                <div>
                  <Heading className="text-5xl md:text-6xl font-bold mb-8">
                    Spot the Phish
                  </Heading>
                  <div className="h-1.5 w-24 bg-purple-500 mb-12 rounded-full" />
                  <Body className="text-xl text-gray-300 leading-relaxed">
                    Phishing has evolved beyond "Nigerian Prince" scams. It is
                    now highly targeted (Spear Phishing) and incredibly
                    realistic.
                  </Body>
                </div>

                <div className="space-y-8">
                  <div className="flex items-start gap-6 p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                    <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400 mt-1">
                      <EyeOff size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-xl mb-2">
                        Homoglyphs
                      </h4>
                      <p className="text-gray-400 text-lg">
                        Using characters that look alike.{" "}
                        <Code>google.com</Code> vs <Code>googIe.com</Code>{" "}
                        (Capital 'i').
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                    <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400 mt-1">
                      <Lock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-xl mb-2">
                        HTTPS Deception
                      </h4>
                      <p className="text-gray-400 text-lg">
                        Green padlock icon just means the connection is
                        encrypted, not that the site is safe. Phishing sites use
                        HTTPS too.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* OUTRO SECTION - HUMAN FIREWALL */}
          <Section
            themeColor="#4C1D95"
            className="py-16 sm:py-20 lg:py-24 min-h-[60vh] flex items-center"
          >
            <div className="mx-auto w-[clamp(320px,92vw,1240px)] space-y-10">
              <div className="text-center space-y-6 md:space-y-8">
                <Heading className="text-4xl sm:text-5xl md:text-6xl font-bold">
                  The Human "Firewall"
                </Heading>
                <Body className="text-base md:text-lg text-gray-300 max-w-3xl mx-auto">
                  Technology alone cannot solve this problem. Security culture
                  is the only defense against social engineering.
                </Body>
              </div>

              <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Interactive Selection Grid */}
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
                  {FIREWALL_STEPS.map((item, i) => {
                    const isSelected = selectedFirewallStep === item.id;
                    const Icon = item.icon;
                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => setSelectedFirewallStep(item.id)}
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className={`p-6 rounded-xl border text-left transition-all duration-300 group ${
                          isSelected
                            ? "bg-purple-600 border-purple-400 shadow-lg shadow-purple-900/50 scale-[1.02]"
                            : "bg-white/5 border-white/10 hover:border-purple-500/50 hover:bg-white/10"
                        }`}
                      >
                        <div
                          className={`mb-4 ${
                            isSelected
                              ? "text-white"
                              : "text-purple-400 group-hover:text-purple-300"
                          }`}
                        >
                          <Icon size={32} />
                        </div>
                        <span
                          className={`block text-3xl font-mono font-bold mb-1 opacity-20 ${
                            isSelected ? "text-white" : "text-purple-500"
                          }`}
                        >
                          0{i + 1}
                        </span>
                        <span
                          className={`block font-bold text-lg ${
                            isSelected ? "text-white" : "text-gray-300"
                          }`}
                        >
                          {item.title}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Detailed View */}
                <div className="lg:col-span-7 flex justify-center">
                  <AnimatePresence mode="wait">
                    {FIREWALL_STEPS.map(
                      (step) =>
                        step.id === selectedFirewallStep && (
                          <motion.div
                            key={step.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="flex w-full max-w-3xl flex-col justify-center bg-white/5 border border-white/10 rounded-2xl p-10 sm:p-12 backdrop-blur-md min-h-[320px]"
                          >
                            <div className="flex items-center gap-4 mb-8">
                              <div className="p-3 bg-purple-500 rounded-lg">
                                <step.icon size={32} className="text-white" />
                              </div>
                              <h3 className="text-4xl font-bold">
                                {step.title}
                              </h3>
                            </div>

                            <div className="space-y-6">
                              {step.description.map((paragraph, idx) => (
                                <p
                                  key={idx}
                                  className="text-xl text-gray-300 leading-relaxed"
                                >
                                  {paragraph}
                                </p>
                              ))}
                            </div>

                            <div className="mt-12 pt-8 border-t border-white/10 flex items-center gap-3 text-purple-400 font-mono text-sm">
                              <MousePointerClick size={16} />
                              <span>SELECT A BLOCK TO LEARN MORE</span>
                            </div>
                          </motion.div>
                        )
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
