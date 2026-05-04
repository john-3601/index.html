import { useState, useEffect, useRef } from "react";
import { stepContents } from "../data/sharingContent";
import {
  ArrowLeft, Flame, Briefcase, Home as HomeIcon, User,
  ChevronRight
} from "lucide-react";

interface PracticeProps {
  onBack: () => void;
}

type TabType = "steps" | "enterprise" | "family" | "personal";

const enterpriseCases = [
  {
    title: "企业战略转型",
    summary: "某中型制造企业CEO运用八步法完成从传统制造向智能制造的转型。",
    detail: "观察阶段放下战略书籍，裸眼观察企业现状；临在阶段每次决策前做深呼吸练习；调焦阶段识别出核心瓶颈是组织文化而非技术；解构阶段拆除「智能制造就是买设备」的迷思；重塑阶段从数据意识入手；行动阶段设计小步快跑实验。一年后建立了以数据说话的新型决策文化。"
  },
  {
    title: "团队情绪管理",
    summary: "某互联网公司技术团队冲突频发，离职率高达30%。",
    detail: "教练通过实地观察发现冲突根源是「不被看见」。临在阶段带领正念练习；调焦识别出缺乏安全的情绪表达空间；解构拆除「情绪是弱点」的信念；重塑建立每周「情绪check-in」仪式。六个月后离职率降至8%，交付效率提升20%。"
  },
  {
    title: "领导力提升",
    summary: "某大型企业中层管理者控制欲过强，团队管理受挫。",
    detail: "观察阶段记录一天的「控制行为」，发现已成无意识习惯。临在阶段在控制冲动升起时停下来觉察感受。解构阶段看清焦虑底层逻辑——把下属表现与自我价值等同。重塑阶段建立「领导的责任是提供资源而非替做事」。行动阶段做「放权实验」。三个月后项目成果超预期。"
  },
  {
    title: "觉知型OKR",
    summary: "将八步法与现代企业目标管理工具OKR结合。",
    detail: "传统OKR忽略目标设定背后的认知过程。「觉知型OKR」要求设定目标前先完成八步法前五步：观察现状→临在感受→调焦核心→解构假设→重塑目标。执行阶段后三步提供持续优化。某科技公司引入后迭代效率提升35%，客户满意度提升28%。"
  }
];

const familyCases = [
  {
    title: "亲子关系修复",
    summary: "事业成功的企业家与青少年儿子关系紧张，儿子沉迷游戏。",
    detail: "观察阶段放下「母亲」身份，发现儿子放学回家先发呆半小时——表情疲惫空洞。临在阶段感受到儿子内心的孤独而非叛逆。调焦锁定核心：儿子需要的是真正陪伴而非教育方法。解构「成功就是好成绩」的信念。行动阶段每天饭后散步15分钟聊感兴趣的话题。三个月后儿子主动减少游戏时间。"
  },
  {
    title: "夫妻沟通改善",
    summary: "结婚十年感情冷淡，经常为琐事争吵。",
    detail: "观察阶段记录争吵的触发点和升级模式，发现80%遵循同一模式。临在阶段学会争吵升级前暂停深呼吸。解构阶段各自解构防御机制——丈夫的防御来自童年父亲严厉批评，妻子的攻击性来自长期感到不被重视。重塑阶段建立「非暴力沟通」方式。行动阶段每周一次「约会夜」。六个月后关系发生质的改变。"
  },
  {
    title: "代际沟通桥梁",
    summary: "与七旬老父在教育孙子问题上冲突不断。",
    detail: "观察阶段观察父亲整个人生——经历战争、饥荒、文革，严格来自对「不安全」的深层恐惧。临在阶段第一次真正「听到」父亲话语背后的担忧。辩证阶段找到整合视角：父亲的严格中有爱，自己的宽松中也有责任，共同点是「希望孩子好」。三个月后达成「育儿公约」。"
  }
];

const personalCases = [
  {
    title: "职业转型",
    summary: "工作十五年感到内心空虚，不知道真正想做什么。",
    detail: "观察阶段记录每天情绪曲线，发现最兴奋时刻是帮助下属解决困惑。临在阶段觉察到做事出于「应该」的义务感而非内心渴望。解构「稳定就是安全」的信念，意识到留在原地是因为恐惧。行动阶段周末做职业教练公益咨询验证方向。半年后成为全职职业发展教练。"
  },
  {
    title: "情绪释放",
    summary: "长期焦虑症困扰，药物和心理咨询效果有限。",
    detail: "观察阶段如实观察焦虑在身体的感受——在哪里、什么感觉、多大。临在阶段学会「与焦虑同在」，不试图消除而是允许存在。解构穿透焦虑表象发现底层恐惧——对「失控」的恐惧。重塑建立新认知：「失控」不是灾难，而是生活的一部分。深化阶段将释放法变成日常练习，微笑着对自己说「老朋友，你又来了」。一年后完全停止药物。"
  },
  {
    title: "中年危机突破",
    summary: "四十五岁事业有成却感到强烈空虚和迷茫。",
    detail: "观察阶段三周情绪日记发现最开心时刻是周末独自画画——已放弃二十年的爱好。临在阶段画画时所有焦虑迷茫消失，体验到「心流」。解构「成功就是有钱有地位」的社会信念。重塑重新定义成功：「按照自己的方式度过一生」。行动阶段辞去高管职务开艺术工作室。一年后成为朋友圈中的「生活艺术家」。"
  }
];

