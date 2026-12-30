import React from 'react';
import type { PerfSummary } from '../types/aiops';

interface Props {
  summary: PerfSummary;
  categoryTotal: number;
}

/** 性能指标预测汇总条：数字全部由筛选后记录推导，空结果时均值与覆盖率显示占位 */
export const PerfSummaryBar: React.FC<Props> = ({ summary, categoryTotal }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400 font-mono">
    <span>
      筛选后 {summary.total} / 本分类共 {categoryTotal} 条
    </span>
    <span>
      指标合计 <strong className="text-cyan-300">{summary.metricsTotal}</strong> · 模型合计{' '}
      <strong className="text-emerald-400">{summary.modelsTotal}</strong>
    </span>
    <span>
      单对象均值 指标 {summary.avgMetrics === null ? '—' : summary.avgMetrics.toFixed(1)} / 模型{' '}
      {summary.avgModels === null ? '—' : summary.avgModels.toFixed(1)}
    </span>
    <span>
      模型覆盖率 {summary.modelCoverage === null ? '—' : `${summary.modelCoverage.toFixed(1)}%`}
    </span>
    <span>
      厂家 {summary.vendorCount} 家 · POD {summary.podCount} 个 · 业务系统 {summary.bizSystemCount} 个
    </span>
    <span>
      最多厂家 {summary.topVendor ?? '—'}
      {summary.topVendor ? `（${summary.topVendorCount} 条）` : ''}
    </span>
    <span>
      指标最多 {summary.maxMetricsName ?? '—'}
      {summary.maxMetricsName ? `（${summary.maxMetricsCount} 项）` : ''}
    </span>
  </div>
);
