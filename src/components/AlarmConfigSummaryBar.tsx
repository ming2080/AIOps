import React from 'react';
import type { AlarmConfigSummaryItem } from '../types/aiops';

interface AlarmConfigSummaryBarProps {
  items: AlarmConfigSummaryItem[];
}

/** 告警配置汇总条：通用与动态告警配置页共用，数值由各页按当前数据推导后传入 */
export const AlarmConfigSummaryBar: React.FC<AlarmConfigSummaryBarProps> = ({ items }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
    {items.map((item) => (
      <div key={item.label} className="bg-slate-950/60 border border-slate-800 rounded-lg px-4 py-3">
        <div className="text-slate-400">{item.label}</div>
        <div className="text-base font-bold text-slate-100 mt-1">{item.value}</div>
        {item.hint && <div className="text-slate-500 mt-0.5">{item.hint}</div>}
      </div>
    ))}
  </div>
);
