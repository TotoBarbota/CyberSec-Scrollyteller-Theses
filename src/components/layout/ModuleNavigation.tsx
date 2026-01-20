import { useEffect, useState } from "react";
import { motion } from "motion/react";

const MODULES = [
  { id: "infrastructure", label: "Infrastructure", number: "01" },
  { id: "vectors", label: "Attack Vectors", number: "02" },
  { id: "exploit", label: "Exploitation", number: "03" },
  { id: "human-error", label: "Human Error", number: "04" },
  { id: "data-harvest", label: "Data Harvest", number: "05" },
  { id: "conclusion", label: "Conclusion", number: "06" },
];

export const ModuleNavigation = () => {
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      // Check center of viewport to determine active module
      const viewportCenter = scrollY + viewportHeight / 3;

      let currentModule = null;
      let currentProgress = 0;

      for (const module of MODULES) {
        const element = document.getElementById(module.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          const elementTop = rect.top + scrollY;
          const elementHeight = rect.height;
          const elementBottom = elementTop + elementHeight;

          // If the viewport center is within this module
          if (viewportCenter >= elementTop && viewportCenter < elementBottom) {
            currentModule = module.id;

            // Calculate progress
            // We want progress to be 0 when we just enter, and 1 when we are about to leave
            const scrolledInto = scrollY - elementTop;
            const scrollableHeight = elementHeight - viewportHeight;

            if (scrollableHeight > 0) {
              currentProgress = Math.max(
                0,
                Math.min(1, scrolledInto / scrollableHeight)
              );
            } else {
              currentProgress = 1;
            }
            break;
          }
        }
      }

      setActiveModule(currentModule);
      setProgress(currentProgress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-end gap-4 pointer-events-none">
      {MODULES.map((module) => (
        <div
          key={module.id}
          className="flex flex-col items-end gap-2 pointer-events-auto"
        >
          <a
            href={`#${module.id}`}
            className={`group flex items-center gap-3 transition-all duration-300 ${
              activeModule === module.id
                ? "opacity-100"
                : "opacity-40 hover:opacity-80"
            }`}
            title={module.label}
          >
            <span
              className={`text-[10px] font-mono uppercase tracking-wider transition-all duration-300 ${
                activeModule === module.id
                  ? "text-white text-shadow-glow"
                  : "text-gray-400"
              }`}
            >
              {module.label}
            </span>
            <div
              className={`w-3 h-3 rounded-full border border-white transition-all duration-300 ${
                activeModule === module.id
                  ? "bg-white scale-125 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                  : "bg-transparent hover:bg-white/20"
              }`}
            />
          </a>

          {/* Progress Bar for Active Module */}
          <div
            className={`transition-all duration-500 ease-in-out overflow-hidden flex justify-end mr-[5px] ${
              activeModule === module.id ? "h-24 opacity-100" : "h-0 opacity-0"
            }`}
          >
            <div className="w-[2px] h-full bg-white/20 rounded-full overflow-hidden relative">
              <motion.div
                className="absolute top-0 left-0 w-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                style={{ height: `${progress * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
