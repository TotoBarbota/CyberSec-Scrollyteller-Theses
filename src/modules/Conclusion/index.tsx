import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";
import { Section } from "../../components/ui/Section";
import { Heading, Body } from "../../components/ui/Text";
import { Card } from "../../components/ui/Card";
import { ConclusionBackground } from "./ConclusionBackground";
import {
  Shield,
  Lock,
  UserCheck,
  RefreshCw,
  HardDrive,
  Eye,
  CheckCircle,
  Smartphone,
  Globe,
  Server,
} from "lucide-react";

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export function Conclusion() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.9, 1],
    [0, 1, 1, 0]
  );

  return (
    <div
      id="conclusion"
      ref={containerRef}
      className="text-white relative mt-48"
    >
      <div className="relative w-full">
        <motion.div
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{ opacity: backgroundOpacity }}
        >
          <ConclusionBackground intensity={0.6} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80 pointer-events-none" />
        </motion.div>

        <div className="h-[30vh]" />

        {/* INTRO */}
        <Section
          themeColor="#10B981"
          className="min-h-[60vh] flex flex-col justify-center"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto w-full text-center px-6"
          >
            <motion.div variants={FADE_UP} className="mb-8">
              <Heading className="text-6xl md:text-8xl tracking-tighter text-emerald-400">
                WHAT CAN YOU DO?
              </Heading>
            </motion.div>
            <motion.div variants={FADE_UP} className="max-w-2xl mx-auto">
              <Body className="text-xl md:text-2xl text-gray-300 leading-relaxed">
                Cybersecurity isn't just for experts. By adopting a few key
                habits, you can drastically reduce your risk profile against
                technical attacks, social engineering, and corporate
                surveillance.
              </Body>
            </motion.div>
          </motion.div>
        </Section>

        <div className="h-[20vh]" />

        {/* TECHNICAL DEFENSE */}
        <Section themeColor="#34D399" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={FADE_UP}
              className="mb-16"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
                  <Server size={32} />
                </div>
                <Heading className="text-4xl md:text-5xl">
                  Technical Defense
                </Heading>
              </div>
              <Body className="text-xl text-gray-300 max-w-3xl">
                Your devices are the gateway to your digital life. Hardening
                them is the first step.
              </Body>
            </motion.div>

            <motion.div
              variants={STAGGER_CONTAINER}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <Card className="p-8 border-t-4 border-t-emerald-500 bg-white/5 backdrop-blur-sm">
                <RefreshCw className="text-emerald-400 mb-6" size={32} />
                <h3 className="text-2xl font-bold mb-4">Keep Updated</h3>
                <p className="text-gray-400">
                  Software updates patch known vulnerabilities. Enable automatic
                  updates for your OS, browser, and critical apps. An unpatched
                  system is an open door.
                </p>
              </Card>
              <Card className="p-8 border-t-4 border-t-emerald-500 bg-white/5 backdrop-blur-sm">
                <Shield className="text-emerald-400 mb-6" size={32} />
                <h3 className="text-2xl font-bold mb-4">
                  Antivirus & Firewall
                </h3>
                <p className="text-gray-400">
                  Use built-in defenders (like Windows Defender) or reputable
                  AV. Ensure your firewall is active to block unauthorized
                  incoming connections.
                </p>
              </Card>
              <Card className="p-8 border-t-4 border-t-emerald-500 bg-white/5 backdrop-blur-sm">
                <HardDrive className="text-emerald-400 mb-6" size={32} />
                <h3 className="text-2xl font-bold mb-4">Backups</h3>
                <p className="text-gray-400">
                  Ransomware can lock your files forever. Maintain offline
                  backups (external drive) and cloud backups. The 3-2-1 rule: 3
                  copies, 2 media types, 1 offsite.
                </p>
              </Card>
            </motion.div>
          </div>
        </Section>

        {/* SOCIAL ENGINEERING */}
        <Section themeColor="#60A5FA" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={FADE_UP}
              className="mb-16"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400">
                  <UserCheck size={32} />
                </div>
                <Heading className="text-4xl md:text-5xl">
                  Social Engineering
                </Heading>
              </div>
              <Body className="text-xl text-gray-300 max-w-3xl">
                You are the target. Attackers hack people when systems are too
                hard to crack.
              </Body>
            </motion.div>

            <motion.div
              variants={STAGGER_CONTAINER}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div className="bg-white/5 rounded-2xl p-8 border border-white/10 flex gap-6">
                <div className="shrink-0">
                  <Smartphone className="text-blue-400" size={40} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    Multi-Factor Authentication (MFA)
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    Enable MFA everywhere. Prefer authenticator apps (Google
                    Auth, Authy) or hardware keys (YubiKey) over SMS, which can
                    be intercepted via SIM swapping.
                  </p>
                </div>
              </div>

              <div className="bg-white/5 rounded-2xl p-8 border border-white/10 flex gap-6">
                <div className="shrink-0">
                  <Eye className="text-blue-400" size={40} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    Verify, Then Trust
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    Received an urgent email from the CEO? A bank alert? Don't
                    click. Verify through a separate channel (call them, visit
                    the official site directly).
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </Section>

        {/* CORPORATE & PRIVACY */}
        <Section themeColor="#F472B6" className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={FADE_UP}
              className="mb-16"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-pink-500/20 rounded-xl text-pink-400">
                  <Globe size={32} />
                </div>
                <Heading className="text-4xl md:text-5xl">
                  Privacy & Leaks
                </Heading>
              </div>
              <Body className="text-xl text-gray-300 max-w-3xl">
                Your data is currency. Limit what you share to limit what can be
                stolen or sold.
              </Body>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="flex gap-4">
                  <div className="mt-1 text-pink-400">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">
                      Data Minimization
                    </h4>
                    <p className="text-gray-400">
                      Don't fill out optional fields. Use guest checkouts. If a
                      service doesn't need your phone number, don't give it.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 text-pink-400">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">
                      Password Managers
                    </h4>
                    <p className="text-gray-400">
                      Stop reusing passwords. Use a manager (Bitwarden,
                      1Password) to generate unique, complex passwords for every
                      site. If one site leaks, others remain safe.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 text-pink-400">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">GDPR & Rights</h4>
                    <p className="text-gray-400">
                      Exercise your "Right to be Forgotten". Request data
                      deletion from services you no longer use.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-pink-900/20 to-purple-900/20 rounded-3xl p-8 border border-pink-500/20 flex items-center justify-center text-center"
              >
                <div>
                  <Lock className="mx-auto text-pink-400 mb-6" size={64} />
                  <h3 className="text-3xl font-bold mb-4">The Best Defense</h3>
                  <p className="text-xl text-gray-300">
                    "Security is not a product, but a process."
                  </p>
                  <p className="mt-4 text-gray-400 italic">— Bruce Schneier</p>
                </div>
              </motion.div>
            </div>
          </div>
        </Section>

        {/* WRAP UP */}
        <Section
          themeColor="#A78BFA"
          className="py-32 min-h-[50vh] flex items-center"
        >
          <div className="max-w-4xl mx-auto text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Heading className="text-5xl md:text-7xl mb-8">
                Stay Vigilant.
              </Heading>
              <Body className="text-xl md:text-2xl text-gray-300 mb-12 text-center mx-auto">
                The landscape of cybersecurity is always changing. New threats
                emerge, but the core principles remain: verify, update, and
                minimize trust.
              </Body>
              <div className="inline-block p-1 rounded-full bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500">
                <div className="bg-black rounded-full px-8 py-4">
                  <span className="text-white font-bold tracking-widest uppercase">
                    End of Module
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </Section>
      </div>
    </div>
  );
}
