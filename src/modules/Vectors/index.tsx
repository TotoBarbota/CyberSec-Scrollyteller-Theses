import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { Section } from "../../components/ui/Section";
import { Heading, Body } from "../../components/ui/Text";
import { Spacer } from "../../components/ui/Spacer";
import { THEME } from "../../styles/theme";
import { InfectionVisualizer } from "./InfectionVisualizer";
import { FirewallDefenseGame } from "./FirewallDefenseGame";

export function Vectors() {
  const containerRef = useRef<HTMLDivElement>(null);
  const killChainRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: killChainProgress } = useScroll({
    target: killChainRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const smoothKillChain = useSpring(killChainProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const [killChainStep, setKillChainStep] = useState(0);
  const [killChainPosition, setKillChainPosition] = useState<
    "default" | "fixed" | "bottom"
  >("default");

  useEffect(() => {
    const handleKillChainScroll = () => {
      if (!killChainRef.current) return;

      const rect = killChainRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalHeight = rect.height;

      let newPosition: "default" | "fixed" | "bottom" = "default";
      if (rect.top <= 0) {
        newPosition = rect.bottom >= viewportHeight ? "fixed" : "bottom";
      }
      setKillChainPosition(newPosition);

      const scrollDistance = totalHeight - viewportHeight;
      const scrolled = -rect.top;
      let progress = 0;

      if (scrollDistance > 0) progress = scrolled / scrollDistance;
      if (progress < 0) progress = 0;
      if (progress > 1) progress = 1;

      if (progress < 0.2) setKillChainStep(0);
      else setKillChainStep(1);
    };

    window.addEventListener("scroll", handleKillChainScroll);
    window.addEventListener("resize", handleKillChainScroll);
    handleKillChainScroll();

    return () => {
      window.removeEventListener("scroll", handleKillChainScroll);
      window.removeEventListener("resize", handleKillChainScroll);
    };
  }, []);

  const getKillChainContainerStyle = () => {
    switch (killChainPosition) {
      case "fixed":
        return {
          position: "fixed" as const,
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          zIndex: 10,
        };
      case "bottom":
        return {
          position: "absolute" as const,
          bottom: 0,
          left: 0,
          width: "100%",
          height: "100vh",
        };
      default:
        return {
          position: "absolute" as const,
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
        };
    }
  };

  const getKillChainOpacity = (stepIndex: number) =>
    killChainStep >= stepIndex
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-6";

  // Dynamic Visualizer Props based on scroll
  // 0.0 - 0.25: Intro (Orange, Low Intensity)
  // 0.25 - 0.50: Arsenal (Orange/Mixed, Medium Intensity)
  // 0.50 - 0.75: Lifecycle (Red, High Intensity)
  // 0.75 - 1.0: Game (Green/Red, varying)
  const intensity = useTransform(
    smoothProgress,
    [0, 0.2, 0.5, 0.8, 1],
    [0.2, 0.3, 0.6, 1.0, 0.2]
  );

  const [visualizerState, setVisualizerState] = useState<{
    intensity: number;
    colorMode: "orange" | "red" | "mixed";
  }>({
    intensity: 0.2,
    colorMode: "orange",
  });
  const backgroundOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.9, 1],
    [0, 1, 1, 0]
  );

  useEffect(() => {
    const unsubscribe = intensity.on("change", (v) => {
      let mode: "orange" | "red" | "mixed" = "orange";
      if (v > 0.6) mode = "red";
      else if (v > 0.4) mode = "mixed";

      setVisualizerState({ intensity: v, colorMode: mode });
    });
    return () => unsubscribe();
  }, [intensity]);

  return (
    <Section
      id="vectors"
      themeColor={THEME.colors.modules.vectors}
      className="relative min-h-[400vh]"
      disableAnimation
    >
      <div ref={containerRef} className="relative w-full">
        <motion.div
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{ opacity: backgroundOpacity }}
        >
          <InfectionVisualizer
            intensity={visualizerState.intensity}
            colorMode={visualizerState.colorMode}
          />
        </motion.div>

        <div className="h-[70vh]" />
        {/* SCROLL CONTENT */}
        <div className="relative z-10">
          {/* SECTION 1: THE VECTOR LANDSCAPE (Fade In) */}
          <div className="h-screen flex items-center justify-center relative">
            <motion.div
              style={{
                opacity: useTransform(
                  scrollYProgress,
                  [0, 0.1, 0.2],
                  [1, 1, 0]
                ),
                scale: useTransform(scrollYProgress, [0, 0.2], [1, 0.8]),
              }}
              className="text-center max-w-4xl px-6"
            >
              <Heading className="text-7xl md:text-9xl text-orange-500 mb-8 tracking-tighter">
                VECTORS
              </Heading>
              <Body className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                The bridge between vulnerability and exploit.
                <br />A vector is not the weapon; it is the{" "}
                <span className="text-orange-400 font-bold">
                  delivery system
                </span>
                .
                <br />
                <span className="text-sm text-gray-500 mt-4 block font-mono">
                  SCROLL TO ANALYZE THREATS
                </span>
              </Body>
            </motion.div>
          </div>

          <div className="h-[70vh]" />
          {/* SECTION 2: THE ATTACK SURFACE (Side Scrolling Cards) */}
          <div className="min-h-[150vh] py-20 px-4 md:px-0 flex flex-col items-center justify-center relative overflow-hidden">
            <motion.div
              style={{
                opacity: useTransform(scrollYProgress, [0, 0.1, 1], [0, 1, 0]),
              }}
              className="text-center mb-16 relative z-10"
            >
              <h3 className="text-4xl font-bold text-white font-mono">
                <span className="text-orange-500">01.</span> THE ARSENAL
              </h3>
              <p className="text-gray-400 mt-2">
                Classifying the delivery mechanisms.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-32 max-w-5xl w-full relative">
              {/* Card 1: Left Slide */}
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ margin: "-20% 0px -20% 0px", once: false }}
                transition={{ duration: 0.8, type: "spring" }}
                className="flex flex-col md:flex-row items-center gap-8 mr-auto md:w-3/4"
              >
                <div className="p-8 border-l-4 border-orange-500 bg-gray-900/80 backdrop-blur-md w-full">
                  <h4 className="text-3xl font-bold text-orange-400 mb-2 font-mono">
                    THE TROJAN
                  </h4>
                  <p className="text-gray-300 mb-4 text-sm font-mono opacity-70">
                    TYPE: DECEPTION
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    Masked as legitimate software. Users install it voluntarily,
                    inviting the wolf into the fold. Once inside, it opens
                    backdoors (RATs) for attackers to enter without knocking.
                  </p>
                  <div className="mt-4 pt-4 border-t border-gray-700 flex justify-between text-xs text-orange-500/70 font-mono">
                    <span>EX: EMOTET</span>
                    <span>PAYLOAD: VARIES</span>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Right Slide */}
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ margin: "-20% 0px -20% 0px", once: false }}
                transition={{ duration: 0.8, type: "spring" }}
                className="flex flex-col md:flex-row items-center gap-8 ml-auto md:w-3/4"
              >
                <div className="p-8 border-r-4 border-red-500 bg-gray-900/80 backdrop-blur-md text-right w-full">
                  <h4 className="text-3xl font-bold text-red-500 mb-2 font-mono">
                    THE WORM
                  </h4>
                  <p className="text-gray-300 mb-4 text-sm font-mono opacity-70">
                    TYPE: PROPAGATION
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    Self-replicating capability. Unlike a virus, it needs no
                    host file. It scans the network, exploits a vulnerability
                    (like SMB in WannaCry), and replicates to the next machine
                    automatically.
                  </p>
                  <div className="mt-4 pt-4 border-t border-gray-700 flex justify-between text-xs text-red-500/70 font-mono">
                    <span>EX: WANNACRY</span>
                    <span>SPEED: EXPONENTIAL</span>
                  </div>
                </div>
              </motion.div>

              {/* Card 3: Left Slide */}
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ margin: "-20% 0px -20% 0px", once: false }}
                transition={{ duration: 0.8, type: "spring" }}
                className="flex flex-col md:flex-row items-center gap-8 mr-auto md:w-3/4"
              >
                <div className="p-8 border-l-4 border-purple-500 bg-gray-900/80 backdrop-blur-md w-full">
                  <h4 className="text-3xl font-bold text-purple-400 mb-2 font-mono">
                    RANSOMWARE
                  </h4>
                  <p className="text-gray-300 mb-4 text-sm font-mono opacity-70">
                    TYPE: EXTORTION
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    The payload encrypts user data with military-grade
                    algorithms. Decryption is mathematically impossible without
                    the private key held by the attacker. It's the monetization
                    of denial.
                  </p>
                  <div className="mt-4 pt-4 border-t border-gray-700 flex justify-between text-xs text-purple-500/70 font-mono">
                    <span>EX: RYUK</span>
                    <span>COST: BILLIONS</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* SECTION 3: THE KILL CHAIN (Sticky like Chapter 1) */}
          <Spacer />
          <div
            ref={killChainRef}
            className="relative h-[500vh] overflow-visible"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="sticky top-0 h-screen w-full overflow-hidden">
                <div className="absolute inset-0" />
              </div>
            </div>

            <div
              className="flex items-center justify-center h-full pointer-events-none"
              // @ts-ignore
              style={getKillChainContainerStyle()}
            >
              <div className="w-full max-w-6xl px-6 flex flex-col items-center pointer-events-auto transition-all duration-700">
                <div
                  className={`text-center mb-10 relative z-10 transition-all duration-700 ${
                    killChainStep > 0
                      ? "-translate-y-6 scale-90"
                      : "translate-y-0 scale-100"
                  }`}
                >
                  <h3 className="text-4xl font-bold text-white font-mono">
                    <span className="text-red-500">02.</span> THE KILL CHAIN
                  </h3>
                </div>

                <div
                  className={`relative w-full flex items-center justify-center transition-all duration-700 ${getKillChainOpacity(
                    1
                  )}`}
                >
                  <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
                    <motion.div
                      style={{
                        rotate: useTransform(
                          smoothKillChain,
                          [0, 0.2, 0.8],
                          [-90, 0, 0]
                        ),
                      }}
                      className="w-full h-full absolute inset-0 border-[2px] border-dashed border-red-500/20 rounded-full"
                    />
                    <motion.div
                      style={{
                        rotate: useTransform(
                          smoothKillChain,
                          [0, 0.2, 0.8],
                          [90, 0, 0]
                        ),
                      }}
                      className="w-full h-full absolute inset-0 border-[1px] border-red-500/10 rounded-full scale-110"
                    />

                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="w-32 h-32 bg-red-900/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.3)]">
                        <span className="font-mono font-bold text-red-500">
                          TARGET
                        </span>
                      </div>
                    </div>

                    <motion.div
                      className="absolute inset-0 z-20"
                      style={{
                        rotate: useTransform(
                          smoothKillChain,
                          [0, 0.2, 0.8],
                          [-90, 0, 0]
                        ),
                      }}
                    >
                      <CycleNode
                        angle={0}
                        title="RECON"
                        desc="Identifying open ports."
                        details="Scanning for open ports (Nmap), identifying service versions, and enumerating vulnerabilities (CVEs) without making contact."
                        scrollProgress={smoothKillChain}
                      />
                      <CycleNode
                        angle={90}
                        title="WEAPONIZE"
                        desc="Binding payload."
                        details="Coupling a remote access trojan (RAT) with an exploit artifact (e.g., PDF) to create a deliverable payload."
                        scrollProgress={smoothKillChain}
                      />
                      <CycleNode
                        angle={180}
                        title="DELIVER"
                        desc="Transmission via Email/Web."
                        details="Transmission of the weaponized bundle to the target via phishing, USB drives, or drive-by downloads."
                        scrollProgress={smoothKillChain}
                      />
                      <CycleNode
                        angle={270}
                        title="EXPLOIT"
                        desc="Code execution."
                        details="Triggering the specific vulnerability code to execute the payload and gain initial access."
                        scrollProgress={smoothKillChain}
                      />
                    </motion.div>
                  </div>
                </div>
                <p className="mt-8 text-gray-400">
                  Hover over the Nodes to see more details
                </p>
              </div>
            </div>
          </div>
          <div className="h-[100vh]" />
          {/* SECTION 4: ACTIVE DEFENSE (Scale Up Game) */}
          <div className="min-h-screen flex flex-col items-center justify-center px-6 pb-20">
            <motion.div
              style={{
                opacity: useTransform(scrollYProgress, [0.8, 0.9], [0, 1]),
                scale: useTransform(scrollYProgress, [0.8, 0.9], [0.8, 1]),
              }}
              className="w-full max-w-4xl"
            >
              <div className="text-center mb-12">
                <h3 className="text-4xl font-bold text-white font-mono mb-4">
                  <span className="text-green-500">03.</span> ACTIVE DEFENSE
                </h3>
                <p className="text-gray-400 max-w-xl mx-auto">
                  Firewalls inspect packets. IDS detects patterns.
                  <br />
                  <span className="text-green-400 font-bold">
                    Your turn. Filter the traffic.
                  </span>
                </p>
              </div>

              <div className="relative shadow-2xl shadow-green-900/20">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-green-500 opacity-30 blur-lg rounded-lg" />
                <FirewallDefenseGame />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Helper component for the cycle
