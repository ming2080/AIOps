import React from 'react';
import type { CapabilityIconName, CapabilityNode, CapabilityStatus } from '../types/aiops';
import {
  CAPABILITY_FOUNDATION_LAYOUT,
  CAPABILITY_LAYOUT_NODE_IDS,
  CAPABILITY_OVERVIEW_CONFIG,
  CAPABILITY_SCENARIO_ROWS,
  CAPABILITY_STATUS_CONFIGS,
  getCapabilityStatusConfig,
  summarizeCapabilityNodes,
} from '../data/capabilityOverview';
import {
  Layers,
  Cpu,
  AlertTriangle,
  TrendingUp,
  BellRing,
  GitGraph,
  Zap,
  RotateCcw,
  Search,
  CheckCircle2,
  Clock,
  Compass,
  ArrowRight
} from 'lucide-react';

interface CapabilityFlowMapProps {
  nodes: CapabilityNode[];
  onSelectNode: (node: CapabilityNode) => void;
}

/** 布局配置中的图标名到图标组件的映射 */
const NODE_ICONS: Record<CapabilityIconName, React.ReactNode> = {
  layers: <Layers className="w-4 h-4" />,
  cpu: <Cpu className="w-4 h-4" />,
  alertTriangle: <AlertTriangle className="w-4 h-4" />,
  trendingUp: <TrendingUp className="w-4 h-4" />,
  bellRing: <BellRing className="w-4 h-4" />,
  gitGraph: <GitGraph className="w-4 h-4" />,
  zap: <Zap className="w-4 h-4" />,
  rotateCcw: <RotateCcw className="w-4 h-4" />,
  search: <Search className="w-4 h-4" />,
  checkCircle: <CheckCircle2 className="w-4 h-4" />,
  compass: <Compass className="w-4 h-4" />,
};

const STATUS_ICONS: Record<string, React.ReactNode> = {
  check: <CheckCircle2 className="w-3 h-3" />,
  clock: <Clock className="w-3 h-3 animate-spin" />,
  compass: <Compass className="w-3 h-3" />,
};

