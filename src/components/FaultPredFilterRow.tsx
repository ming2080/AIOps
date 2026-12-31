import React from 'react';
import type { FaultPredOption } from '../types/aiops';

export interface FaultPredFilterFieldView {
  label: string;
  value: string;
  options: FaultPredOption[];
  onChange: (value: string) => void;
}

interface FaultPredFilterRowProps {
  fields: FaultPredFilterFieldView[];
}

/** 智能预测-故障预测：八项下拉筛选行，选项带计数 */
export const FaultPredFilterRow: React.FC<FaultPredFilterRowProps> = ({ fields }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-slate-800/80 text-[11px]">
    {fields.map((field) => (
      <div key={field.label}>
        <span className="text-slate-500 block">{field.label}：</span>
        <select
          value={field.value}
          onChange={(e) => field.onChange(e.target.value)}
          className="mt-1 w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-200 focus:outline-none focus:border-sky-500"
        >
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.value}（{option.count}）
            </option>
          ))}
        </select>
      </div>
    ))}
  </div>
);
