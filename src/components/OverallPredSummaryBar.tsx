import React from 'react';
import type { OverallPredSummary } from '../types/aiops';
import { OVERALL_PRED_LEVEL_OPTIONS } from '../data/overallMetricPredReport';

interface Props {
  summary: OverallPredSummary;
  totalAlerts: number;
}

/** 指标整体预测报告汇总条：数字全部由筛选后预警列表推导 */
export const OverallPredSummaryBar: React.FC<Props> = ({ summary, totalAlerts }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400 font-mono">
    <span>
      筛选后 {summary.total} / 共 {totalAlerts} 条
    </span>
    {OVERALL_PRED_LEVEL_OPTIONS.map((level) => (
      <span key={level}>
        {level.replace('告警', '')} {summary.byLevel[level]} 条
      </span>
    ))}
    <span>
      最多级别 {summary.topLevel ?? '—'}
      {summary.topLevel ? `（${summary.topLevelCount} 条）` : ''}
    </span>
    <span>
      预测值均值{' '}
      {summary.avgPredictVal === null ? '—' : `${summary.avgPredictVal.toFixed(1)}%`}
    </span>
    <span>预测超上限 {summary.overUpperCount} 条</span>
    <span>
      预警时间 {summary.earliestPredTime ?? '—'} – {summary.latestPredTime ?? '—'}
    </span>
  </div>
);
