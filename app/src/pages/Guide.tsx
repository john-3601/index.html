import { useState, useEffect, useCallback, useRef } from "react";
import { steps } from "../data/content";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import CalmRipples from "../components/CalmRipples";

interface GuideProps {
  startStep?: number;
  onBack: () => void;
}

export default function Guide({ startStep = 0, onBack }: GuideProps) {
  const [current, setCurrent] = useState(startStep);
  const [subIndex, setSubIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [fadeKey, setFadeKey] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const step = steps[current];
  const dialogues = step.dialogues;

  const next = useCallback(() => {
    if (subIndex < dialogues.length - 1) {
      setSubIndex((p) => p + 1);
      setFadeKey((k) => k + 1);
    } else if (current < steps.length - 1) {
      setCurrent((c) => c + 1);
      setSubIndex(0);
      setFadeKey((k) => k + 1);
    }
  }, [subIndex, dialogues.length, current]);

  const prev = () => {
    if (subIndex > 0) {
      setSubIndex((p) => p - 1);
      setFadeKey((k) => k + 1);
    } else if (current > 0) {
      setCurrent((c) => c - 1);
      setSubIndex(0);
      setFadeKey((k) => k + 1);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setTimeout(() => {
        next();
      }, 6000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, next, current, subIndex]);

  const progress = ((current * dialogues.length + subIndex) / (steps.length * 4)) * 100;

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <CalmRipples />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-[#94A3B8] hover:text-[#F1F5F9] transition-colors text-sm"
        >
          <ChevronLeft size={16} /> 返回
        </button>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#94A3B8]">
            Step {String(current + 1).padStart(2, "0")}
          </span>
          <span className="text-[#D4AF37] text-sm font-medium">
            {step.letter} {step.name}
          </span>
        </div>
        <div className="w-16">
          <div className="h-1 bg-[#1E293B] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#D4AF37] rounded-full transition-all duration-700"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[70vh] px-6">
        <div className="max-w-2xl w-full text-center">
          {/* Step subtitle */}
          <p className="text-[#94A3B8] text-sm mb-8 tracking-wide">
            {step.subtitle}
          </p>

          {/* Coach dialogue */}
          <div key={fadeKey} className="fade-enter mb-12">
            <h2
              className="text-2xl md:text-4xl text-[#F1F5F9] leading-relaxed breathing"
              style={{ fontFamily: "'Noto Serif SC', 'Playfair Display', serif" }}
            >
              「{dialogues[subIndex]}」
            </h2>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={prev}
              disabled={current === 0 && subIndex === 0}
              className="w-12 h-12 rounded-full border border-[#94A3B8]/30 flex items-center justify-center text-[#94A3B8] hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={() => setIsPlaying((p) => !p)}
              className="w-14 h-14 rounded-full border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>

            <button
              onClick={next}
              disabled={current === steps.length - 1 && subIndex === dialogues.length - 1}
              className="w-12 h-12 rounded-full border border-[#94A3B8]/30 flex items-center justify-center text-[#94A3B8] hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Step indicator dots */}
          <div className="flex items-center justify-center gap-2 mt-10">
            {steps.map((_s, i) => (
              <button
                key={i}
                onClick={() => {
                  setCurrent(i);
                  setSubIndex(0);
                  setFadeKey((k) => k + 1);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  i === current
                    ? "bg-[#D4AF37] w-6"
                    : i < current
                    ? "bg-[#D4AF37]/40"
                    : "bg-[#94A3B8]/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom hint */}
      <div className="relative z-10 text-center pb-8">
        <p className="text-xs text-[#94A3B8]/50">
          点击屏幕任意位置，感受涟漪扩散
        </p>
      </div>
    </div>
  );
}
