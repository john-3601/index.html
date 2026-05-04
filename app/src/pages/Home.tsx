import { useEffect, useRef, useState } from "react";
import { steps } from "../data/content";
import {
  ChevronRight,
  ArrowRight,
  Users,
  Clock,
  MapPin,
  Sparkles,
  Target,
  Heart,
  Brain,
  Zap,
  MessageCircle,
  Calendar,
  Shield,
  CheckCircle2,
} from "lucide-react";
import Mandala from "../components/Mandala";
import RippleCanvas from "../components/RippleCanvas";

interface HomeProps {
  onNavigate: (page: string, stepIndex?: number) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const setRef = (index: number) => (el: HTMLDivElement | null) => {
    sectionRefs.current[index] = el;
  };

  return (
    <div className="min-h-screen pb-32">
      {/* ===== HERO ===== */}
      <section className="relative h-screen w-full overflow-hidden">
        <Mandala />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-6">
          <p
            className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-4 font-light"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            PROFOUND · 深度思考
          </p>
          <h1
            className="text-[#F1F5F9] text-4xl md:text-6xl font-semibold text-center mb-6 gold-glow leading-tight"
            style={{ fontFamily: "'Noto Serif SC', 'Playfair Display', serif" }}
          >
            洞见思社
          </h1>
          <p
            className="text-[#94A3B8] text-sm md:text-lg tracking-wide mb-8 text-center max-w-md"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            八步行深 · 见证幸福 · 全然自由
          </p>

          {/* 标签 */}
          <div className="flex flex-wrap justify-center gap-3 pointer-events-auto mb-10">
            {["教练引导", "经典践行", "回归本真"].map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 rounded-full text-xs border border-[#D4AF37]/30 text-[#D4AF37] bg-[#D4AF37]/5"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={() => onNavigate("guide")}
            className="pointer-events-auto group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/20 transition-all duration-500"
          >
            <span className="text-sm tracking-wider">立即体验引导</span>
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 transition-opacity duration-1000 ${
            scrolled ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="w-px h-12 bg-gradient-to-b from-[#D4AF37] to-transparent mx-auto" />
        </div>
      </section>

      {/* ===== 工作坊引言 ===== */}
      <section className="py-24 md:py-32 px-6 bg-[#0F172A]">
        <div
          ref={setRef(0)}
          className="opacity-0 max-w-2xl mx-auto text-center"
        >
          <Sparkles className="w-6 h-6 text-[#D4AF37] mx-auto mb-6" />
          <h2
            className="text-[#F1F5F9] text-2xl md:text-3xl font-semibold mb-8 leading-relaxed"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            这不是一场课程，而是一次回归
          </h2>
          <p className="text-[#94A3B8] text-base md:text-lg leading-[1.9]">
            在这个工作坊中，你将体验到一套完整的情绪释放与身心回归体系——
            <span className="text-[#D4AF37]">洞见八步法</span>。
            不分析、不对抗、不挖掘过去，只是允许感受自然浮现、自然离开。
            当深层恐惧被释放，心智自然安静，你会回到那个不被任何外境扰动的
            <span className="text-[#D4AF37]">全然自由</span>。
          </p>
        </div>
      </section>

      {/* ===== 工作坊流程：八步法 ===== */}
      <section className="relative min-h-screen bg-black py-20 overflow-hidden">
        <RippleCanvas active={true} />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <div
            ref={setRef(1)}
            className="opacity-0 text-center mb-16"
          >
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
              WORKSHOP FLOW
            </p>
            <h2
              className="text-[#F1F5F9] text-3xl md:text-4xl font-semibold mb-4"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              工作坊流程
            </h2>
            <p className="text-[#94A3B8] text-sm max-w-md mx-auto">
              完整的八步行深，带领你从觉察到回归，每一步都是一次深层转化
            </p>
          </div>

          {/* 步骤列表 + 详情 */}
          <div className="grid md:grid-cols-12 gap-6 items-start">
            {/* 左侧步骤导航 */}
            <div className="md:col-span-5 flex md:flex-col flex-wrap gap-2 md:gap-3">
              {steps.map((step, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`flex items-center gap-3 md:gap-4 px-4 md:px-5 py-3 rounded-xl transition-all duration-500 w-full text-left ${
                    activeStep === i
                      ? "bg-[#D4AF37]/10 border border-[#D4AF37]/30"
                      : "bg-[#1E293B]/40 border border-transparent hover:border-[#94A3B8]/20"
                  }`}
                >
                  <span
                    className={`text-xl md:text-2xl font-bold transition-colors duration-500 shrink-0 ${
                      activeStep === i
                        ? "text-[#D4AF37]"
                        : "text-[#94A3B8]/50"
                    }`}
                    style={{ fontFamily: "'Bodoni Moda', serif" }}
                  >
                    {step.letter}
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`block text-sm font-medium transition-colors duration-500 ${
                        activeStep === i
                          ? "text-[#F1F5F9]"
                          : "text-[#94A3B8]"
                      }`}
                    >
                      {step.name}
                    </span>
                    <span className="text-xs text-[#94A3B8]/70 hidden md:block">
                      {step.subtitle}
                    </span>
                  </div>
                  {activeStep === i && (
                    <ChevronRight
                      size={14}
                      className="text-[#D4AF37] ml-auto shrink-0"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* 右侧详情面板 */}
            <div className="md:col-span-7">
              <div className="glass-panel rounded-2xl p-6 md:p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span
                      className="text-5xl md:text-6xl font-bold text-[#D4AF37]/20 block mb-1 leading-none"
                      style={{ fontFamily: "'Bodoni Moda', serif" }}
                    >
                      {steps[activeStep].letter}
                    </span>
                    <h3
                      className="text-xl md:text-2xl text-[#F1F5F9] font-semibold"
                      style={{ fontFamily: "'Noto Serif SC', serif" }}
                    >
                      {steps[activeStep].name}
                    </h3>
                    <p className="text-[#94A3B8] text-sm mt-1">
                      {steps[activeStep].subtitle}
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate("guide", activeStep)}
                    className="flex items-center gap-1 text-[#D4AF37] text-xs hover:text-[#F1F5F9] transition-colors shrink-0 ml-3"
                  >
                    体验引导 <ArrowRight size={14} />
                  </button>
                </div>

                {/* 唯识学对应 */}
                <div
                  className="mb-6 rounded-xl p-4"
                  style={{
                    backgroundColor: `${steps[activeStep].color}08`,
                    border: `1px solid ${steps[activeStep].color}15`,
                  }}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: steps[activeStep].color }}
                    >
                      {steps[activeStep].weishi.wisdom}
                    </span>
                    <span className="text-[#94A3B8]/40 text-[10px]">·</span>
                    <span className="text-[#94A3B8]/70 text-[10px]">
                      {steps[activeStep].weishi.consciousness}
                    </span>
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: `${steps[activeStep].color}cc` }}
                  >
                    {steps[activeStep].weishi.description}
                  </p>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] text-[#94A3B8] uppercase tracking-widest mb-2">
                    核心
                  </p>
                  <p className="text-[#F1F5F9] text-sm leading-relaxed">
                    {steps[activeStep].core}
                  </p>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] text-[#94A3B8] uppercase tracking-widest mb-2">
                    目标
                  </p>
                  <ul className="space-y-2">
                    {steps[activeStep].goals.map((g, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-[#94A3B8]"
                      >
                        <ChevronRight
                          size={14}
                          className="mt-0.5 text-[#D4AF37] shrink-0"
                        />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[10px] text-[#94A3B8] uppercase tracking-widest mb-2">
                    现场引导
                  </p>
                  <div className="space-y-2">
                    {steps[activeStep].dialogues.slice(0, 2).map((d, j) => (
                      <p
                        key={j}
                        className="text-sm text-[#F1F5F9] italic pl-3 border-l-2 border-[#D4AF37]/30 leading-relaxed"
                        style={{ fontFamily: "'Noto Serif SC', serif" }}
                      >
                        「{d}」
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 你将收获 ===== */}
      <section className="py-24 md:py-32 px-6 bg-[#0F172A]">
        <div className="max-w-4xl mx-auto">
          <div
            ref={setRef(2)}
            className="opacity-0 text-center mb-16"
          >
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
              WHAT YOU'LL GAIN
            </p>
            <h2
              className="text-[#F1F5F9] text-3xl md:text-4xl font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              你将收获
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {[
              {
                icon: Brain,
                title: "一套完整的自我觉察工具",
                desc: "随时随地识别情绪背后的深层模式，不再被情绪牵着走。",
              },
              {
                icon: Heart,
                title: "深层情绪释放能力",
                desc: "学会不压抑、不对抗的行深，让情绪自然流动与消散。",
              },
              {
                icon: Shield,
                title: "不被外境扰动的平静",
                desc: "回归本真存在，在压力和变化中保持内在的稳定与安宁。",
              },
              {
                icon: Zap,
                title: "教练式陪伴他人的能力",
                desc: "掌握中立、安全、不拯救的教练姿态，成为身边人的光。",
              },
            ].map((item, i) => (
              <div
                key={i}
                ref={setRef(3 + i)}
                className="opacity-0 glass-panel rounded-2xl p-6 md:p-8"
              >
                <item.icon className="w-6 h-6 text-[#D4AF37] mb-4" />
                <h3
                  className="text-[#F1F5F9] text-lg font-semibold mb-2"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 适合人群 ===== */}
      <section className="py-24 px-6 bg-[#0F172A]">
        <div className="max-w-3xl mx-auto">
          <div
            ref={setRef(7)}
            className="opacity-0 text-center mb-12"
          >
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
              WHO IS IT FOR
            </p>
            <h2
              className="text-[#F1F5F9] text-3xl md:text-4xl font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              适合谁参加
            </h2>
          </div>

          <div
            ref={setRef(8)}
            className="opacity-0 space-y-4"
          >
            {[
              "长期处于紧绷、内耗、焦虑状态，想要真正释放而非暂时缓解",
              "对情绪管理、身心成长有深度需求，而非寻求表面技巧",
              "心理咨询师、教练、HR、管理者等需要陪伴他人的角色",
              "渴望回归内心平静，找到不被外境扰动的内在自由",
            ].map((text, i) => (
              <div
                key={i}
                className="flex items-start gap-4 glass-panel rounded-xl p-5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] mt-0.5 shrink-0" />
                <p className="text-[#94A3B8] text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 带领人 ===== */}
      <section className="py-24 px-6 bg-[#0F172A]">
        <div className="max-w-3xl mx-auto">
          <div
            ref={setRef(9)}
            className="opacity-0 text-center mb-12"
          >
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
              FACILITATOR
            </p>
            <h2
              className="text-[#F1F5F9] text-3xl md:text-4xl font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              工作坊带领人
            </h2>
          </div>

          <div
            ref={setRef(10)}
            className="opacity-0 glass-panel rounded-2xl p-8 md:p-10 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#1E293B] border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <h3
              className="text-[#F1F5F9] text-xl font-semibold mb-2"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              洞见教练
            </h3>
            <p className="text-[#D4AF37] text-xs tracking-wider mb-6">
              PROFOUND 认证带领者
            </p>
            <p className="text-[#94A3B8] text-sm leading-[1.8] max-w-md mx-auto">
              以中立、安全、全然同在的态度陪伴每一位学员。不拯救、不分析、不评判，
              只是创造一个安全的容器，让被压住的情绪自然上浮，让真相自然浮现。
            </p>
          </div>
        </div>
      </section>

      {/* ===== 课程信息 ===== */}
      <section className="py-24 px-6 bg-[#0F172A]">
        <div className="max-w-2xl mx-auto">
          <div
            ref={setRef(11)}
            className="opacity-0 text-center mb-12"
          >
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
              WORKSHOP INFO
            </p>
            <h2
              className="text-[#F1F5F9] text-3xl md:text-4xl font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              课程信息
            </h2>
          </div>

          <div
            ref={setRef(12)}
            className="opacity-0 glass-panel rounded-2xl p-6 md:p-8"
          >
            <div className="space-y-6">
              {[
                { icon: Calendar, label: "时间", value: "2025年6月 · 周末两日" },
                { icon: Clock, label: "时长", value: "共计 12 小时（6h × 2天）" },
                { icon: MapPin, label: "形式", value: "线上直播 + 线下席位同步" },
                { icon: Users, label: "人数", value: "小班制，限 20 人" },
                { icon: MessageCircle, label: "互动", value: "现场练习 + 分组教练 + 答疑" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 pb-5 border-b border-[#94A3B8]/10 last:border-0 last:pb-0"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#94A3B8] mb-0.5">{item.label}</p>
                    <p className="text-[#F1F5F9] text-sm font-medium">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 核心原理（精简版） ===== */}
      <section className="py-24 md:py-32 px-6 bg-[#0F172A]">
        <div className="max-w-4xl mx-auto">
          <div
            ref={setRef(13)}
            className="opacity-0 text-center mb-16"
          >
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
              CORE PRINCIPLES
            </p>
            <h2
              className="text-[#F1F5F9] text-3xl md:text-4xl font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              核心原理
            </h2>
          </div>

          <div className="space-y-20">
            {[
              {
                num: "01",
                title: "痛苦本源",
                text: "所有痛苦、紧绷、内耗、恐惧，底层都是对",
                highlight: "消失、失控、终结",
                tail: "的深层生存恐惧，被长期压抑，并被误认为真实危险。",
              },
              {
                num: "02",
                title: "释放本质",
                text: "不分析、不对抗、不发泄、不改变。只要允许感受自然浮现、自然离开，它就会",
                highlight: "自动消散",
                tail: "。",
              },
              {
                num: "03",
                title: "三层驱动",
                text: "",
                highlight: "想要被认同 → 想要控制 → 想要安全生存",
                tail: "。一切情绪，都源于这三大内在需求；一切需求，都归于底层恐惧。",
              },
              {
                num: "04",
                title: "终极目标",
                text: "释放深层恐惧 → 心智安静 → 回归本真存在 → 进入不被任何外境扰动的",
                highlight: "全然自由",
                tail: "。",
              },
            ].map((p, i) => (
              <div
                key={i}
                ref={setRef(14 + i)}
                className="opacity-0"
              >
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="text-[#D4AF37] text-sm font-medium">
                    {p.num}
                  </span>
                  <h3
                    className="text-2xl md:text-3xl text-[#F1F5F9] font-semibold"
                    style={{ fontFamily: "'Noto Serif SC', serif" }}
                  >
                    {p.title}
                  </h3>
                </div>
                <p className="text-[#94A3B8] text-lg leading-[1.8] pl-10">
                  {p.text}
                  <span className="text-[#D4AF37]">{p.highlight}</span>
                  {p.tail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA 报名 ===== */}
      <section className="py-24 px-6 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5">
          <div className="spectrum" style={{ animationDuration: "60s" }} />
        </div>
        <div
          ref={setRef(18)}
          className="opacity-0 relative z-10 text-center max-w-lg mx-auto"
        >
          <h2
            className="text-[#F1F5F9] text-2xl md:text-3xl font-semibold mb-4"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            准备好回归本真了吗？
          </h2>
          <p className="text-[#94A3B8] text-sm mb-10 leading-relaxed">
            感受不会伤害你，抗拒才会。给自己一个全然允许的空间。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate("guide")}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/25 transition-all duration-500 w-full sm:w-auto justify-center"
            >
              <span className="text-sm tracking-wider font-medium">
                立即体验引导
              </span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <button
              onClick={() => onNavigate("rules")}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#94A3B8]/20 text-[#94A3B8] hover:text-[#F1F5F9] hover:border-[#94A3B8]/40 transition-all duration-500 w-full sm:w-auto justify-center"
            >
              <span className="text-sm tracking-wider">了解更多</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
