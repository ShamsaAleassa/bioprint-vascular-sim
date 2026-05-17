import { useRef } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import UAEContextSection from "./components/UAEContextSection";
import ProblemSection from "./components/ProblemSection";
import SimulationSection from "./components/SimulationSection";
import DiffusionCalculator from "./components/DiffusionCalculator";
import WhatThisTeachesSection from "./components/WhatThisTeachesSection";
import DesignLabSection from "./components/DesignLabSection";
import AIConnectionSection from "./components/AIConnectionSection";
import RoadmapSection from "./components/RoadmapSection";
import LimitationsSection from "./components/LimitationsSection";
import SourcesSection from "./components/SourcesSection";

export default function App() {
  const simRef = useRef(null);

  const scrollToSimulation = () => {
    simRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onRunSimulation={scrollToSimulation} />

      <HeroSection onRunSimulation={scrollToSimulation} />

      <div id="uae">
        <UAEContextSection />
      </div>

      <div id="problem">
        <ProblemSection />
      </div>

      <div id="simulation">
        <SimulationSection sectionRef={simRef} />
      </div>

      <DiffusionCalculator />

      <WhatThisTeachesSection />

      <div id="designlab">
        <DesignLabSection />
      </div>

      <div id="ai">
        <AIConnectionSection />
      </div>

      <RoadmapSection />

      <LimitationsSection />

      <div id="sources">
        <SourcesSection />
      </div>

      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="text-sm leading-relaxed">
            Created by{" "}
            <span className="text-white font-medium">Shamsa Aleassa</span> as part of a focus project on
            AI, bioprinting, and organ shortage.
          </div>
          <div className="mt-3 text-xs text-slate-600">
            Educational use only. Not a medical resource. Data sourced from UAE government and peer-reviewed
            literature as cited.
          </div>
        </div>
      </footer>
    </div>
  );
}
