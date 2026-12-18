import React, { useState } from 'react';
import { Top5AlertItem } from '../types/aiops';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import {
  OVERVIEW_TOP5_BAR_COLORS,
  OVERVIEW_TOP5_BAR_FALLBACK_COLOR,
  OVERVIEW_TOP5_METRICS,
  getTop5Categories,
  getTopModelAlerts,
} from '../data/overviewDashboard';

interface Top5ModelAlertsChartProps {
  alerts: Top5AlertItem[];
}

export const Top5ModelAlertsChart: React.FC<Top5ModelAlertsChartProps> = ({ alerts }) => {
  // 分类页签由数据实际出现的分类推导，指标选项与折算系数见看板配置
  const categories = getTop5Categories(alerts);
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0] ?? '');
  const [selectedMetric, setSelectedMetric] = useState<string>(
    OVERVIEW_TOP5_METRICS[0]?.label ?? ''
  );

  const { items: filtered, total: filteredTotal, topShare } = getTopModelAlerts(
    alerts,
    selectedCategory,
    selectedMetric
  );

  return (
    <div className="bg-slate-900/60 border border-slate-800/90 rounded-2xl p-4 lg:p-5 backdrop-blur-md flex flex-col justify-between h-full min-h-[340px]">
      <div>
        {/* Header and Sub-Tabs */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            近7日模型总告警数 Top5
          </h3>

          <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  selectedCategory === category
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Metric Selector Pills */}
        <div className="flex items-center gap-2 mb-3">
          {OVERVIEW_TOP5_METRICS.map((option) => option.label).map((m) => (
            <button
              key={m}
              onClick={() => setSelectedMetric(m)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                selectedMetric === m
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-700/60'
                  : 'bg-slate-950/60 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Recharts Bar Chart */}
        <div className="h-52 w-full my-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={filtered} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="id" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload as Top5AlertItem;
                    return (
                      <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-lg shadow-xl text-xs">
                        <div className="font-bold text-white mb-1">{data.name} ({data.id})</div>
                        <div className="text-slate-300">
                          指标: <span className="text-cyan-400">{selectedMetric}</span>
                        </div>
                        <div className="text-slate-300 font-mono">
                          告警总数: <span className="font-bold text-amber-400">{payload[0].value}</span>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="alertCount" radius={[6, 6, 0, 0]}>
                {filtered.map((entry, index) => (
                  <Cell
                    key={`bar-${index}`}
                    fill={OVERVIEW_TOP5_BAR_COLORS[index] ?? OVERVIEW_TOP5_BAR_FALLBACK_COLOR}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="border-t border-slate-800/80 pt-2 flex items-center justify-between text-[11px] text-slate-400">
        <span>
          {selectedCategory} · 前 {filtered.length} 名合计 {filteredTotal.toLocaleString()} 次
        </span>
        <span className="font-mono text-cyan-400">
          Top1 告警量: {filtered[0] ? `${filtered[0].alertCount} 次（占 ${topShare.toFixed(1)}%）` : '—'}
        </span>
      </div>
    </div>
  );
};
