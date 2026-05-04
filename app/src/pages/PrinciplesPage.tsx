import { useEffect, useRef } from "react";
import {
  ArrowLeft, Ear, MessageCircle, RotateCcw,
  Target, Heart, Shield, Sparkles, Users
} from "lucide-react";

interface PrinciplesProps {
  onBack: () => void;
}

const principles = [
  {
    title: "痛苦本源原理",
    icon: Target,
    color: "#D4AF37",
    content: "所有痛苦、紧绷、内耗、恐惧，底层都是对消失、失控、终结的深层生存恐惧，被长期压抑，并被误认为真实危险。这种恐惧不是「坏」的，它是人类进化过程中形成的一种保护机制。但当这种恐惧被过度激活、长期压抑时，它就会转化为各种心理问题。洞见教练的第一步，就是帮助被教练者看见这种深层恐惧的存在，而不是继续压抑它。"
  },
  {
    title: "释放本质原理",
    icon: Heart,
    color: "#8B9DAF",
    content: "不分析、不对抗、不发泄、不改变。只要允许感受自然浮现、自然离开，它就会自动消散。当我们停止与自己的情绪对抗时，情绪反而失去了力量。就像水波一样——你越用力去压制它，它反弹得越高；你只是看着它，它自然会平静下来。"
  },
  {
    title: "三层驱动原理",
    icon: Shield,
    color: "#C4956A",
    content: "想要被认同、想要控制、想要安全生存——一切情绪，都源于这三大内在需求；一切需求，都归于底层恐惧。被认同对应归属感，控制对应确定感，安全生存对应存在本身。理解了这个三层结构，就能够理解任何情绪反应的底层逻辑。"
  },
  {
    title: "终极目标原理",
    icon: Sparkles,
    color: "#7BA085",
    content: "释放深层恐惧→心智安静→回归本真存在→进入不被任何外境扰动的全然自由。这是洞见思维八步法的终极愿景——不是成为一个「更好」的自己，而是回归那个本来就很完整、本来就很自由的本真存在。"
  }
];

const listenSkills = [
  "表层倾听（听内容）——了解被教练者说了什么",
  "深层倾听（听情绪）——感知话语背后的情感状态",
  "元层倾听（听模式）——觉察反复出现的思维和行为模式"
];

const questionSkills = [
  "开放式提问——「发生了什么？」而非「是不是这样？」",
  "聚焦式提问——「这里最重要的是什么？」",
  "深入式提问——「如果继续往下问一层，那会是什么？」",
  "反转式提问——「如果不是这样，那会怎样？」",
  "沉默式提问——有时候最大的提问是沉默"
];

const feedbackSkills = [
  "镜像反馈——「我注意到你刚才说到XX时，语速变慢了」",
  "确认反馈——「我听到你说的是XX，我理解得对吗？」",
  "挑战反馈——「如果换一种方式来看，那会怎样？」"
];

const selfCultivation = [
  { title: "日常觉察", desc: "每天保持至少15分钟的正念冥想，培养持续的觉知习惯。" },
  { title: "定期静修", desc: "每季度参加一次为期2-3天的静默静修，深化临在体验。" },
  { title: "个人教练", desc: "每位教练都应该有自己的教练，通过被教练来持续清理盲区。" },
  { title: "理论学习", desc: "持续阅读哲学、心理学、神经科学等领域的最新研究成果。" },
  { title: "阴影工作", desc: "定期的梦境分析、情绪释放、关系反思，觉察被压抑的部分。" }
];

export default function PrinciplesPage({ onBack }: PrinciplesProps) {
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
        { threshold: 0.1 }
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

        <div className="mb-10">
          <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3">
            CORE PRINCIPLES
          </p>
          <h1
            className="text-[#F1F5F9] text-3xl md:text-4xl font-semibold mb-3"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            核心原理
          </h1>
          <p className="text-[#94A3B8] text-sm leading-relaxed">
            四大核心原理构成洞见教练方法论体系的哲学基础。
          </p>
        </div>

        {/* 四大原理 */}
        <div className="space-y-5 mb-12">
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={i}
                ref={setRef(i)}
                className="opacity-0 glass-panel rounded-2xl p-6"
                style={{ borderLeft: `3px solid ${p.color}40` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${p.color}12` }}
                  >
                    <Icon size={16} style={{ color: p.color }} />
                  </div>
                  <h2
                    className="text-[#F1F5F9] text-lg font-semibold"
                    style={{ fontFamily: "'Noto Serif SC', serif" }}
                  >
                    {p.title}
                  </h2>
                </div>
                <p className="text-[#94A3B8] text-sm leading-relaxed">
                  {p.content}
                </p>
              </div>
            );
          })}
        </div>

        {/* 引导技术 */}
        <div ref={setRef(4)} className="opacity-0 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase">
              GUIDING TECHNIQUES
            </p>
          </div>
          <h2
            className="text-[#F1F5F9] text-2xl font-semibold mb-6"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            引导技术
          </h2>

          {/* 倾听技术 */}
          <div className="glass-panel rounded-2xl p-6 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <Ear size={18} className="text-[#D4AF37]" />
              <h3
                className="text-[#F1F5F9] text-base font-semibold"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                倾听技术
              </h3>
            </div>
            <div className="space-y-2">
              {listenSkills.map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-[#94A3B8]">
                  <span className="text-[#D4AF37] mt-1">·</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 提问技术 */}
          <div className="glass-panel rounded-2xl p-6 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <MessageCircle size={18} className="text-[#D4AF37]" />
              <h3
                className="text-[#F1F5F9] text-base font-semibold"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                提问技术
              </h3>
            </div>
            <div className="space-y-2">
              {questionSkills.map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-[#94A3B8]">
                  <span className="text-[#D4AF37] mt-1">·</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 反馈技术 */}
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <RotateCcw size={18} className="text-[#D4AF37]" />
              <h3
                className="text-[#F1F5F9] text-base font-semibold"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                反馈技术
              </h3>
            </div>
            <div className="space-y-2">
              {feedbackSkills.map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-[#94A3B8]">
                  <span className="text-[#D4AF37] mt-1">·</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 教练自我修炼 */}
        <div ref={setRef(5)} className="opacity-0">
          <div className="flex items-center gap-3 mb-6">
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase">
              SELF-CULTIVATION
            </p>
          </div>
          <h2
            className="text-[#F1F5F9] text-2xl font-semibold mb-6"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            教练的自我修炼
          </h2>

          <div className="space-y-4">
            {selfCultivation.map((item, i) => (
              <div
                key={i}
                className="glass-panel rounded-xl p-5 flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                  <Users size={14} className="text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="text-[#F1F5F9] text-sm font-semibold mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[#94A3B8] text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 glass-panel rounded-xl p-5 border-l-2 border-[#D4AF37]/40">
            <p
              className="text-[#F1F5F9]/90 text-sm leading-relaxed"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              「一个优秀的洞见教练的标志不是他「知道」多少，而是他「是」什么。当教练本人处于平静、开放、温暖的状态时，被教练者会自然进入同样的状态。这就是「场的效应」——教练的状态本身就是最强大的干预。」
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
