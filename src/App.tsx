import { useEffect, useState } from "react";
import { Layout } from "./components/layout/Layout";
import { Section } from "./components/ui/Section";
import { Heading, Body } from "./components/ui/Text";
import { BootSequence } from "./modules/BootSequence";
import HumanErrorModule from "./modules/HumanError";
import { Infrastructure } from "./modules/Infrastructure";
import { Vectors } from "./modules/Vectors";
import { ModuleNavigation } from "./components/layout/ModuleNavigation";
import { Exploit } from "./modules/Exploit";
import { DataHarvest } from "./modules/DataHarvest";
import { Conclusion } from "./modules/Conclusion";

type RouteState = {
  pathname: string;
  hash: string;
};

const useRoute = (): RouteState & { navigate: (to: string) => void } => {
  const [route, setRoute] = useState<RouteState>(() => ({
    pathname: window.location.pathname,
    hash: window.location.hash,
  }));

  useEffect(() => {
    const onChange = () =>
      setRoute({
        pathname: window.location.pathname,
        hash: window.location.hash,
      });
    window.addEventListener("popstate", onChange);
    window.addEventListener("hashchange", onChange);
    return () => {
      window.removeEventListener("popstate", onChange);
      window.removeEventListener("hashchange", onChange);
    };
  }, []);

  const navigate = (to: string) => {
    window.history.pushState({}, "", to);
    setRoute({
      pathname: window.location.pathname,
      hash: window.location.hash,
    });
  };

  return { ...route, navigate };
};

const Home = ({ onNavigate }: { onNavigate: (to: string) => void }) => {
  return (
    <>
      <BootSequence onStart={() => onNavigate("/modules#infrastructure")} />
      <Section>
        <div className="w-full max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <Heading className="mb-0">Navigate the thesis</Heading>
            <Body className="mx-auto text-gray-400 max-w-3xl">
              A lightweight overview of what awaits: the infrastructure
              backbone, attack vectors in motion, and the human layer where most
              breaches begin. Jump straight into the modules or keep scrolling.
            </Body>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            <button
              onClick={() => onNavigate("/modules#infrastructure")}
              className="group rounded-xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-white/30"
            >
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
                Module 01
              </p>
              <p className="mt-2 text-2xl font-semibold">Infrastructure</p>
              <p className="mt-2 text-sm text-gray-400">
                The backbone, timelines, and network depth.
              </p>
              <span className="mt-4 inline-flex items-center text-[10px] font-mono uppercase tracking-[0.18em] text-gray-500 group-hover:text-white">
                Go to /modules#infrastructure
              </span>
            </button>

            <button
              onClick={() => onNavigate("/modules#vectors")}
              className="group rounded-xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-white/30"
            >
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
                Module 02
              </p>
              <p className="mt-2 text-2xl font-semibold">Attack Vectors</p>
              <p className="mt-2 text-sm text-gray-400">
                Delivery systems, kill chains, and active defense.
              </p>
              <span className="mt-4 inline-flex items-center text-[10px] font-mono uppercase tracking-[0.18em] text-gray-500 group-hover:text-white">
                Go to /modules#vectors
              </span>
            </button>

            <button
              onClick={() => onNavigate("/modules#exploit")}
              className="group rounded-xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-white/30"
            >
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
                Module 03
              </p>
              <p className="mt-2 text-2xl font-semibold">Exploitation</p>
              <p className="mt-2 text-sm text-gray-400">
                Buffer overflows, stack smashing, and memory corruption.
              </p>
              <span className="mt-4 inline-flex items-center text-[10px] font-mono uppercase tracking-[0.18em] text-gray-500 group-hover:text-white">
                Go to /modules#exploit
              </span>
            </button>

            <button
              onClick={() => onNavigate("/modules#human-error")}
              className="group rounded-xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-white/30"
            >
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
                Module 04
              </p>
              <p className="mt-2 text-2xl font-semibold">Human Error</p>
              <p className="mt-2 text-sm text-gray-400">
                Psychology of breaches and the human firewall.
              </p>
              <span className="mt-4 inline-flex items-center text-[10px] font-mono uppercase tracking-[0.18em] text-gray-500 group-hover:text-white">
                Go to /modules#human-error
              </span>
            </button>

            <button
              onClick={() => onNavigate("/modules#data-harvest")}
              className="group rounded-xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-white/30"
            >
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
                Module 05
              </p>
              <p className="mt-2 text-2xl font-semibold">Data Harvest</p>
              <p className="mt-2 text-sm text-gray-400">
                Corporate surveillance, data aggregation, and breach impact.
              </p>
              <span className="mt-4 inline-flex items-center text-[10px] font-mono uppercase tracking-[0.18em] text-gray-500 group-hover:text-white">
                Go to /modules#data-harvest
              </span>
            </button>

            <button
              onClick={() => onNavigate("/modules#conclusion")}
              className="group rounded-xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-white/30"
            >
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
                Module 06
              </p>
              <p className="mt-2 text-2xl font-semibold">Conclusion</p>
              <p className="mt-2 text-sm text-gray-400">
                What can you do? Defense strategies and wrap up.
              </p>
              <span className="mt-4 inline-flex items-center text-[10px] font-mono uppercase tracking-[0.18em] text-gray-500 group-hover:text-white">
                Go to /modules#conclusion
              </span>
            </button>
          </div>
        </div>
      </Section>
    </>
  );
};

const ModulesPage = () => (
  <>
    <Infrastructure />
    <Vectors />
    <Exploit />
    <HumanErrorModule />
    <DataHarvest />
    <Conclusion />
  </>
);

const App = () => {
  const { pathname, hash, navigate } = useRoute();
  const isModulesPage = pathname.startsWith("/modules");

  useEffect(() => {
    if (!isModulesPage) return;
    if (!hash) return;
    const id = hash.replace("#", "");
    // Delay to ensure sections have rendered before scroll
    const handle = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
    return () => window.clearTimeout(handle);
  }, [isModulesPage, hash]);

  return (
    <Layout>
      {isModulesPage && <ModuleNavigation />}
      {isModulesPage ? <ModulesPage /> : <Home onNavigate={navigate} />}
    </Layout>
  );
};

export default App;
