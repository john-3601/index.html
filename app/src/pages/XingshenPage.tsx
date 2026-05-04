import { useEffect, useRef } from "react";
import {
  ArrowLeft, Eye, Anchor, Crosshair, Layers,
  Lightbulb, Scale, Compass as CompassIcon, Sparkles,
  Brain, Dna, GraduationCap
} from "lucide-react";

interface XingshenPageProps {
  onBack: () => void;
}

const steps = [
  {
    letter: "P",
    name: "观察",
    en: "Perceive",
    icon: Eye,
    color: "#D4AF37",
    desc: "如实觉察，不带评判地看见当下的实相。观察者如同一面明镜，只是映照出对象的全貌。",
    levels: [
      "感官观察——看到、听到、触摸到的客观现象",
      "认知观察——对现象进行分类、命名、关联的思维活动",
      "元认知观察——对认知过程本身的觉察，即「我知道我在想什么」"
    ]
  },
  {
    letter: "R",
    name: "临在",
    en: "Reside",
    icon: Anchor,
    color: "#8B9DAF",
    desc: "安住当下，让注意力全然停留于此时此刻。停止对过去的追忆和对未来的担忧。",
    levels: [
      "身体临在——感受到自己身体的位置、姿态和感觉",
      "情绪临在——觉察到当下的情绪状态而不被卷入",
      "意识临在——觉察到觉察本身，即「我知道我知道」"
    ]
  },
  {
    letter: "O",
    name: "调焦",
    en: "Orient",
    icon: Crosshair,
    color: "#C4956A",
    desc: "锁定核心，在众多信息中识别关键要素。将意识的光芒聚焦于最重要的部分。",
    levels: [
      "确定观察对象的核心部分（中心）",
      "分析围绕核心的外围因素（边缘）",
      "判断哪些边缘正在向中心渗透"
    ]
  },
  {
    letter: "F",
    name: "解构",
    en: "Fathom",
    icon: Layers,
    color: "#9B8AA5",
    desc: "穿透表象，层层深入直达事物的本质。对既有认知框架进行拆解。",
    levels: [
      "去除标签和命名——「这不是问题，这只是现象」",
      "去除因果推断——「这不一定是原因，那不一定是结果」",
      "去除价值评判——「这不是好的，也不是坏的，这只是如此」"
    ]
  },
  {
    letter: "O",
    name: "重塑",
    en: "Outline",
    icon: Lightbulb,
    color: "#7BA085",
    desc: "构建新框架，以洞见为基础建立新的认知模型。在解构后的废墟上重建。",
    levels: [
      "简洁性——用最少的概念解释最多的现象",
      "一致性——内部逻辑自洽，不产生矛盾",
      "可验证性——可以通过实践检验其有效性"
    ]
  },
  {
    letter: "U",
    name: "辩证",
    en: "Unify",
    icon: Scale,
    color: "#B87A5C",
    desc: "整合对立，在矛盾中找到统一与超越。找到能够同时包容对立双方的更高维度。",
    levels: [
      "「看到对立」——意识到事物的两面性",
      "「理解互补」——认识到对立双方是相互依存、相互转化的",
      "「超越对立」——在对立之上发现能统一双方的更深层原则"
    ]
  },
  {
    letter: "N",
    name: "行动",
    en: "Navigate",
    icon: CompassIcon,
    color: "#6B8FA3",
    desc: "知行合一，将洞见转化为具体的实践。行动是检验洞见的唯一标准。",
    levels: [
      "基于觉察的行动——行动前先有清晰的觉察",
      "小步快跑——通过一系列小的实验来验证洞见",
      "持续迭代——根据行动的反馈不断调整和优化"
    ]
  },
  {
    letter: "D",
    name: "深化",
    en: "Deepen",
    icon: Sparkles,
    color: "#A6895B",
    desc: "循环上升，在持续实践中不断深化洞见。新一轮八步法的起点。",
    levels: [
      "速度变快——完成一个循环所需的时间越来越短",
      "深度加深——触及的层次越来越深",
      "广度扩展——能够应用于越来越广泛的领域"
    ]
  }
];