export const CapabilityFlowMap: React.FC<CapabilityFlowMapProps> = ({
  nodes,
  onSelectNode,
}) => {
  // 状态图例、已建占比与活跃模型合计全部由能力节点数据推导
  const summary = summarizeCapabilityNodes(nodes);
  const config = CAPABILITY_OVERVIEW_CONFIG;

  const getNode = (id: string) => nodes.find((n) => n.id === id);
  // 未排入布局配置的节点追加展示，避免新增节点漏显
  const unplacedNodes = nodes.filter((node) => !CAPABILITY_LAYOUT_NODE_IDS.has(node.id));

  const getStatusBadge = (status: CapabilityStatus) => {
    const statusConfig = getCapabilityStatusConfig(status);
    return (
      <span
        className={`text-[11px] font-medium border px-2 py-0.5 rounded-full flex items-center gap-1 ${statusConfig.badgeClass}`}
      >
        {STATUS_ICONS[statusConfig.icon]}
        <span>{statusConfig.label}</span>
      </span>
    );
  };

  const renderCardNode = (node: CapabilityNode, icon: React.ReactNode) => (
    <div
      key={node.id}
      onClick={() => onSelectNode(node)}
      className="group relative bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-xl p-3.5 transition-all duration-200 shadow-md hover:shadow-cyan-500/10 cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-slate-800/80 group-hover:bg-cyan-950 text-cyan-400 transition-colors">
              {icon}
            </div>
            <h4 className="text-sm font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
              {node.title}
            </h4>
          </div>
          {getStatusBadge(node.status)}
        </div>

        {/* Metric Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2 pt-2 border-t border-slate-800/60">
          {node.metrics.map((m, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-[10px] text-slate-400">{m.label}</span>
              <span className="text-xs font-bold text-white font-mono tabular-nums">
                {typeof m.value === 'number' ? m.value.toLocaleString() : m.value}
                {m.unit && <span className="text-[10px] ml-0.5 font-normal text-slate-400">{m.unit}</span>}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2.5 pt-2 border-t border-slate-800/40">
        <span className="text-slate-400 truncate group-hover:text-cyan-400/80 transition-colors">
          {node.owner || config.cardOwnerFallback}
          {node.subModules && node.subModules.length > 0 && (
            <span className="text-slate-600"> · {node.subModules.length} 个子模块</span>
          )}
        </span>
        <span className="flex items-center gap-0.5 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
          <span>{config.detailLabel}</span>
          <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );

  const renderLayoutNode = (nodeId: string, iconName: CapabilityIconName) => {
    const node = getNode(nodeId);
    if (!node) return null;
    return renderCardNode(node, NODE_ICONS[iconName]);
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800/90 rounded-2xl p-4 lg:p-6 backdrop-blur-md relative overflow-hidden">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />

      {/* Header Label */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 relative z-10">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400" />
            {config.title}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {config.subtitle}
            <span className="text-slate-600">
              {' '}· 共 {summary.total} 个节点，已建占比 {summary.builtRatio}%，活跃模型{' '}
              {summary.totalActiveModels.toLocaleString()} 个，子模块 {summary.totalSubModules} 个，
              负责团队 {summary.ownerCount} 个
            </span>
          </p>
        </div>

        {/* Status Legend */}
        <div className="flex items-center gap-3 text-xs text-slate-400 bg-slate-950/60 border border-slate-800/80 px-3 py-1.5 rounded-lg">
          {CAPABILITY_STATUS_CONFIGS.map((statusConfig) => (
            <span key={statusConfig.status} className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${statusConfig.dotClass}`} />{' '}
              {statusConfig.label} ({summary.byStatus[statusConfig.status]})
            </span>
          ))}
        </div>
      </div>

      {nodes.length === 0 ? (
        <div className="relative z-10 text-center text-xs text-slate-500 py-10">
          {config.emptyLabel}
        </div>
      ) : (
        <>
          {/* Grid Layout: Left Column (Modeling Core) vs Right Column (AIOps Scenario) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
            {/* Left Section: 建模基础能力 (4 columns on desktop) */}
            <div className="lg:col-span-4 bg-slate-950/60 border border-cyan-900/30 rounded-xl p-4 relative">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-cyan-900/40">
                <span className="text-xs font-bold text-cyan-400 tracking-wider uppercase flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  {config.foundationTitle}
                  <span className="text-slate-500 normal-case tracking-normal">
                    ({summary.foundationCount})
                  </span>
                </span>
                <span className="text-[11px] text-cyan-400/80 font-mono">{config.foundationBadge}</span>
              </div>

              <div className="space-y-4">
                {CAPABILITY_FOUNDATION_LAYOUT.map((item, idx) => (
                  <React.Fragment key={item.nodeId}>
                    {idx > 0 && (
                      <div className="flex justify-center my-1">
                        <div className="w-0.5 h-4 bg-gradient-to-b from-cyan-500 to-indigo-500" />
                      </div>
                    )}
                    {renderLayoutNode(item.nodeId, item.icon)}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Right Section: AIOps场景能力 (8 columns on desktop) */}
            <div className="lg:col-span-8 bg-slate-950/60 border border-indigo-900/30 rounded-xl p-4">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-indigo-900/40">
                <span className="text-xs font-bold text-indigo-300 tracking-wider uppercase flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-indigo-400" />
                  {config.scenarioTitle}
                  <span className="text-slate-500 normal-case tracking-normal">
                    ({summary.scenarioCount})
                  </span>
                </span>
                <span className="text-[11px] text-indigo-400/80 font-mono">{config.scenarioBadge}</span>
              </div>

              {CAPABILITY_SCENARIO_ROWS.map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  className={`grid grid-cols-1 sm:grid-cols-3 gap-3 ${
                    rowIdx < CAPABILITY_SCENARIO_ROWS.length - 1 ? 'mb-4' : ''
                  }`}
                >
                  {row.map((item) => renderLayoutNode(item.nodeId, item.icon))}
                </div>
              ))}
            </div>
          </div>

          {/* 未排入布局配置的节点 */}
          {unplacedNodes.length > 0 && (
            <div className="relative z-10 mt-6">
              <div className="text-xs font-bold text-slate-400 mb-3">
                {config.unplacedTitle} ({unplacedNodes.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {unplacedNodes.map((node) => renderCardNode(node, NODE_ICONS.layers))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
