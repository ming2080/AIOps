import React from 'react';
import { Search } from 'lucide-react';
import type { OverallPredAlert } from '../types/aiops';
import {
  OVERALL_PRED_LEVEL_OPTIONS,
  countOverallPredAlertsByLevel,
  type OverallPredLevelFilter,
} from '../data/overallMetricPredReport';

interface Props {
  alerts: OverallPredAlert[];
  level: OverallPredLevelFilter;
  keyword: string;
  onLevelChange: (level: OverallPredLevelFilter) => void;
  onKeywordChange: (keyword: string) => void;
}

/** 指标整体预测报告预警筛选行：级别下拉带计数，关键字匹配标题与正文 */
export const OverallPredAlertFilterRow: React.FC<Props> = ({
  alerts,
  level,
  keyword,
  onLevelChange,
  onKeywordChange,
}) => (
  <div className="flex flex-wrap items-center gap-3 text-xs font-sans">
    <div className="flex items-center gap-2">
      <span className="text-slate-300 font-medium">预警级别:</span>
      <select
        value={level}
        onChange={(e) => onLevelChange(e.target.value as OverallPredLevelFilter)}
        className="bg-slate-900 border border-slate-800 text-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500"
      >
        <option value="ALL">全部级别（{alerts.length}）</option>
        {OVERALL_PRED_LEVEL_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}（{countOverallPredAlertsByLevel(option, alerts)}）
          </option>
        ))}
      </select>
    </div>
    <div className="flex items-center gap-2">
      <span className="text-slate-300 font-medium">关键字:</span>
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
        <input
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          placeholder="搜索预警标题或正文"
          className="bg-slate-900 border border-slate-800 text-slate-200 rounded-xl pl-8 pr-3 py-1.5 focus:outline-none focus:border-cyan-500 w-56"
        />
      </div>
    </div>
    {(level !== 'ALL' || keyword.trim()) && (
      <button
        onClick={() => {
          onLevelChange('ALL');
          onKeywordChange('');
        }}
        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700/80"
      >
        清除筛选
      </button>
    )}
  </div>
);
