import React from 'react';
import { Zap } from 'lucide-react';
import type { FaultBubblePoint } from '../types/aiops';
import { summarizeFaultBubbles } from '../data/aiFaultReport';

interface FaultTrendTimelineProps {
  predict: FaultBubblePoint[];
  anomaly: FaultBubblePoint[];
  date: string;
}

interface TimelineRowProps {
  title: string;
  points: FaultBubblePoint[];
  date: string;
  hint: string;
  dotClass: string;
  bubbleClass: string;
  tooltipClass: string;
  titleClass: string;
}

const TimelineRow: React.FC<TimelineRowProps> = ({
  title,
  points,
  date,
  hint,
  dotClass,
  bubbleClass,
  tooltipClass,
  titleClass,
}) => {
  const summary = summarizeFaultBubbles(points);
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className={`${titleClass} font-bold flex items-center gap-1.5`}>
          <span className={`w-2.5 h-2.5 rounded-full ${dotClass}`} />
          {title}（{summary.count}）
        </span>
        <span className="text-slate-500 font-mono text-[11px]">
          {hint}
          {summary.largest && (
            <> · 最大气泡 {summary.largest.time} {summary.largest.label}</>
          )}
        </span>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 h-24 relative overflow-x-auto">
        <div className="flex items-center justify-between min-w-[700px] h-full relative px-4">
          <div className="absolute left-4 right-4 top-1/2 h-[1px] bg-slate-700" />
          {points.map((item) => (
            <div key={`${item.time}-${item.label}`} className="relative z-10 flex flex-col items-center group cursor-pointer">
              <div
                style={{ width: `${item.size}px`, height: `${item.size}px` }}
                className={`rounded-full border shadow-lg group-hover:scale-125 transition-all ${bubbleClass}`}
              />
              <span className="text-[10px] text-slate-400 font-mono mt-1">{item.time}</span>
              <div className={`absolute bottom-full mb-2 hidden group-hover:flex flex-col bg-slate-950 border text-slate-200 text-[11px] p-2 rounded-lg whitespace-nowrap z-30 shadow-xl ${tooltipClass}`}>
                <span className={`font-bold ${titleClass}`}>{item.label}</span>
                <span>时间: {date} {item.time}:00</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/** AI故障预测报告：故障趋势图（预测/异常两条气泡时间轴，点数与最大气泡由数据推导） */
export const FaultTrendTimeline: React.FC<FaultTrendTimelineProps> = ({ predict, anomaly, date }) => {
  const first = predict[0]?.time ?? '';
  const last = predict[predict.length - 1]?.time ?? '';
  return (
    <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span>故障趋势图</span>
        </h3>
        <span className="text-[11px] text-slate-400 font-mono">
          近期时间粒度: 5min ({date} {first}:00 - {last}:00)
        </span>
      </div>

      <div className="space-y-4 pt-2">
        <TimelineRow
          title="AI故障预测告警"
          points={predict}
          date={date}
          hint="气泡大小代表离群概率或风险等级"
          dotClass="bg-emerald-400"
          bubbleClass="bg-emerald-400/30 border-emerald-400 shadow-emerald-500/20 group-hover:bg-emerald-400"
          tooltipClass="border-emerald-500"
          titleClass="text-emerald-400"
        />
        <TimelineRow
          title="AI异常检测和网管告警"
          points={anomaly}
          date={date}
          hint={`窗口区间: ${date} ${first}:00 ~ ${last}:00`}
          dotClass="bg-sky-400"
          bubbleClass="bg-sky-400/30 border-sky-400 shadow-sky-500/20 group-hover:bg-sky-400"
          tooltipClass="border-sky-500"
          titleClass="text-sky-400"
        />
      </div>
    </div>
  );
};
