import React from 'react';
import { Brain, X} from 'lucide-react';
import { METRIC_ANOMALY_REPORT_CONFIG, metricAnomalyPeriod} from '../data/metricAnomaly';
import type { MetricAnomalyItem} from '../types/aiops';

interface MetricAnomalyReportModalProps {
item: MetricAnomalyItem;
/** 报告统计周期取值，未选时按默认近 3 天推导 */
period: string;
onClose: () => void;
}

/** AI 异常发现诊断报告：周期天数、小时数与检测点数全部由所选周期推导 */
export const MetricAnomalyReportModal: React.FC<MetricAnomalyReportModalProps> = ({
item,
period,
onClose,
}) => {
const periodOption = metricAnomalyPeriod(period);
const checkPoints = METRIC_ANOMALY_REPORT_CONFIG.checkPointsPerDay * periodOption.days;

return (
<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
<div className="bg-slate-900 border border-cyan-500/30 rounded-2xl w-full max-w-3xl p-6 space-y-5 shadow-2xl shadow-cyan-950/50 text-xs">
<div className="flex items-center justify-between border-b border-slate-800 pb-3">
<h3 className="text-sm font-bold text-white flex items-center gap-2">
<Brain className="w-4 h-4 text-cyan-400" />
<span>AI 异常发现诊断分析报告 - {item.deviceName}</span>
</h3>
<button onClick={onClose} className="text-slate-400 hover:text-white">
<X className="w-4 h-4" />
</button>
</div>

<div className="space-y-4">
<div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
<div className="flex justify-between items-center text-slate-400">
<span>
检测时间:{' '}
<strong className="text-cyan-300 font-mono">
{METRIC_ANOMALY_REPORT_CONFIG.checkTime}
</strong>
</span>
<span>
分析周期: <strong className="text-slate-200">近 {periodOption.days} 天</strong>
</span>
</div>
<p className="text-slate-300 leading-relaxed pt-2">
对设备 <code className="text-sky-300 font-mono">{item.sn}</code> ({item.deviceName})
在节点进行了算法推理分析。指标在过去{' '}
{periodOption.days * 24} 小时内概率密度正常，离群噪音低于{' '}
{METRIC_ANOMALY_REPORT_CONFIG.outlierNoisePercent}%。
</p>
</div>

<div className="grid grid-cols-3 gap-3 text-center">
<div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
<div className="text-slate-400">检测点数</div>
<div className="text-lg font-mono font-bold text-cyan-400 mt-1">
{checkPoints.toLocaleString()}
</div>
</div>
<div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
<div className="text-slate-400">离群点数</div>
<div className="text-lg font-mono font-bold text-emerald-400 mt-1">
{METRIC_ANOMALY_REPORT_CONFIG.outlierPoints}
</div>
</div>
<div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
<div className="text-slate-400">置信区间</div>
<div className="text-lg font-mono font-bold text-sky-400 mt-1">
{METRIC_ANOMALY_REPORT_CONFIG.confidencePercent}%
</div>
</div>
</div>
</div>

<div className="flex justify-end pt-2 border-t border-slate-800">
<button
onClick={onClose}
className="px-5 py-2 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-xl"
>
确认关闭
</button>
</div>
</div>
</div>
);
};
