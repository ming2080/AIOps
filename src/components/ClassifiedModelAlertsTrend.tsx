import React from 'react';
import { ClassifiedTrendPoint } from '../types/aiops';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import { Activity } from 'lucide-react';
import {
  OVERVIEW_TREND_SERIES,
  summarizeClassifiedTrend,
} from '../data/overviewDashboard';

interface ClassifiedModelAlertsTrendProps {
  data: ClassifiedTrendPoint[];
}

export const ClassifiedModelAlertsTrend: React.FC<ClassifiedModelAlertsTrendProps> = ({
  data,
}) => {
  // 原始数据为日期倒序，先按日期升序排好再绘图；天数/峰值/合计全部由数据推导
  const { sorted, days, peak, totalAlerts, seriesTotals } = summarizeClassifiedTrend(data);

  return (
    <div className="bg-slate-900/60 border border-slate-800/90 rounded-2xl p-4 lg:p-5 backdrop-blur-md flex flex-col justify-between h-full min-h-[340px]">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            近{days}日分类模型告警数 (趋势演变)
          </h3>
          <div className="flex items-center gap-3 text-[11px]">
            {OVERVIEW_TREND_SERIES.map((series) => (
              <span key={series.key} className={`flex items-center gap-1 ${series.textClass}`}>
                <span className={`w-2.5 h-2.5 rounded-full ${series.dotClass}`} />
                {series.label}
              </span>
            ))}
          </div>
        </div>

        {/* Recharts Area Chart */}
        <div className="h-56 w-full my-1">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sorted} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                {OVERVIEW_TREND_SERIES.map((series) => (
                  <linearGradient key={series.key} id={series.gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={series.color} stopOpacity={0.5} />
                    <stop offset="95%" stopColor={series.color} stopOpacity={0.0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-lg shadow-xl text-xs">
                        <div className="font-bold text-white mb-1">日期: {label}</div>
                        {OVERVIEW_TREND_SERIES.map((series, idx) => (
                          <div key={series.key} className={`${series.textClass} font-mono`}>
                            {series.label}:{' '}
                            <span className="font-bold">{payload[idx]?.value ?? '—'}</span>
                          </div>
                        ))}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              {OVERVIEW_TREND_SERIES.map((series) => (
                <Area
                  key={series.key}
                  type="monotone"
                  dataKey={series.key}
                  name={series.label}
                  stroke={series.color}
                  strokeWidth={2}
                  fillOpacity={1}
                  fill={`url(#${series.gradientId})`}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="border-t border-slate-800/80 pt-2 flex items-center justify-between text-[11px] text-slate-400">
        <span>峰值告警日: {peak.date} ({peak.total}次)</span>
        <span className="font-mono text-slate-400">
          {seriesTotals.map((series) => `${series.label} ${series.total} 次`).join(' · ')}
        </span>
        <span className="font-mono text-emerald-400">{days} 日告警总数: {totalAlerts} 次</span>
      </div>
    </div>
  );
};
