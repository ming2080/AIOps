import React from 'react';
import type { PerfFilterOption } from '../types/aiops';

interface Props {
  label: string;
  options: PerfFilterOption[];
  value: string;
  onChange: (value: string) => void;
}

/** 性能指标预测五维筛选行：选项带当前分类内计数，选中态与原按钮组一致 */
export const PerfFilterOptionRow: React.FC<Props> = ({ label, options, value, onChange }) => (
  <div className="flex flex-wrap items-center gap-3">
    <span className="w-24 text-slate-400 font-medium text-right shrink-0">{label}：</span>
    <div className="flex flex-wrap items-center gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`px-3 py-1 rounded-lg transition-colors ${
            value === option.value
              ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/50'
              : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          {option.value}
          <span className="ml-1 font-mono text-[11px] opacity-70">({option.count})</span>
        </button>
      ))}
    </div>
  </div>
);
