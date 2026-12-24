import React from 'react';
import type { MultiMetricSummary } from '../types/aiops';
import { MULTI_METRIC_LEVEL_OPTIONS } from '../data/multiMetricReport';

interface Props {
  summary: MultiMetricSummary;
  datasetTotal: number;
}

/** 多指标报告告警汇总条：数字全部由筛选后列表推导 */
export const MultiMetricSummaryBar: React.FC<Props> = ({ summary, datasetTotal }) => (
  <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-300">
    <span>
      筛选后告警: <strong className="text-cyan-300">{summary.total}</strong> / {datasetTotal} 条
    </span>
    {MULTI_METRIC_LEVEL_OPTIONS.map((level) => (
      <span key={level}>
        {level}: <strong className="text-slate-100">{summary.byLevel[level]}</strong>
      </span>
    ))}
    <span>
      最近告警: <strong className="text-slate-100">{summary.latestAlertTime ?? '—'}</strong>
    </span>
    <span>
      最早告警: <strong className="text-slate-100">{summary.earliestAlertTime ?? '—'}</strong>
    </span>
  </div>
);
