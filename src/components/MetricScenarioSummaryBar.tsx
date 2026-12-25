import React from 'react';
import type { ScenarioSummary } from '../types/aiops';
import { SCENARIO_LEVEL_OPTIONS } from '../data/metricScenarioReport';

interface Props {
  summary: ScenarioSummary;
  datasetTotal: number;
}

/** 单指标场景报告异常汇总条：数字全部由筛选后列表推导 */
export const MetricScenarioSummaryBar: React.FC<Props> = ({ summary, datasetTotal }) => (
  <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-300">
    <span>
      筛选后异常: <strong className="text-cyan-300">{summary.total}</strong> / {datasetTotal} 条
    </span>
    {SCENARIO_LEVEL_OPTIONS.map((level) => (
      <span key={level}>
        {level}: <strong className="text-slate-100">{summary.byLevel[level]}</strong>
      </span>
    ))}
    <span>
      最多超限区间:{' '}
      <strong className="text-slate-100">
        {summary.topExceedDegree ? `${summary.topExceedDegree}（${summary.topExceedCount}条）` : '—'}
      </strong>
    </span>
    <span>
      最近告警: <strong className="text-slate-100">{summary.latestAlertTime ?? '—'}</strong>
    </span>
    <span>
      最早告警: <strong className="text-slate-100">{summary.earliestAlertTime ?? '—'}</strong>
    </span>
  </div>
);
