import React from 'react';
import { RotateCcw, Search } from 'lucide-react';
import {
  GENERAL_ALARM_STATUS_OPTIONS,
  type GeneralAlarmStatusFilter,
} from '../data/generalAlarmConfig';
import type { GeneralAlarmStatus } from '../types/aiops';

interface GeneralAlarmFilterRowProps {
  keyword: string;
  onKeywordChange: (value: string) => void;
  statusFilter: GeneralAlarmStatusFilter;
  onStatusFilterChange: (value: GeneralAlarmStatusFilter) => void;
  /** 各状态条数，由全部配置推导后传入，下拉计数与汇总条同口径 */
  statusCounts: Record<GeneralAlarmStatus, number>;
  filteredCount: number;
  totalCount: number;
  onReset: () => void;
}

/** 通用告警配置筛选行：配置名称关键字与状态两条件真实过滤 */
export const GeneralAlarmFilterRow: React.FC<GeneralAlarmFilterRowProps> = ({
  keyword,
  onKeywordChange,
  statusFilter,
  onStatusFilterChange,
  statusCounts,
  filteredCount,
  totalCount,
  onReset,
}) => (
  <div className="flex flex-wrap items-center gap-3 pt-1">
    <span className="text-slate-400 font-medium flex items-center gap-1">
      <Search className="w-3.5 h-3.5" />
      <span>筛选：</span>
    </span>
    <input
      type="text"
      placeholder="按配置名称搜索"
      value={keyword}
      onChange={(e) => onKeywordChange(e.target.value)}
      className="w-56 bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded px-3 py-1.5 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
    />
    <select
      value={statusFilter}
      onChange={(e) => onStatusFilterChange(e.target.value as GeneralAlarmStatusFilter)}
      className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded px-3 py-1.5 focus:outline-none focus:border-cyan-500"
    >
      <option value="ALL">全部状态（{totalCount}）</option>
      {GENERAL_ALARM_STATUS_OPTIONS.map((status) => (
        <option key={status} value={status}>
          {status}（{statusCounts[status]}）
        </option>
      ))}
    </select>
    <button
      onClick={onReset}
      className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium px-4 py-1.5 rounded transition-colors flex items-center gap-1"
    >
      <RotateCcw className="w-3.5 h-3.5" />
      <span>重置</span>
    </button>
    <span className="text-slate-500">
      筛选后 {filteredCount} / 共 {totalCount} 条
    </span>
  </div>
);
