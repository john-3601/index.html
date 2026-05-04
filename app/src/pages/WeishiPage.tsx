import { useState } from "react";
import { ArrowLeft, User, BookOpen, ChevronRight } from "lucide-react";

interface WeishiProps {
  onBack: () => void;
}

const coaches = [
  {
    name: "李明德",
    title: "资深教练 · 12年践行",
    quote: "洞见不是看见更多，而是看见更深。每一次教练对话，都是两颗心的相遇。",
    style: "温和坚定，善以提问启发自省",
  },
  {
    name: "张雅琴",
    title: "认证教练 · 8年践行",
    quote: "八步法不仅是一套方法，更是一种生命态度。当你真正临在，改变自然发生。",
    style: "细腻敏锐，长于情绪流动引导",
  },
  {
    name: "王浩然",
    title: "首席教练 · 15年践行",
    quote: "从毛泽东思想到唯识学，从阳明心学到西方哲学，八步法融通百家，自成一体。",
    style: "博学深邃，能将经典智慧落地",
  },
];

const reflections = [
  {
    author: "践行者 · 周先生",
    step: "观察",
    text: "以前我以为观察就是用眼睛看，现在明白观察是心在觉察。PROFOUND的第一步让我学会在情绪升起时先停下来，只是看着它。",
  },
  {
    author: "践行者 · 林女士",
    step: "临在",
    text: "临在的练习改变了我和家人的关系。以前我总是急于回应，现在能先安住当下，倾听才真正开始。",
  },
  {
    author: "践行者 · 吴先生",
    step: "调焦",
    text: "工作中我总是被各种琐事淹没。学会调焦后，我能快速识别核心问题，效率提升了，心也安了。",
  },
  {
    author: "践行者 · 陈女士",
    step: "辩证",
    text: "原来辩证不是争论对错，是在矛盾中找到统一。我和合作伙伴的关系从对抗变成了共创。",
  },
  {
    author: "践行者 · 赵先生",
    step: "深化",
    text: "深化不是结束，是新的开始。八步法循环往复，每一轮都有更深的领悟。这是一种终身修行。",
  },
];

export default function WeishiPage({ onBack }: WeishiProps) {
  const [activeTab, setActiveTab] = useState<"coaches" | "reflections">("coaches");

  return (
    <div className="min-h-screen pb-32 px-6">
      <div className="max-w-3xl mx-auto pt-8">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-[#94A3B8] hover:text-[#F1F5F9] transition-colors text-sm mb-10"
        >
          <ArrowLeft size={16} /> 返回首页
        </button>

        {/* Header */}
        <div className="mb-10">
          <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
            TESTIMONIALS
          </p>
          <h1
            className="text-[#F1F5F9] text-3xl md:text-4xl font-semibold mb-4"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            见证
          </h1>
          <p className="text-[#94A3B8] leading-relaxed max-w-lg">
            教练者的风采，践行者的感悟，每一程都是真实的蜕变。
          </p>
        </div>

        {/* Tab切换 */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab("coaches")}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
              activeTab === "coaches"
                ? "bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30"
                : "bg-[#1E293B]/40 text-[#94A3B8] border border-transparent hover:border-[#94A3B8]/20"
            }`}
          >
            <User size={15} />
            教练风采
          </button>
          <button
            onClick={() => setActiveTab("reflections")}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
              activeTab === "reflections"
                ? "bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30"
                : "bg-[#1E293B]/40 text-[#94A3B8] border border-transparent hover:border-[#94A3B8]/20"
            }`}
          >
            <BookOpen size={15} />
            践行感悟
          </button>
        </div>

        {/* 教练风采 */}
        {activeTab === "coaches" && (
          <div className="space-y-5">
            {coaches.map((coach, i) => (
              <div
                key={i}
                className="glass-panel rounded-2xl p-6 md:p-8"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                    <User size={20} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3
                      className="text-[#F1F5F9] text-lg font-semibold"
                      style={{ fontFamily: "'Noto Serif SC', serif" }}
                    >
                      {coach.name}
                    </h3>
                    <p className="text-[#94A3B8] text-xs">{coach.title}</p>
                  </div>
                </div>
                <p
                  className="text-[#F1F5F9]/90 text-sm leading-relaxed mb-3 pl-16"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  「{coach.quote}」
                </p>
                <div className="flex items-center gap-2 pl-16">
                  <ChevronRight size={12} className="text-[#D4AF37]/60" />
                  <p className="text-[#94A3B8]/60 text-xs">{coach.style}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 践行感悟 */}
        {activeTab === "reflections" && (
          <div className="space-y-5">
            {reflections.map((r, i) => (
              <div
                key={i}
                className="glass-panel rounded-2xl p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="px-2.5 py-1 rounded-md text-xs font-medium"
                    style={{
                      backgroundColor: "#D4AF3715",
                      color: "#D4AF37",
                    }}
                  >
                    {r.step}
                  </span>
                  <p className="text-[#94A3B8]/60 text-xs">{r.author}</p>
                </div>
                <p
                  className="text-[#F1F5F9]/90 text-sm leading-relaxed"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  {r.text}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
