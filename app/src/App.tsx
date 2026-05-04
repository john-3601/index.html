import { useState, useCallback } from "react";
import DockNav from "./components/DockNav";
import Home from "./pages/Home";
import Guide from "./pages/Guide";
import PrinciplesPage from "./pages/PrinciplesPage";
import RulesPage from "./pages/RulesPage";
import WeishiPage from "./pages/WeishiPage";
import CopyingPage from "./pages/CopyingPage";
import PracticePage from "./pages/PracticePage";
import XingshenPage from "./pages/XingshenPage";

export default function App() {
  const [page, setPage] = useState("home");
  const [guideStep, setGuideStep] = useState(0);

  const navigate = useCallback(
    (target: string, stepIndex?: number) => {
      if (stepIndex !== undefined) {
        setGuideStep(stepIndex);
      }
      setPage(target);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    []
  );

  return (
    <div className="relative min-h-screen bg-[#0F172A]">
      {page === "home" && <Home onNavigate={navigate} />}
      {page === "xingshen" && <XingshenPage onBack={() => setPage("home")} />}
      {page === "rules" && <RulesPage onBack={() => setPage("home")} />}
      {page === "guide" && <Guide startStep={guideStep} onBack={() => setPage("home")} />}
      {page === "principles" && <PrinciplesPage onBack={() => setPage("home")} />}
      {page === "copying" && <CopyingPage onBack={() => setPage("home")} />}
      {page === "practice" && <PracticePage onBack={() => setPage("home")} />}
      {page === "weishi" && <WeishiPage onBack={() => setPage("home")} />}

      {page !== "guide" && <DockNav current={page} onNavigate={navigate} />}
    </div>
  );
}