function CycleNode({
  angle,
  title,
  desc,
  details,
  scrollProgress,
}: {
  angle: number;
  title: string;
  desc: string;
  details: string;
  scrollProgress: any;
}) {
  const rad = (angle * Math.PI) / 180;
  const radius = 180;
  const [isHovered, setIsHovered] = useState(false);

  // Determine positioning based on angle (quadrants)
  // 0: Right, Top
  // 90: Right, Bottom
  // 180: Left, Bottom
  // 270: Left, Top
  const isRight = angle <= 90;
  const isBottom = angle >= 90 && angle < 270;

  // Configuration for "Exploded" look
  const textWidth = 288; // w-72 approx
  const xOffset = 180; // Distance from node to start of box (horizontal)
  const yOffset = 100; // Vertical deviation

  const boxLeft = isRight ? xOffset : -(xOffset + textWidth);

  // Connector Line Points
  const elbowX = isRight ? 80 : -80;
  const endX = isRight ? xOffset : -xOffset;
  const endY = isBottom ? yOffset / 2 : -yOffset;

  // Box vertical alignment: roughly centered on the end of the line
  const boxTop = endY - 20;

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 w-0 h-0 flex items-center justify-center z-30"
      style={{
        x: Math.cos(rad) * radius,
        y: Math.sin(rad) * radius,
        rotate: useTransform(scrollProgress, [0.35, 0.45, 0.8], [90, 0, 0]),
      }}
    >
      <div
        className="relative flex flex-col items-center justify-center group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Hit Area & Dot */}
        <div
          className={`w-12 h-12 flex items-center justify-center rounded-full cursor-pointer transition-transform duration-300 ${
            isHovered ? "scale-110" : "scale-100"
          }`}
        >
          <div className="w-4 h-4 bg-red-500 rounded-full shadow-[0_0_15px_rgba(239,68,68,1)] ring-2 ring-transparent group-hover:ring-red-500/50 transition-all" />
        </div>

        {/* Text Label (Always Visible) */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-40 text-center pointer-events-none">
          <h4 className="text-white font-bold font-mono text-sm bg-black/60 backdrop-blur-sm px-2 py-0.5 inline-block rounded border border-red-500/10">
            {title}
          </h4>
          <p className="text-[10px] text-gray-400 leading-tight bg-black/60 backdrop-blur-sm px-1 mt-1 inline-block rounded">
            {desc}
          </p>
        </div>

        {/* Hover Detail Box */}
        <AnimatePresence>
          {isHovered && (
            <div className="absolute left-0 top-0 w-0 h-0 overflow-visible z-[50] pointer-events-none">
              {/* Connector Line SVG */}
              <svg
                width="600"
                height="400"
                className="absolute top-[-200px] left-[-300px] overflow-visible opacity-80"
                style={{ pointerEvents: "none" }}
              >
                <g transform="translate(300, 200)">
                  <path
                    d={`M 0 0 L ${elbowX} 0 L ${endX} ${endY}`}
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                  <circle cx={endX} cy={endY} r="3" fill="#EF4444" />
                </g>
              </svg>

              <motion.div
                initial={{ opacity: 0, x: isRight ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isRight ? 20 : -20 }}
                transition={{ duration: 0.2 }}
                className={`absolute w-72 p-5 border border-dashed border-red-500/50 bg-black/95 backdrop-blur-xl text-left rounded shadow-2xl shadow-red-900/30`}
                style={{
                  left: boxLeft,
                  top: boxTop,
                }}
              >
                <h5 className="text-red-500 font-mono text-sm mb-2 uppercase border-b border-red-500/30 pb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                  Intel: {title}
                </h5>
                <p className="text-gray-300 font-mono text-xs leading-relaxed opacity-90">
                  {details}
                </p>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
