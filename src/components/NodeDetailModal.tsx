import React from 'react';
import type { CapabilityNode } from '../types/aiops';
import {
  CAPABILITY_CATEGORY_LABELS,
  CAPABILITY_OVERVIEW_CONFIG,
  NODE_DETAIL_LABELS,
  getCapabilityStatusConfig,
} from '../data/capabilityOverview';
import { X, CheckCircle2, Clock, Compass, Layers, User, Cpu } from 'lucide-react';

interface NodeDetailModalProps {
  node: CapabilityNode | null;
  onClose: () => void;
}

/** 状态配置中的图标名到图标组件的映射（与能力图谱共用同一套状态口径） */
const STATUS_ICONS: Record<string, React.ReactNode> = {
  check: <CheckCircle2 className="w-3 h-3" />,
  clock: <Clock className="w-3 h-3 animate-spin" />,
  compass: <Compass className="w-3 h-3" />,
};

export const NodeDetailModal: React.FC<NodeDetailModalProps> = ({ node, onClose }) => {
  if (!node) return null;
  const labels = NODE_DETAIL_LABELS;
  const statusConfig = getCapabilityStatusConfig(node.status);
  // 活跃模型数填 0 时按 0 展示（如规划中的知识图谱），仅未填时才套用缺省值
  const activeModelsCount =
    node.activeModelsCount ?? CAPABILITY_OVERVIEW_CONFIG.modalActiveModelsFallback;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800/80">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                {node.title}
                <span
                  className={`text-[11px] font-medium border px-2 py-0.5 rounded-full flex items-center gap-1 ${statusConfig.badgeClass}`}
                >
                  {STATUS_ICONS[statusConfig.icon]}
                  <span>{statusConfig.label}</span>
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                ID: {node.id}
                <span className="text-slate-600"> · {CAPABILITY_CATEGORY_LABELS[node.category]}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 block mb-1">{labels.description}</span>
            <p className="text-sm text-slate-200 bg-slate-950/60 p-3 rounded-xl border border-slate-800/60 leading-relaxed">
              {node.description}
            </p>
          </div>

          {/* Metrics Grid */}
          <div>
            <span className="text-xs font-semibold text-slate-400 block mb-2">
              {labels.metrics} ({node.metrics.length})
            </span>
            <div className="grid grid-cols-2 gap-2">
              {node.metrics.map((m, idx) => (
                <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 block mb-1">{m.label}</span>
                  <span className="text-lg font-bold text-cyan-300 font-mono tabular-nums">
                    {typeof m.value === 'number' ? m.value.toLocaleString() : m.value} {m.unit || ''}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Sub Modules */}
          {node.subModules && node.subModules.length > 0 && (
            <div>
              <span className="text-xs font-semibold text-slate-400 block mb-2">
                {labels.subModules} ({node.subModules.length})
              </span>
              <div className="flex flex-wrap gap-2">
                {node.subModules.map((sub, idx) => (
                  <span
                    key={idx}
                    className="text-xs text-slate-300 bg-slate-800/80 border border-slate-700/60 px-2.5 py-1 rounded-lg"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Owner & Active Models */}
          <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-3">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-cyan-400" />
              {labels.owner}:{' '}
              <strong className="text-slate-200">
                {node.owner || CAPABILITY_OVERVIEW_CONFIG.modalOwnerFallback}
              </strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-indigo-400" />
              {labels.activeModels}:{' '}
              <strong className="text-cyan-300 font-mono">
                {activeModelsCount.toLocaleString()} 个
              </strong>
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
          >
            {labels.close}
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl transition-colors shadow-lg shadow-cyan-500/20"
          >
            {labels.enterWorkbench}
          </button>
        </div>
      </div>
    </div>
  );
};