export default function XingshenPage({ onBack }: XingshenPageProps) {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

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

  const setRef = (index: number) => (el: HTMLDivElement | null) => {
    sectionRefs.current[index] = el;
  };

  return (
    <div className="min-h-screen pb-32 px-6">
      <div className="max-w-3xl mx-auto pt-8">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-[#94A3B8] hover:text-[#F1F5F9] transition-colors text-sm mb-8"
        >
          <ArrowLeft size={16} /> 返回首页
        </button>

        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-2">
            PROFOUND 8 STEPS
          </p>
          <h1
            className="text-[#F1F5F9] text-3xl font-semibold mb-2"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            八步行深
          </h1>

        </div>

        {/* 八步详解 */}
        <div className="space-y-5 mb-12">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={i}
                ref={setRef(i)}
                className="opacity-0 glass-panel rounded-2xl overflow-hidden"
                style={{ borderLeft: `3px solid ${step.color}40` }}
              >
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${step.color}15` }}
                    >
                      <Icon size={18} style={{ color: step.color }} />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span
                        className="text-[#F1F5F9] text-lg font-semibold"
                        style={{ fontFamily: "'Noto Serif SC', serif" }}
                      >
                        {step.letter}-{step.name}
                      </span>
                      <span className="text-[#94A3B8]/50 text-xs">
                        {step.en}
                      </span>
                    </div>
                  </div>
                  <p className="text-[#94A3B8] text-sm leading-relaxed mb-3">
                    {step.desc}
                  </p>
                  <div className="space-y-1.5">
                    {step.levels.map((lv, li) => (
                      <div
                        key={li}
                        className="flex items-start gap-2 text-xs text-[#94A3B8]/70"
                      >
                        <span style={{ color: step.color }}>·</span>
                        <span>{lv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 循环深化 */}
        <div ref={setRef(8)} className="opacity-0 glass-panel rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Dna size={20} className="text-[#D4AF37]" />
            <h2
              className="text-[#F1F5F9] text-xl font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              循环与深化
            </h2>
          </div>
          <p className="text-[#94A3B8] text-sm leading-relaxed mb-4">
            PROFOUND八步法的精髓在于其循环性。每一次循环不是简单的重复，而是在更高层次上的螺旋上升。这种循环机制类似于DNA的双螺旋结构——两条链相互缠绕、相互支撑，共同构成生命的遗传密码。
          </p>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-[#D4AF37]/5 rounded-xl p-4">
              <p className="text-[#D4AF37] text-xs font-medium mb-1">正向循环</p>
              <p className="text-[#F1F5F9]/80 text-xs">P→R→O→F→O→U→N→D</p>
              <p className="text-[#94A3B8]/50 text-xs mt-1">从觉察到行动的创造</p>
            </div>
            <div className="bg-[#8B9DAF]/5 rounded-xl p-4">
              <p className="text-[#8B9DAF] text-xs font-medium mb-1">反向循环</p>
              <p className="text-[#F1F5F9]/80 text-xs">D→N→U→O→F→O→R→P</p>
              <p className="text-[#94A3B8]/50 text-xs mt-1">从行动回归觉察的反思</p>
            </div>
          </div>
          <p className="text-[#94A3B8]/70 text-xs italic">
            在实际应用中，两种循环交替使用，形成一种「呼吸」式的节奏。
          </p>
        </div>

        {/* 科学基础 */}
        <div ref={setRef(9)} className="opacity-0 glass-panel rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Brain size={20} className="text-[#D4AF37]" />
            <h2
              className="text-[#F1F5F9] text-xl font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              科学基础
            </h2>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-[#F1F5F9] text-sm font-medium mb-1">神经科学</p>
              <p className="text-[#94A3B8] text-xs leading-relaxed">
                正念冥想研究表明，长期觉知训练可改变大脑结构和功能——海马体灰质密度增加（学习与记忆），杏仁核灰质密度减少（压力与恐惧），前额叶皮层活动增强（决策与自控）。
              </p>
            </div>
            <div>
              <p className="text-[#F1F5F9] text-sm font-medium mb-1">心理学</p>
              <p className="text-[#94A3B8] text-xs leading-relaxed">
                接纳与承诺疗法（ACT）研究证明：接纳而非对抗负面情绪是心理健康的关键。「接纳当下、选择价值、承诺行动」与八步法的「临在→辩证→行动」链条高度一致。
              </p>
            </div>
            <div>
              <p className="text-[#F1F5F9] text-sm font-medium mb-1">具身认知</p>
              <p className="text-[#94A3B8] text-xs leading-relaxed">
                认知不是大脑的孤立活动，而是整个身体的参与过程。思维方式受身体姿态、呼吸节奏、肌肉紧张度的深刻影响。
              </p>
            </div>
          </div>
        </div>

        {/* 学习路径 */}
        <div ref={setRef(10)} className="opacity-0 glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap size={20} className="text-[#D4AF37]" />
            <h2
              className="text-[#F1F5F9] text-xl font-semibold"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              学习路径
            </h2>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center shrink-0">
                <span className="text-[#D4AF37] text-xs font-bold">1</span>
              </div>
              <div>
                <p className="text-[#F1F5F9] text-sm font-medium">认知阶段（1-3个月）</p>
                <p className="text-[#94A3B8] text-xs leading-relaxed">
                  通过阅读、听课、讨论等方式，理解八步法的理论框架和基本概念，建立整体认知地图。
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center shrink-0">
                <span className="text-[#D4AF37] text-xs font-bold">2</span>
              </div>
              <div>
                <p className="text-[#F1F5F9] text-sm font-medium">体验阶段（3-12个月）</p>
                <p className="text-[#94A3B8] text-xs leading-relaxed">
                  在日常生活和工作中实践八步法，通过反复练习培养觉知能力。「做中学」——不是理解概念，而是体验状态。
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center shrink-0">
                <span className="text-[#D4AF37] text-xs font-bold">3</span>
              </div>
              <div>
                <p className="text-[#F1F5F9] text-sm font-medium">整合阶段（1-3年）</p>
                <p className="text-[#94A3B8] text-xs leading-relaxed">
                  八步法从「刻意练习」变成「自然习惯」。「无为而无不为」——最高的技巧是看起来没有技巧。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
