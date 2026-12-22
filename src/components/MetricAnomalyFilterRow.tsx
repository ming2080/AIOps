import React from 'react';

interface MetricAnomalyFilterRowProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

/** 指标异常发现：单个筛选维度行（首项固定为「全部」） */
export const MetricAnomalyFilterRow: React.FC<MetricAnomalyFilterRowProps> = ({
  label,
  options,
  value,
  onChange,
}) => (
  <div className="flex items-center gap-4">
    <span className="text-slate-400 shrink-0 w-24 text-right">{label}:</span>
    <div className="flex flex-wrap items-center gap-2">
      {['ALL', ...options].map((item) => (
        <button
          key={item}
          onClick={() => onChange(item)}
          className={`px-3 py-1 rounded-xl transition-all ${
            value === item
              ? 'bg-sky-500 text-white font-bold'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          {item === 'ALL' ? '全部' : item}
        </button>
      ))}
    </div>
  </div>
);
