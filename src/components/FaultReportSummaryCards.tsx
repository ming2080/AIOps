import React from 'react';
import type { FaultHistoryPrediction, FaultLatestPrediction } from '../types/aiops';
import { formatLeadHours } from '../data/aiFaultReport';

interface FaultReportSummaryCardsProps {
  anomalyMetricCount: number;
  anomalyAlertCount: number;
  predictAlertCount: number;
  nmsAlertCount: number;
  history: FaultHistoryPrediction;
  latest: FaultLatestPrediction;
}

const Row: React.FC<{ label: string; value: React.ReactNode; valueClass?: string; note?: string }> = ({
  label,
  value,
  valueClass = 'text-white',
  note,
}) => (
  <div className="flex justify-between items-center">
    <div>
      <span className="text-slate-400 font-sans block">{label}</span>
      {note && <span className="text-[10px] text-slate-500 font-sans block">{note}</span>}
    </div>
    <span className={`font-bold font-mono ${valueClass}`}>{value}</span>
  </div>
);

/** AI故障预测报告：告警统计 / 历史预测 / 最新预测三张汇总卡（概率标红由阈值推导） */
export const FaultReportSummaryCards: React.FC<FaultReportSummaryCardsProps> = ({
  anomalyMetricCount,
  anomalyAlertCount,
  predictAlertCount,
  nmsAlertCount,
  history,
  latest,
}) => {
  const isHighProb = latest.nearestProbability >= latest.highProbThreshold;
  const leadSpread = history.maxLeadHours - history.minLeadHours;
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
      <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
        <div className="font-bold text-white text-sm font-sans border-b border-slate-800 pb-2">告警统计</div>
        <div className="space-y-2">
          <Row label="AI异常检测指标数" value={anomalyMetricCount} />
          <Row label="AI异常检测告警总数" value={anomalyAlertCount} />
          <Row label="AI故障预测告警总数" value={predictAlertCount} />
          <Row label="网管告警总数" value={nmsAlertCount} />
          <Row
            label="三类告警合计"
            value={anomalyAlertCount + predictAlertCount + nmsAlertCount}
            valueClass="text-sky-300"
          />
        </div>
      </div>

      <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
        <div className="font-bold text-white text-sm font-sans border-b border-slate-800 pb-2">历史预测</div>
        <div className="space-y-2">
          <Row label="已预测历史故障数" value={history.predictedFaults} />
          <Row label="已预测历史故障告警数" value={history.predictedAlerts} />
          <Row label="平均超前预警时间" value={formatLeadHours(history.avgLeadHours)} valueClass="text-sky-300" />
          <Row label="最长超前预警时间" value={formatLeadHours(history.maxLeadHours)} valueClass="text-emerald-400" />
          <Row
            label="最短超前预警时间"
            value={formatLeadHours(history.minLeadHours)}
            valueClass="text-amber-400"
            note={`超前预警时长跨度 ${formatLeadHours(leadSpread)}`}
          />
        </div>
      </div>

      <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
        <div className="font-bold text-white text-sm font-sans border-b border-slate-800 pb-2">最新预测</div>
        <div className="space-y-2">
          <Row label="预测即将发生故障数" value={latest.upcomingFaults} />
          <Row label="预测即将发生故障告警数" value={latest.upcomingAlerts} />
          <Row label="预测最近发生故障时间" value={latest.nearestTime} valueClass="text-cyan-300 text-[11px]" />
          <div className="flex justify-between items-center">
            <div>
              <span className="text-slate-400 font-sans block">预测最近发生故障概率</span>
              <span className="text-[10px] text-slate-500 font-sans block">
                (预测发生概率超{latest.highProbThreshold}%时标红)
              </span>
            </div>
            <span className={`text-2xl font-black font-mono ${isHighProb ? 'text-rose-500' : 'text-amber-400'}`}>
              {latest.nearestProbability}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
