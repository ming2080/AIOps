import React from 'react';
import type { DynamicThresholdAlertRecord } from '../types/aiops';
import {
  DYNAMIC_THRESHOLD_EXCEED_TYPE_OPTIONS,
  DYNAMIC_THRESHOLD_LEVEL_OPTIONS,
  type DynamicThresholdExceedTypeFilter,
  type DynamicThresholdLevelFilter,
} from '../data/dynamicThresholdReport';

interface DynamicThresholdAlertFilterRowProps {
  alerts: DynamicThresholdAlertRecord[];
  level: DynamicThresholdLevelFilter;
  exceedType: DynamicThresholdExceedTypeFilter;
  onLevelChange: (level: DynamicThresholdLevelFilter) => void;
  onExceedTypeChange: (exceedType: DynamicThresholdExceedTypeFilter) => void;
}

const selectClass =
  'bg-slate-900 border border-slate-800 text-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500';

/** 动态阈值报告告警筛选行：级别与超限类别两条件，下拉带各选项计数 */
export const DynamicThresholdAlertFilterRow: React.FC<DynamicThresholdAlertFilterRowProps> = ({
  alerts,
  level,
  exceedType,
  onLevelChange,
  onExceedTypeChange,
}) => (
  <div className="flex flex-wrap items-center gap-4 text-[11px]">
    <label className="flex items-center gap-2">
      <span className="text-slate-300 font-medium">告警级别:</span>
      <select
        value={level}
        onChange={(e) => onLevelChange(e.target.value as DynamicThresholdLevelFilter)}
        className={selectClass}
      >
        <option value="ALL">全部级别（{alerts.length}）</option>
        {DYNAMIC_THRESHOLD_LEVEL_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}（{alerts.filter((row) => row.alertLevel === option).length}）
          </option>
        ))}
      </select>
    </label>
    <label className="flex items-center gap-2">
      <span className="text-slate-300 font-medium">超限类别:</span>
      <select
        value={exceedType}
        onChange={(e) => onExceedTypeChange(e.target.value as DynamicThresholdExceedTypeFilter)}
        className={selectClass}
      >
        <option value="ALL">全部类别（{alerts.length}）</option>
        {DYNAMIC_THRESHOLD_EXCEED_TYPE_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}（{alerts.filter((row) => row.exceedType === option).length}）
          </option>
        ))}
      </select>
    </label>
  </div>
);
