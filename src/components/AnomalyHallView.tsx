import React from 'react';
import {
  Bell,
  Activity,
  Server,
  Cpu,
  Boxes,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import {
  ALERT_TREND_DAYS,
  DYNAMIC_ALERT_TREND_DAYS,
  LATEST_ALERTS,
  DYNAMIC_LATEST_ALERTS,
  ALERT_LEVEL_STYLES,
  ANOMALY_MODEL_STATUS,
  DYNAMIC_MODEL_STATUS,
  ANOMALY_KPIS,
  DYNAMIC_KPIS,
  ANOMALY_ALERT_TOTAL,
  DYNAMIC_ALERT_TOTAL,
  ANOMALY_MODEL_TOP_CARDS,
  DYNAMIC_MODEL_TOP_CARDS,
  latestAlertDate,
  sumTrendAlerts,
  sumModelStatusCount,
  trendBarHeightPercent,
} from '../data/anomalyHall';
import type {
  AnomalyAlert,
  AnomalyHallKpi,
  AnomalyTrendDay,
  ModelStatusStat,
  ModelTopCard,
} from '../types/aiops';
import { LatestAlertsCard } from './LatestAlertsCard';

const KPI_ICONS: Record<AnomalyHallKpi['icon'], LucideIcon> = {
  bell: Bell,
  activity: Activity,
  server: Server,
  cpu: Cpu,
  boxes: Boxes,
};

const KPI_TONE_CLASSES: Record<AnomalyHallKpi['tone'], { iconBox: string; value: string }> = {
  rose: { iconBox: 'bg-rose-950/60 border-rose-800/60 text-rose-400', value: 'text-rose-400' },
  sky: { iconBox: 'bg-sky-950/60 border-sky-800/60 text-sky-400', value: 'text-sky-400' },
};

/** KPI 五卡：模型数卡的值由模型状态分布求和传入，其余读配置 */
const KpiCards: React.FC<{ kpis: AnomalyHallKpi[]; modelTotal: number }> = ({ kpis, modelTotal }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
    {kpis.map((kpi) => {
      const Icon = KPI_ICONS[kpi.icon];
      const tone = KPI_TONE_CLASSES[kpi.tone];
      return (
        <div key={kpi.key} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex items-center gap-4 shadow-lg hover:border-slate-700 transition-all">
          <div className={`p-3.5 rounded-2xl border ${tone.iconBox}`}>
            <Icon className={`w-6 h-6${kpi.bounce ? ' animate-bounce' : ''}`} />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">{kpi.label}</div>
            <div className={`text-2xl font-bold font-mono mt-1 ${tone.value}`}>{kpi.value ?? modelTotal}</div>
          </div>
        </div>
      );
    })}
  </div>
);

interface AlertStatsProps {
  alertTotal: number;
  trendDays: AnomalyTrendDay[];
  trendTitle: string;
  gradientId: string;
  areaPath: string;
  linePath: string;
  lineColor: string;
  barClass: string;
}

/** 告警统计：标题天数与合计、图例、柱高均由趋势数据与级别配色推导 */
const AlertStats: React.FC<AlertStatsProps> = ({
  alertTotal,
  trendDays,
  trendTitle,
  gradientId,
  areaPath,
  linePath,
  lineColor,
  barClass,
}) => (
  <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-4 backdrop-blur-md shadow-xl">
    <div className="text-xs font-bold text-slate-300">告警统计</div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-2 text-center lg:text-left space-y-2 border-r border-slate-800/80 pr-4">
        <div className="text-xs text-slate-400 font-medium">告警总数</div>
        <div className="text-3xl font-extrabold font-mono text-rose-500 tracking-tight">{alertTotal}</div>
      </div>

      <div className="lg:col-span-10 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
          <span className="text-sky-400 font-bold">近{trendDays.length}日{trendTitle} <span className="text-slate-500 font-normal">· {trendDays.length}日合计 {sumTrendAlerts(trendDays)} 条</span></span>
          <div className="flex items-center gap-4 text-slate-400 text-[11px]">
            {ALERT_LEVEL_STYLES.map((style) => (
              <span key={style.level} className="flex items-center gap-1.5"><span className={`w-2.5 h-2.5 rounded-full ${style.dotClass}`} /> {style.level}</span>
            ))}
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 h-44 flex items-end justify-between gap-1.5 relative overflow-hidden">
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d={areaPath} fill={`url(#${gradientId})`} />
            <path d={linePath} fill="none" stroke={lineColor} strokeWidth="2" />
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={lineColor} stopOpacity="0.8" />
                <stop offset="100%" stopColor={lineColor} stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {trendDays.map((item, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1 group z-10">
              <div className="relative w-full flex flex-col justify-end items-center h-28">
                <div
                  style={{ height: `${trendBarHeightPercent(trendDays, item.alert)}%` }}
                  className={`w-2 sm:w-3.5 bg-gradient-to-t ${barClass} rounded-t-lg transition-all group-hover:brightness-125`}
                />
                <div className="absolute -top-9 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-700 text-slate-200 px-2 py-1 rounded text-[10px] whitespace-nowrap shadow-xl z-20">
                  重大告警: {item.major} | 高级告警: {item.high}
                </div>
              </div>
              <span className="text-[10px] font-mono text-slate-500">{item.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/** 模型 Top 卡：标题 TopN 由行数推导，汇总与表格读配置 */
const ModelTopCards: React.FC<{ cards: ModelTopCard[] }> = ({ cards }) => (
  <>
    {cards.map((card) => (
      <div key={card.titlePrefix} className="lg:col-span-4 bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-white">{card.titlePrefix}Top{card.rows.length}</h4>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-sky-500" />
            <span className="w-2 h-2 rounded bg-slate-800" />
            <span className="w-2 h-2 rounded bg-slate-800" />
          </div>
        </div>

        <div className="flex items-center justify-between text-xs border-y border-slate-800/80 py-2 font-mono">
          {card.summary.map((item) => (
            <div key={item.label}>
              <span className="text-slate-400">{item.label} </span>
              <span className="text-sky-400 font-bold text-sm">{item.value}</span>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-slate-400 font-medium border-b border-slate-800/60">
              <tr>
                <th className="py-2">模型指标</th>
                <th className="py-2">设备资源ID</th>
                <th className="py-2">设备类型</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40 font-mono text-[11px]">
              {card.rows.map((row) => (
                <tr key={`${row.metric}-${row.resId}`}>
                  <td className="py-2 text-sky-300">{row.metric}</td>
                  <td className="py-2 text-slate-400">{row.resId}</td>
                  <td className="py-2 text-slate-200">{row.resType}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ))}
  </>
);

interface ModelStatsProps {
  statusStats: ModelStatusStat[];
  topCards: ModelTopCard[];
  alerts: AnomalyAlert[];
}

/** 模型统计：状态分布、Top 卡与最新告警卡 */
const ModelStats: React.FC<ModelStatsProps> = ({ statusStats, topCards, alerts }) => (
  <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-5 backdrop-blur-md shadow-xl">
    <div className="text-xs font-bold text-slate-300">模型统计</div>

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statusStats.map((stat) => (
        <div key={stat.label} className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {stat.failed ? (
              <XCircle className="w-4 h-4 text-rose-500" />
            ) : (
              <span className={`w-3.5 h-3.5 rounded-full ${stat.dotClass}`} />
            )}
            <span className="text-xs text-slate-300 font-medium">{stat.label}</span>
          </div>
          <div className="text-2xl font-bold font-mono text-sky-400">{stat.count}</div>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <ModelTopCards cards={topCards} />
      <LatestAlertsCard alerts={alerts} />
    </div>
  </div>
);

export const AnomalyHallView: React.FC = () => {
  // 模型总数由状态分布求和推导，替代手写数字（原 326 与监控中 335 自相矛盾）
  const anomalyModelTotal = sumModelStatusCount(ANOMALY_MODEL_STATUS);
  const dynamicModelTotal = sumModelStatusCount(DYNAMIC_MODEL_STATUS);
  // 页头推演日期由两区最新告警的检测日期推导
  const deductionDate = [latestAlertDate(LATEST_ALERTS), latestAlertDate(DYNAMIC_LATEST_ALERTS)].sort().pop();

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Page Title */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          <span>异常发现统计大厅</span>
        </h2>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>数据推演中 ({deductionDate})</span>
        </div>
      </div>

      {/* ===================== SECTION 1: 异常检测 ===================== */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-l-4 border-cyan-400 pl-3">
          <h3 className="text-sm font-bold text-cyan-400">异常检测</h3>
        </div>

        <KpiCards kpis={ANOMALY_KPIS} modelTotal={anomalyModelTotal} />

        <AlertStats
          alertTotal={ANOMALY_ALERT_TOTAL}
          trendDays={ALERT_TREND_DAYS}
          trendTitle="每日告警统计"
          gradientId="roseGrad"
          areaPath="M0,80 Q10,30 20,60 T40,20 T60,50 T80,30 T100,70 L100,100 L0,100 Z"
          linePath="M0,90 Q10,50 20,70 T40,40 T60,65 T80,45 T100,80"
          lineColor="#f43f5e"
          barClass="from-rose-600/80 via-amber-500/80 to-sky-400/90"
        />

        <ModelStats statusStats={ANOMALY_MODEL_STATUS} topCards={ANOMALY_MODEL_TOP_CARDS} alerts={LATEST_ALERTS} />
      </div>

      {/* ===================== SECTION 2: 动态阈值 ===================== */}
      <div className="space-y-6 pt-4 border-t border-slate-800/80">
        <div className="flex items-center gap-2 border-l-4 border-cyan-400 pl-3">
          <h3 className="text-sm font-bold text-cyan-400">动态阈值</h3>
        </div>

        <KpiCards kpis={DYNAMIC_KPIS} modelTotal={dynamicModelTotal} />

        <AlertStats
          alertTotal={DYNAMIC_ALERT_TOTAL}
          trendDays={DYNAMIC_ALERT_TREND_DAYS}
          trendTitle="每日动态阈值告警统计"
          gradientId="skyGrad"
          areaPath="M0,85 Q10,40 20,70 T40,30 T60,60 T80,35 T100,75 L100,100 L0,100 Z"
          linePath="M0,85 Q10,40 20,70 T40,30 T60,60 T80,35 T100,75"
          lineColor="#38bdf8"
          barClass="from-sky-600/80 via-amber-500/80 to-rose-400/90"
        />

        <ModelStats statusStats={DYNAMIC_MODEL_STATUS} topCards={DYNAMIC_MODEL_TOP_CARDS} alerts={DYNAMIC_LATEST_ALERTS} />
      </div>
    </div>
  );
};
