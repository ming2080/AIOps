import type {
  OverallPredAlert,
  OverallPredAlertLevel,
  OverallPredPageConfig,
  OverallPredSummary,
} from '../types/aiops';

// 指标整体预测报告（2026-10-16）：页面配置、检测对象、预警列表与筛选/汇总推导统一在此维护
// 预警总数与各级条数均由列表推导，筛选后汇总随筛选结果自动更新，避免手写数字与列表脱节

/** 页面默认值与文案配置 */
export const OVERALL_PRED_PAGE_CONFIG: OverallPredPageConfig = {
  title: '多指标异常检测报告',
  metricSectionTitle: '设备整体预测指标',
  metricNamesLabel: '指标名称：',
  metricNames: ['主机CPU利用率', '主机内存利用率'],
  targetSectionTitle: '检测对象',
  targetFields: [
    { label: '主机序列号：', value: 'SN-46567', valueClass: 'text-sky-400 font-bold hover:underline cursor-pointer' },
    { label: '管理IP地址：', value: '220.10.51.15', valueClass: 'text-cyan-400 font-bold hover:underline cursor-pointer' },
    { label: '业务IP地址：', value: '220.10.51.15', valueClass: 'text-cyan-400 font-bold hover:underline cursor-pointer' },
    { label: '设备类型：', value: 'server', valueClass: 'text-slate-200' },
    { label: '设备名称：', value: 'PC-001', valueClass: 'text-sky-300 font-bold' },
    { label: '系统信息：', value: 'Linux 78.6.0.0', valueClass: 'text-slate-200' },
  ],
  alertSectionTitle: '预警列表',
  alertSortLabel: '排序规则: 按预警时间降序排列',
  boardTitle: 'AI整体指标预测看板',
  latestPredTimeLabel: '最新预测点时间：',
  latestPredTime: '2026-10-16 09:30:23',
  metricOptions: [
    '主机CPU利用率',
    '主机内存利用率',
    '主机CPU iowait时间占比',
    '主机CPU iowait状态占比',
  ],
  defaultSelectedMetrics: ['主机CPU利用率', '主机内存利用率'],
  defaultStartTime: '2026-10-16 00:00:00',
  defaultEndTime: '2026-10-16 16:30:00',
  minMetricToast: '请至少保留一个预测指标展示',
  refreshToast: '已成功刷新AI整体指标预测曲线看板',
  resetToast: '已重置整体指标查询范围',
  boardFootnote: '默认1小时过去，5小时未来',
};

/** 预警级别筛选选项（顺序与汇总展示一致） */
export const OVERALL_PRED_LEVEL_OPTIONS: OverallPredAlertLevel[] = [
  '重大告警',
  '高级告警',
  '中级告警',
  '低级告警',
];

export type OverallPredLevelFilter = 'ALL' | OverallPredAlertLevel;

export const OVERALL_PRED_ALERTS: OverallPredAlert[] = [
  {
    seq: 1,
    checkTime: '2026-10-16 14:30:00',
    predTime: '2026-10-16 14:30:00',
    level: '低级告警',
    title: '超限非告警',
    body: '当前资源使用率低于设定下限，属于多指标小幅震荡',
    predictVal: '38%',
    upperVal: '59%',
    lowerVal: '0%',
  },
  {
    seq: 2,
    checkTime: '2026-10-16 13:30:00',
    predTime: '2026-10-16 13:30:00',
    level: '中级告警',
    title: '内存爆满',
    body: '物理内存与Swap区占用同步攀升至 88%，触发协同预警上限',
    predictVal: '40%',
    upperVal: '58%',
    lowerVal: '0%',
  },
  {
    seq: 3,
    checkTime: '2026-10-16 12:15:00',
    predTime: '2026-10-16 12:15:00',
    level: '高级告警',
    title: '多指标协同过载',
    body: 'CPU利用率 (82%) 与磁盘I/O写延迟 (48ms) 联动离群，预测系统响应陡降',
    predictVal: '82%',
    upperVal: '65%',
    lowerVal: '10%',
  },
  {
    seq: 4,
    checkTime: '2026-10-16 11:00:00',
    predTime: '2026-10-16 11:00:00',
    level: '重大告警',
    title: '算力与I/O双过载',
    body: 'CPU使用率与网络Rx丢包率连续 3 个周期越界，预计未来 1.5 小时引发服务熔断',
    predictVal: '91%',
    upperVal: '72%',
    lowerVal: '12%',
  },
  {
    seq: 5,
    checkTime: '2026-10-16 09:45:00',
    predTime: '2026-10-16 09:45:00',
    level: '低级告警',
    title: '轻微波动离群',
    body: '计算与存储负载在置信包络线内交替回归',
    predictVal: '25%',
    upperVal: '52%',
    lowerVal: '0%',
  },
];

// 预警总数由列表推导
export const TOTAL_OVERALL_PRED_ALERTS = OVERALL_PRED_ALERTS.length;

export function countOverallPredAlertsByLevel(
  level: OverallPredAlertLevel,
  alerts: OverallPredAlert[] = OVERALL_PRED_ALERTS
): number {
  return alerts.filter((alert) => alert.level === level).length;
}

/** 预警两条件真实过滤：级别 + 标题/正文关键字 */
export function filterOverallPredAlerts(
  alerts: OverallPredAlert[],
  level: OverallPredLevelFilter,
  keyword: string
): OverallPredAlert[] {
  const kw = keyword.trim();
  return alerts.filter(
    (alert) =>
      (level === 'ALL' || alert.level === level) &&
      (!kw || alert.title.includes(kw) || alert.body.includes(kw))
  );
}

function parsePercent(value: string): number {
  return Number.parseFloat(value.replace('%', '')) || 0;
}

/** 汇总全部由传入（筛选后）预警列表推导 */
export function summarizeOverallPredAlerts(
  alerts: OverallPredAlert[]
): OverallPredSummary {
  const byLevel = Object.fromEntries(
    OVERALL_PRED_LEVEL_OPTIONS.map((level) => [
      level,
      countOverallPredAlertsByLevel(level, alerts),
    ])
  ) as Record<OverallPredAlertLevel, number>;
  const topLevel =
    OVERALL_PRED_LEVEL_OPTIONS.reduce<OverallPredAlertLevel | null>(
      (best, level) =>
        byLevel[level] > 0 && (best === null || byLevel[level] > byLevel[best])
          ? level
          : best,
      null
    );
  const predTimes = alerts.map((alert) => alert.predTime).sort();
  return {
    total: alerts.length,
    byLevel,
    topLevel,
    topLevelCount: topLevel ? byLevel[topLevel] : 0,
    latestPredTime: predTimes.length ? predTimes[predTimes.length - 1] : null,
    earliestPredTime: predTimes.length ? predTimes[0] : null,
    avgPredictVal: alerts.length
      ? alerts.reduce((sum, alert) => sum + parsePercent(alert.predictVal), 0) /
        alerts.length
      : null,
    overUpperCount: alerts.filter(
      (alert) => parsePercent(alert.predictVal) > parsePercent(alert.upperVal)
    ).length,
  };
}
