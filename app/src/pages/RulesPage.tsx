import { useEffect, useRef } from "react";
import { rules, quotes, principles } from "../data/content";
import { ArrowLeft, Shield, Sparkles, Heart } from "lucide-react";

interface RulesProps {
  onBack: () => void;
}

export default function RulesPage({ onBack }: RulesProps) {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const setRef = (index: number) => (el: HTMLDivElement | null) => {
    sectionRefs.current[index] = el;
  };

  useEffect(() => {
    const observers = sectionRefs.current.map((el) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("slide-up-enter");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      if (el) obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <div className="min-h-screen pb-32 px-6">
      <div className="max-w-3xl mx-auto pt-8">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-[#94A3B8] hover:text-[#F1F5F9] transition-colors text-sm mb-10"
        >
          <ArrowLeft size={16} /> 返回首页
        </button>

        {/* ===== 教练守则 ===== */}
        <div className="mb-16">
          <div className="mb-12">
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
              COACHING RULES
            </p>
            <h1
              className="text-[#F1F5F9] text-3xl md:text-4xl font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              社规
            </h1>
            <p className="text-[#94A3B8] text-sm mt-2">
              守则为基，原理为纲，金句为引
            </p>
          </div>

          <div className="mb-12">
            <h2
              className="text-[#F1F5F9] text-2xl md:text-3xl font-semibold mb-8"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              教练守则
            </h2>
          </div>

          <div className="space-y-4">
            {rules.map((rule, i) => (
              <div
                key={i}
                ref={setRef(i)}
                className="opacity-0 glass-panel rounded-xl p-5 flex items-start gap-4"
              >
                <Shield className="w-5 h-5 text-[#D4AF37] mt-0.5 shrink-0" />
                <p className="text-[#F1F5F9] text-sm md:text-base">{rule}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ===== 核心原理 ===== */}
        <div className="mb-16">
          <div className="mb-12">
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
              CORE PRINCIPLES
            </p>
            <h2
              className="text-[#F1F5F9] text-2xl md:text-3xl font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              核心原理
            </h2>
          </div>

          <div className="space-y-5">
            {principles.map((p, i) => (
              <div
                key={i}
                ref={setRef(rules.length + i)}
                className="opacity-0 glass-panel rounded-2xl p-6 md:p-8"
              >
                <div className="flex items-baseline gap-4 mb-4">
                  <span
                    className="text-4xl font-bold text-[#D4AF37]/20"
                    style={{ fontFamily: "'Bodoni Moda', serif" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className="text-xl md:text-2xl text-[#F1F5F9] font-semibold"
                    style={{ fontFamily: "'Noto Serif SC', serif" }}
                  >
                    {p.title}
                  </h3>
                </div>
                <p className="text-[#94A3B8] leading-[1.8] text-base md:text-lg pl-14">
                  {p.content}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ===== 核心金句 ===== */}
        <div>
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-3">
              <Heart className="w-5 h-5 text-[#D4AF37]" />
              <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase">
                GOLDEN QUOTES
              </p>
            </div>
            <h2
              className="text-[#F1F5F9] text-2xl md:text-3xl font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              核心金句
            </h2>
          </div>

          <div className="space-y-4">
            {quotes.map((q, i) => (
              <div key={i} className="glass-panel rounded-xl p-5 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-[#D4AF37]/60 mt-0.5 shrink-0" />
                <p
                  className="text-[#F1F5F9] text-base leading-relaxed"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  {q}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
