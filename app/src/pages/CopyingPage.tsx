import { useState } from "react";
import { classicsMatrix } from "../data/classicsData";
import { ArrowLeft, BookOpen, Sparkles, FileText, Lightbulb } from "lucide-react";

interface CopyingPageProps {
  onBack: () => void;
}

type TabType = "core" | "wisdom" | "original";

export default function CopyingPage({ onBack }: CopyingPageProps) {
  const [activeClassic, setActiveClassic] = useState(0);
  const [activeSub, setActiveSub] = useState(0);
  const [activeTab, setActiveTab] = useState<TabType>("core");

  const current = classicsMatrix[activeClassic];
  const hasSubs = current.subClassics && current.subClassics.length > 0;
  const insights = hasSubs ? current.subClassics![activeSub].insights : current.insights;
  const subName = hasSubs ? current.subClassics![activeSub].name : null;

  const handleSwitchClassic = (i: number) => {
    setActiveClassic(i);
    setActiveSub(0);
    setActiveTab("core");
  };

  const tabList: { id: TabType; label: string; icon: typeof Lightbulb }[] = [
    { id: "core", label: "八步行深", icon: Lightbulb },
    { id: "wisdom", label: "要义通解", icon: Sparkles },
    { id: "original", label: "原著选读", icon: FileText },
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

        {/* Header */}
        <div className="mb-8">
          <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-2">
            CLASSICS & INSIGHT
          </p>
          <h1
            className="text-[#F1F5F9] text-3xl font-semibold mb-3"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            解读与洞见
          </h1>
          <p className="text-[#94A3B8] text-sm leading-relaxed">
            以八步法为纵轴，八大维度为横轴，提炼核心要义，深入洞见。
          </p>
        </div>

        {/* 大类横向导航 */}
        <div className="mb-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {classicsMatrix.map((c, i) => (
              <button
                key={i}
                onClick={() => handleSwitchClassic(i)}
                className={`shrink-0 px-4 py-2.5 rounded-xl text-sm transition-all duration-300 ${
                  activeClassic === i
                    ? "text-[#F1F5F9] font-medium"
                    : "text-[#94A3B8] hover:text-[#F1F5F9]"
                }`}
                style={
                  activeClassic === i
                    ? {
                        backgroundColor: `${c.color}15`,
                        border: `1px solid ${c.color}40`,
                      }
                    : {
                        backgroundColor: "rgba(30,41,59,0.4)",
                        border: "1px solid transparent",
                      }
                }
              >
                {c.classic}
              </button>
            ))}
          </div>
        </div>

        {/* 子目录导航（仅儒家思想） */}
        {hasSubs && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] text-[#94A3B8] uppercase tracking-wider">
                子经典
              </span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {current.subClassics!.map((sub, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveSub(i);
                    setActiveTab("core");
                  }}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs transition-all duration-300 ${
                    activeSub === i
                      ? "bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30"
                      : "bg-[#1E293B]/40 text-[#94A3B8] border border-transparent hover:border-[#94A3B8]/20"
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 当前经典信息 */}
        <div className="mb-4">
          <div
            className="glass-panel rounded-2xl p-5"
            style={{ borderColor: `${current.color}20` }}
          >
            <div className="flex items-center gap-3 mb-1">
              <BookOpen size={16} style={{ color: current.color }} />
              <h2
                className="text-[#F1F5F9] text-lg font-semibold"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                {current.classic}
                {subName && (
                  <span className="text-[#94A3B8] text-sm ml-2">
                    · {subName}
                  </span>
                )}
              </h2>
            </div>
            <p className="text-[#94A3B8] text-sm">
              行深核心：
              <span style={{ color: current.color }}>{current.keyConcept}</span>
            </p>
          </div>
        </div>

        {/* 三栏目导航 */}
        <div className="flex gap-2 mb-6">
          {tabList.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-medium transition-all duration-300 flex items-center justify-center gap-1.5 ${
                  isActive
                    ? "text-[#F1F5F9]"
                    : "text-[#94A3B8] hover:text-[#F1F5F9]"
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: `${current.color}12`,
                        border: `1px solid ${current.color}40`,
                      }
                    : {
                        backgroundColor: "rgba(30,41,59,0.4)",
                        border: "1px solid transparent",
                      }
                }
              >
                <Icon size={13} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ===== 核心要义：八步矩阵 ===== */}
        {activeTab === "core" && (
          <div className="space-y-4">
            {insights.map((insight, i) => (
              <div
                key={i}
                className="glass-panel rounded-xl p-5"
                style={{ borderLeft: `3px solid ${current.color}40` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${current.color}12` }}
                  >
                    <span
                      className="text-base font-bold"
                      style={{
                        color: current.color,
                        fontFamily: "'Bodoni Moda', serif",
                      }}
                    >
                      {insight.letter}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#F1F5F9] text-sm font-medium">
                      {insight.step}
                    </span>
                    <span className="text-[#94A3B8]/40 text-xs ml-2">
                      {current.classic}{subName ? ` · ${subName}` : ""} · {insight.step}
                    </span>
                  </div>
                </div>

                <p
                  className="text-[#F1F5F9] text-sm leading-relaxed mb-3 pl-12"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  {insight.insight}
                </p>

                <div className="pl-12 space-y-2">
                  {insight.quotes.map((q, qi) => (
                    <p
                      key={qi}
                      className="text-[#94A3B8]/70 text-xs italic border-l border-[#94A3B8]/10 pl-3 py-1"
                    >
                      「{q}」
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== 要义通解 ===== */}
        {activeTab === "wisdom" && (
          <div className="space-y-3">
            {hasSubs && (
              <p className="text-[#94A3B8]/50 text-xs text-center mb-2">
                「{current.classic}」与其他经典之间相通相融的要义
              </p>
            )}
            {current.connectedInsights.map((q, qi) => (
              <div
                key={qi}
                className="glass-panel rounded-xl p-5"
                style={{ borderLeft: `3px solid #D4AF3740` }}
              >
                <p
                  className="text-[#F1F5F9]/90 text-sm leading-relaxed mb-2"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  「{q.text}」
                </p>
                <p className="text-[#94A3B8]/50 text-xs">
                  —— {q.source}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* ===== 原著选读 ===== */}
        {activeTab === "original" && (
          <div className="space-y-3">
            {hasSubs && (
              <p className="text-[#94A3B8]/50 text-xs text-center mb-2">
                以下原文选自「{subName}」
              </p>
            )}
            {(hasSubs
              ? current.subClassics![activeSub].originalQuotes
              : current.originalQuotes
            ).map((q, qi) => (
              <div
                key={qi}
                className="glass-panel rounded-xl p-5"
                style={{ borderLeft: `3px solid ${current.color}40` }}
              >
                <p
                  className="text-[#F1F5F9]/90 text-sm leading-relaxed mb-2"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  「{q.text}」
                </p>
                <p className="text-[#94A3B8]/50 text-xs">
                  —— {q.source}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* 指示器 */}
        <div className="glass-panel rounded-xl p-4 mt-8 mb-10">
          <p className="text-[#94A3B8] text-xs text-center mb-3">
            点击上方标签切换不同维度的八步解读
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {classicsMatrix.map((c, i) => (
              <button
                key={i}
                onClick={() => handleSwitchClassic(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeClassic === i ? "w-6" : ""
                }`}
                style={{
                  backgroundColor:
                    activeClassic === i ? c.color : `${c.color}30`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
