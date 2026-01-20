import { useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import type { PanInfo } from "framer-motion";
import { Card } from "../../components/ui/Card";
import { Check, AlertTriangle, RefreshCw } from "lucide-react";

interface EmailScenario {
  id: number;
  sender: string;
  subject: string;
  body: string;
  isPhishing: boolean;
  reason: string;
}

const SCENARIOS: EmailScenario[] = [
  {
    id: 1,
    sender: "security@paypa1.com",
    subject: "Urgent: Account Suspended",
    body: "Your account has been flagged for suspicious activity. Click here to verify your identity immediately or you will lose access.",
    isPhishing: true,
    reason: "Check the sender domain 'paypa1.com' and the sense of urgency.",
  },
  {
    id: 2,
    sender: "hr@company.com",
    subject: "Q3 Benefits Update",
    body: "Hi Team, please find the attached summary of the Q3 benefits changes. Let us know if you have questions.",
    isPhishing: false,
    reason: "Standard internal communication, no suspicious links or urgency.",
  },
  {
    id: 3,
    sender: "ceo-urgent@gmail.com",
    subject: "Wire Transfer Needed",
    body: "I am in a meeting and cannot talk. Please process a wire transfer of $5000 to this vendor immediately. I will explain later.",
    isPhishing: true,
    reason:
      "CEO using a Gmail address and demanding urgent financial action bypasses procedure.",
  },
  {
    id: 4,
    sender: "support@google.com",
    subject: "New login from Windows",
    body: "We noticed a new login from a Windows device in Brazil. If this was you, you can ignore this. If not, please review your activity.",
    isPhishing: false,
    reason:
      "Standard security alert, no threats, asks to review rather than click blindly.",
  },
];

export function PhishSpotterGame() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-30, 30]);
  const background = useTransform(
    x,
    [-200, 0, 200],
    ["rgba(220, 38, 38, 0.2)", "rgba(0,0,0,0)", "rgba(16, 185, 129, 0.2)"]
  );

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 100) {
      const isRight = info.offset.x > 0; // Right = Legit, Left = Phish
      const scenario = SCENARIOS[currentIndex];

      // Logic: Left (Negative) = Flag as Phish. Right (Positive) = Mark as Safe.
      const userGuessedSafe = isRight;
      const isCorrect = userGuessedSafe === !scenario.isPhishing;

      if (isCorrect) {
        setScore((prev) => prev + 1);
        setShowResult("Correct!");
      } else {
        setShowResult(isCorrect ? "Correct!" : "Mistake!");
      }

      // Move to next card
      setTimeout(() => {
        setShowResult(null);
        if (currentIndex < SCENARIOS.length - 1) {
          setCurrentIndex((prev) => prev + 1);
          x.set(0);
        } else {
          setCompleted(true);
        }
      }, 500);
    }
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setScore(0);
    setCompleted(false);
    x.set(0);
  };

  const currentScenario = SCENARIOS[currentIndex];

  return (
    <div className="relative w-full max-w-md mx-auto h-[500px] flex flex-col items-center justify-center">
      <h3 className="text-xl font-mono text-purple-400 mb-4 tracking-widest">
        <span className="mr-2">PHISH_SPOTTER_V1.0</span>
        <span>
          [{score}/{SCENARIOS.length}]
        </span>
      </h3>

      {completed ? (
        <Card className="w-full h-80 flex flex-col items-center justify-center gap-6 p-8 text-center border-purple-500/50">
          <h2 className="text-3xl font-bold text-white">Training Complete</h2>
          <p className="text-gray-400">
            You identified {score} out of {SCENARIOS.length} scenarios
            correctly.
          </p>
          <button
            onClick={resetGame}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-none text-white font-mono transition-colors"
          >
            <RefreshCw size={18} /> REBOOT SYSTEM
          </button>
        </Card>
      ) : (
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Background indicators */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500/30 flex flex-col items-center gap-2">
            <AlertTriangle size={40} />
            <span className="font-mono text-xs font-bold uppercase rotate-90 origin-center translate-y-8">
              Report Phish
            </span>
          </div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500/30 flex flex-col items-center gap-2">
            <Check size={40} />
            <span className="font-mono text-xs font-bold uppercase -rotate-90 origin-center translate-y-8">
              Mark Safe
            </span>
          </div>

          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            style={{ x, rotate, background }}
            onDragEnd={handleDragEnd}
            className="absolute w-full z-10 cursor-grab active:cursor-grabbing"
          >
            <Card className="h-96 w-full p-6 flex flex-col gap-4 border-purple-500/30 bg-black/80 backdrop-blur-xl shadow-2xl shadow-purple-900/20">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-bold text-white">
                  {currentScenario.sender[0].toUpperCase()}
                </div>
                <div className="flex-1 overflow-hidden">
                  <h4 className="font-bold text-white truncate">
                    {currentScenario.subject}
                  </h4>
                  <p className="text-xs font-mono text-purple-300 truncate">
                    {currentScenario.sender}
                  </p>
                </div>
              </div>

              <div className="flex-1 py-4 text-gray-300 text-sm leading-relaxed font-mono">
                {currentScenario.body}
              </div>

              <div className="text-xs text-center text-gray-500 uppercase tracking-widest mt-auto">
                &lt; Swipe Left: Phish | Swipe Right: Safe &gt;
              </div>
            </Card>
          </motion.div>
        </div>
      )}

      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`absolute bottom-[-60px] px-6 py-2 rounded-full font-bold font-mono text-sm ${
              showResult === "Correct!"
                ? "bg-green-500/20 text-green-400 border border-green-500/50"
                : "bg-red-500/20 text-red-400 border border-red-500/50"
            }`}
          >
            {showResult}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Fallback if Lucide icons aren't available, but from package.json it seems likely.
// If they fail, I'll replace with text.