export default function PracticePage({ onBack }: PracticeProps) {
  const [activeTab, setActiveTab] = useState<TabType>("steps");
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
  }, [activeTab]);

  const tabs = [
    { id: "steps" as TabType, label: "八步践行", icon: Flame },
    { id: "enterprise" as TabType, label: "企业案例", icon: Briefcase },
    { id: "family" as TabType, label: "家庭案例", icon: HomeIcon },
    { id: "personal" as TabType, label: "个人成长", icon: User },
  ];

  return (
    <div className="min-h-screen pb-32 px-6">
      <div className="max-w-3xl mx-auto pt-8">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-[#94A3B8] hover:text-[#F1F5F9] transition-colors text-sm mb-8"
        >
          <ArrowLeft size={16} /> 返回首页
        </button>

        <div className="mb-8">
          <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-2">
            PRACTICE & CASES
          </p>
          <h1
            className="text-[#F1F5F9] text-3xl font-semibold mb-2"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            践行与案例
          </h1>
          <p className="text-[#94A3B8] text-sm">
            知行合一，在行动中深化洞见
          </p>
        </div>

        {/* Tab切换 */}
        <div className="grid grid-cols-4 gap-2 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2.5 px-2 rounded-xl text-xs font-medium transition-all flex flex-col items-center gap-1 ${
                  isActive
                    ? "text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/30"
                    : "text-[#94A3B8] bg-[#1E293B]/40 border border-transparent"
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 八步践行 */}
        {activeTab === "steps" && (
          <div className="space-y-4">
            {stepContents.map((step, i) => (
              <div
                key={i}
                ref={setRef(i)}
                className="opacity-0 glass-panel rounded-xl p-5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                    <span
                      className="text-sm font-bold text-[#D4AF37]"
                      style={{ fontFamily: "'Bodoni Moda', serif" }}
                    >
                      {step.letter}
                    </span>
                  </div>
                  <h3 className="text-[#F1F5F9] font-semibold">
                    {step.letter}-{step.step}
                  </h3>
                </div>
                <p className="text-[#94A3B8] text-sm leading-relaxed mb-2">
                  {step.sharingLogic}
                </p>
                {step.copyTexts.length > 0 && (
                  <p
                    className="text-[#D4AF37]/80 text-xs"
                    style={{ fontFamily: "'Noto Serif SC', serif" }}
                  >
                    {step.copyTexts[0].title}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 企业案例 */}
        {activeTab === "enterprise" && (
          <div className="space-y-4">
            {enterpriseCases.map((c, i) => (
              <CaseCard key={i} index={i} title={c.title} summary={c.summary} detail={c.detail} setRef={setRef} />
            ))}
          </div>
        )}

        {/* 家庭案例 */}
        {activeTab === "family" && (
          <div className="space-y-4">
            {familyCases.map((c, i) => (
              <CaseCard key={i} index={i} title={c.title} summary={c.summary} detail={c.detail} setRef={setRef} />
            ))}
          </div>
        )}

        {/* 个人成长 */}
        {activeTab === "personal" && (
          <div className="space-y-4">
            {personalCases.map((c, i) => (
              <CaseCard key={i} index={i} title={c.title} summary={c.summary} detail={c.detail} setRef={setRef} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CaseCard({
  index,
  title,
  summary,
  detail,
  setRef,
}: {
  index: number;
  title: string;
  summary: string;
  detail: string;
  setRef: (i: number) => (el: HTMLDivElement | null) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      ref={setRef(index)}
      className="opacity-0 glass-panel rounded-xl p-5"
    >
      <h3
        className="text-[#F1F5F9] text-base font-semibold mb-2"
        style={{ fontFamily: "'Noto Serif SC', serif" }}
      >
        {title}
      </h3>
      <p className="text-[#94A3B8] text-sm leading-relaxed mb-3">{summary}</p>
      {expanded && (
        <p className="text-[#94A3B8]/80 text-xs leading-relaxed mb-3 border-l border-[#D4AF37]/20 pl-3">
          {detail}
        </p>
      )}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1 text-[#D4AF37] text-xs hover:text-[#F1F5F9] transition-colors"
      >
        <ChevronRight
          size={12}
          className={`transition-transform ${expanded ? "rotate-90" : ""}`}
        />
        {expanded ? "收起" : "查看详情"}
      </button>
    </div>
  );
}
