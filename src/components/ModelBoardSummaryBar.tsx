import React from 'react';
import type { ModelBoardSummary } from '../types/aiops';

interface ModelBoardSummaryBarProps {
  summary: ModelBoardSummary;
}

/** 模型看板汇总条：数字全部由筛选后模型列表推导 */
export const ModelBoardSummaryBar: React.FC<ModelBoardSummaryBarProps> = ({ summary }) => {
  const items: Array<{ label: string; value: string }> = [
    { label: '筛选后模型', value: `${summary.total}项` },
    { label: '总告警数合计', value: summary.totalAlerts.toLocaleString() },
    {
      label: 'AI Score均值',
      value: summary.avgAiScore === null ? '--' : summary.avgAiScore.toFixed(2),
    },
    { label: '指标异常', value: `${summary.abnormalCount}项` },
    { label: '已停用', value: `${summary.disabledCount}项` },
    {
      label: '训练成功率',
      value:
        summary.trainSuccessRate === null
          ? '--'
          : `${summary.trainSuccessRate.toFixed(1)}%（${summary.trainSuccessCount}项）`,
    },
    {
      label: '最多问题类型',
      value: summary.topType ? `${summary.topType}（${summary.topTypeCount}项）` : '--',
    },
    { label: '最新告警', value: summary.latestAlertTime ?? '--' },
  ];
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-xs">
      {items.map((item) => (
        <span key={item.label} className="flex items-baseline gap-1.5">
          <span className="text-slate-400">{item.label}</span>
          <strong className="font-mono text-cyan-300">{item.value}</strong>
        </span>
      ))}
    </div>
  );
};
