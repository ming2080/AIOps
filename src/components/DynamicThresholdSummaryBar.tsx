import React from 'react';
import type { DynamicThresholdSummary } from '../types/aiops';
import {
  DYNAMIC_THRESHOLD_EXCEED_TYPE_OPTIONS,
  DYNAMIC_THRESHOLD_LEVEL_OPTIONS,
} from '../data/dynamicThresholdReport';

interface DynamicThresholdSummaryBarProps {
  summary: DynamicThresholdSummary;
}

/** 动态阈值报告汇总条：数值全部由筛选后告警列表推导后传入，随筛选联动 */
export const DynamicThresholdSummaryBar: React.FC<DynamicThresholdSummaryBarProps> = ({ summary }) => {
  const items = [
    {
      label: '筛选后告警',
      value: `${summary.total} 条`,
      hint: DYNAMIC_THRESHOLD_LEVEL_OPTIONS.map((level) => `${level} ${summary.byLevel[level]}`).join(' · '),
    },
    {
      label: '超限类别',
      value: DYNAMIC_THRESHOLD_EXCEED_TYPE_OPTIONS.map(
        (type) => `${type} ${summary.byExceedType[type]}`,
      ).join(' / '),
      hint: '按当前筛选结果统计',
    },
    {
      label: '实际值均值',
      value: summary.total ? `${summary.avgActual}%` : '—',
      hint: summary.total ? `与预测值平均偏差 ${summary.avgDeviation} 个百分点` : '无符合条件的告警',
    },
    {
      label: '最近告警时间',
      value: summary.latestAlertTime ?? '—',
      hint: '筛选结果中最新一条',
    },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {items.map((item) => (
        <div key={item.label} className="bg-slate-950/60 border border-slate-800 rounded-lg px-4 py-3">
          <div className="text-slate-400">{item.label}</div>
          <div className="text-base font-bold text-slate-100 mt-1">{item.value}</div>
          <div className="text-slate-500 mt-0.5">{item.hint}</div>
        </div>
      ))}
    </div>
  );
};
