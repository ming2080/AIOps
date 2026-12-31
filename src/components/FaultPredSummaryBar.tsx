import React from 'react';
import type { FaultPredSummary } from '../types/aiops';

interface FaultPredSummaryBarProps {
  summary: FaultPredSummary;
}

/** 智能预测-故障预测：筛选后汇总条，数字全部由筛选后列表推导 */
export const FaultPredSummaryBar: React.FC<FaultPredSummaryBarProps> = ({ summary }) => {
  const items: { label: string; value: string }[] = [
    { label: '筛选后对象', value: `${summary.total} 个` },
    { label: '监控中 / 已停止', value: `${summary.monitoring} / ${summary.stopped}` },
    { label: '监控覆盖率', value: summary.monitoringRate },
    { label: '重大+高级别', value: `${summary.majorOrHigh} 个` },
    { label: '级别分布', value: summary.levelDistribution },
    { label: 'POD / 厂家 / 业务系统', value: `${summary.distinctPods} / ${summary.distinctVendors} / ${summary.distinctBizSystems}` },
    { label: '最多厂家', value: summary.topVendor },
    { label: '已选（筛选内）', value: `${summary.selectedInFiltered} 项` },
    { label: '告警时间范围', value: summary.total ? `${summary.earliestAlarmTime} ~ ${summary.latestAlarmTime}` : '—' },
  ];
  return (
    <div className="flex flex-wrap gap-2 text-[11px]">
      {items.map((item) => (
        <span
          key={item.label}
          className="px-2.5 py-1 rounded-lg bg-slate-950/70 border border-slate-800 text-slate-400"
        >
          {item.label}：<strong className="text-sky-300 font-mono">{item.value}</strong>
        </span>
      ))}
    </div>
  );
};
