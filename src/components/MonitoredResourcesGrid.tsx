import React from 'react';
import { ResourceMonitorCard } from '../types/aiops';
import { Server, Network, Layers, Cpu, Radio } from 'lucide-react';
import {
  OVERVIEW_RESOURCE_COLUMNS,
  OVERVIEW_RESOURCE_STATUS,
  summarizeMonitoredResources,
} from '../data/overviewDashboard';

interface MonitoredResourcesGridProps {
  resources: ResourceMonitorCard[];
}

export const MonitoredResourcesGrid: React.FC<MonitoredResourcesGridProps> = ({ resources }) => {
  const summary = summarizeMonitoredResources(resources);
  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'host':
        return <Server className="w-5 h-5 text-cyan-400" />;
      case 'network':
        return <Network className="w-5 h-5 text-indigo-400" />;
      case 'pool':
        return <Layers className="w-5 h-5 text-emerald-400" />;
      case 'cluster':
        return <Cpu className="w-5 h-5 text-amber-400" />;
      default:
        return <Radio className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800/90 rounded-2xl p-4 lg:p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Server className="w-4 h-4 text-cyan-400" />
          模型监控资源
        </h3>
        <span className="text-[11px] text-slate-400 font-mono">{resources.length} 核心分类</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {resources.map((res) => (
          <div
            key={res.id}
            className="bg-slate-950/70 hover:bg-slate-950 border border-slate-800/80 hover:border-cyan-500/40 rounded-xl p-3 transition-all duration-200"
          >
            <div className="flex items-center gap-2 mb-2.5">
              <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800">
                {getResourceIcon(res.type)}
              </div>
              <span className="text-xs font-bold text-slate-100">{res.title}</span>
              <span
                className={`ml-auto px-1.5 py-0.5 rounded border text-[10px] font-medium ${OVERVIEW_RESOURCE_STATUS[res.status].badgeClass}`}
              >
                {OVERVIEW_RESOURCE_STATUS[res.status].label}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] border-t border-slate-800/60 pt-2">
              {OVERVIEW_RESOURCE_COLUMNS.map((column) => (
                <div key={column.key}>
                  <span className="text-slate-400 block mb-0.5">{column.label}</span>
                  <span
                    className={`text-xs font-bold font-mono tabular-nums ${column.valueClass}`}
                  >
                    {res[column.key].toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-800/80 pt-2.5 mt-4 flex items-center justify-between text-[11px] text-slate-400">
        <span>模型总数 <strong className="text-indigo-400 font-mono">{summary.totalModels.toLocaleString()}</strong></span>
        <span>单一指标 <strong className="text-cyan-400 font-mono">{summary.totalSingleMetrics.toLocaleString()}</strong></span>
        <span>纳管设备总数 <strong className="text-emerald-400 font-mono">{summary.totalDevices.toLocaleString()}</strong></span>
        <span className={summary.abnormalCount > 0 ? 'text-amber-300' : undefined}>
          异常分类 {summary.abnormalCount} 个
        </span>
      </div>
    </div>
  );
};
