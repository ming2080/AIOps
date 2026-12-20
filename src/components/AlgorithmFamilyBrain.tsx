import React, { useState } from 'react';
import type { AlgorithmFamily, FamilyIconName } from '../types/aiops';
import {
  ALGORITHM_FAMILY_LABELS,
  FAMILY_ICON_CLASS,
  familyActiveShare,
  summarizeAlgorithmFamilies,
} from '../data/capabilityOverview';
import { Brain, Cpu, Sparkles, Activity, ShieldAlert, Boxes, ChevronRight, Info } from 'lucide-react';

interface AlgorithmFamilyBrainProps {
  families: AlgorithmFamily[];
  onSelectFamily: (family: AlgorithmFamily) => void;
  /** 知识图谱关联规则数，由能力节点数据推导后传入，不再手写 */
  knowledgeRuleCount: number;
}

/** 数据中的图标名到图标组件的映射（配色见 FAMILY_ICON_CLASS） */
const FAMILY_ICONS: Record<FamilyIconName, React.FC<{ className?: string }>> = {
  Brain,
  Sparkles,
  Activity,
  ShieldAlert,
  Boxes,
  Cpu,
};

export const AlgorithmFamilyBrain: React.FC<AlgorithmFamilyBrainProps> = ({
  families,
  onSelectFamily,
  knowledgeRuleCount,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const labels = ALGORITHM_FAMILY_LABELS;

  // 在用模型合计、平均准确率、模型架构数与最高准确率一族全部由算法族数据推导
  const summary = summarizeAlgorithmFamilies(families);

  const getFamilyIcon = (family: AlgorithmFamily) => {
    const Icon = FAMILY_ICONS[family.icon] ?? Cpu;
    return <Icon className={`w-5 h-5 ${FAMILY_ICON_CLASS[family.icon] ?? FAMILY_ICON_CLASS.Cpu}`} />;
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800/90 rounded-2xl p-5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between h-full min-h-[420px]">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-radial from-cyan-950/30 via-slate-950/80 to-slate-950 pointer-events-none" />
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between relative z-10 mb-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Brain className="w-4 h-4 text-cyan-400" />
            {labels.title}
          </h3>
          <p className="text-[11px] text-slate-400">{labels.subtitle}</p>
        </div>
        <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 px-2.5 py-1 rounded-md">
          {families.length} 核心算法族
        </span>
      </div>

      {/* Central Interactive Brain Visual Area */}
      <div className="relative flex-1 flex items-center justify-center my-4 min-h-[260px]">
        {/* Animated Brain Center Globe */}
        <div className="relative w-36 h-36 rounded-full bg-gradient-to-tr from-cyan-600/30 via-indigo-600/20 to-purple-600/30 border border-cyan-500/40 flex items-center justify-center shadow-2xl shadow-cyan-500/20 group">
          <div className="absolute inset-0 rounded-full border border-cyan-400/30 animate-ping opacity-25" />
          <div className="absolute -inset-4 rounded-full border border-dashed border-cyan-500/30 animate-spin opacity-40" />

          <div className="flex flex-col items-center justify-center text-center p-2">
            <Brain className="w-10 h-10 text-cyan-300 animate-pulse mb-1" />
            <span className="text-xs font-bold text-white tracking-wider">{labels.centerName}</span>
            <span className="text-[10px] text-cyan-400 font-mono">{labels.centerSubtitle}</span>
            {summary.topByAccuracy && (
              <span className="text-[10px] text-slate-400 mt-1">
                最高{labels.accuracy} {summary.topByAccuracy.name.replace('算法族', '')}{' '}
                {summary.topByAccuracy.accuracy}
              </span>
            )}
          </div>
        </div>

        {/* Floating Algorithm Family Nodes (Surrounding Orb Layout) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {families.map((family, idx) => {
            // Position around circle
            const total = families.length;
            const angle = (idx * (360 / total) - 90) * (Math.PI / 180);
            const radius = 135; // px distance from center
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            const isHovered = hoveredId === family.id;

            return (
              <div
                key={family.id}
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                }}
                onMouseEnter={() => setHoveredId(family.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectFamily(family)}
                title={`${family.name}：${labels.activeModels} ${family.activeCount} 个（${labels.activeShare} ${familyActiveShare(family, summary.totalActiveModels)}%），${family.modelTypes.length} 种${labels.modelTypes}`}
                className="absolute pointer-events-auto cursor-pointer group"
              >
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border backdrop-blur-md transition-all duration-300 shadow-xl ${
                    isHovered
                      ? 'bg-cyan-950 border-cyan-400 scale-110 z-30 shadow-cyan-500/30'
                      : 'bg-slate-950/90 border-slate-800 hover:border-cyan-500/50'
                  }`}
                >
                  <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800">
                    {getFamilyIcon(family)}
                  </div>
                  <div className="text-left whitespace-nowrap">
                    <span className="text-xs font-bold text-white block group-hover:text-cyan-300 transition-colors">
                      {family.name}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {labels.accuracy} <span className="text-emerald-400 font-bold">{family.accuracy}</span>
                      <span className="text-slate-600"> · {labels.activeShare} {familyActiveShare(family, summary.totalActiveModels)}%</span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Info Banner */}
      <div className="relative z-10 border-t border-slate-800/80 pt-3 flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1.5 flex-wrap">
          <Info className="w-3.5 h-3.5 text-cyan-400" />
          {labels.activeModels}: <span className="font-mono text-white font-bold">{summary.totalActiveModels.toLocaleString()} 个</span>
          <span className="text-slate-600">·</span>
          {labels.knowledgeRules}: <span className="font-mono text-white font-bold">{knowledgeRuleCount.toLocaleString()} 条</span>
          <span className="text-slate-600">·</span>
          {labels.averageAccuracy}: <span className="font-mono text-white font-bold">{summary.averageAccuracy}%</span>
          <span className="text-slate-600">·</span>
          {labels.modelTypes}: <span className="font-mono text-white font-bold">{summary.modelTypeCount} 种</span>
        </span>
        <button
          onClick={() => families[0] && onSelectFamily(families[0])}
          disabled={families.length === 0}
          className="text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1 text-xs transition-colors disabled:opacity-40 shrink-0"
        >
          <span>{labels.mapEntry}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
