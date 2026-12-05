// 每日告警统计（10.1–10.16，共 16 天）：单指标报表与动态阈值报表共用
// 每日告警数与异常数；告警总数由每日数据求和推导，图表标注取末日数据
export interface DailyAlertStat {
  date: string;
  alerts: number;
  anomalies: number;
}

export const DAILY_ALERT_STATS: DailyAlertStat[] = [
  { date: '10.1', alerts: 7, anomalies: 3 },
  { date: '10.2', alerts: 9, anomalies: 5 },
  { date: '10.3', alerts: 6, anomalies: 2 },
  { date: '10.4', alerts: 10, anomalies: 4 },
  { date: '10.5', alerts: 8, anomalies: 6 },
  { date: '10.6', alerts: 9, anomalies: 3 },
  { date: '10.7', alerts: 7, anomalies: 5 },
  { date: '10.8', alerts: 9, anomalies: 2 },
  { date: '10.9', alerts: 10, anomalies: 4 },
  { date: '10.10', alerts: 8, anomalies: 3 },
  { date: '10.11', alerts: 10, anomalies: 6 },
  { date: '10.12', alerts: 6, anomalies: 2 },
  { date: '10.13', alerts: 9, anomalies: 5 },
  { date: '10.14', alerts: 8, anomalies: 3 },
  { date: '10.15', alerts: 6, anomalies: 4 },
  { date: '10.16', alerts: 2, anomalies: 4 },
];

// 告警总数由每日数据求和推导；统计天数由数据长度推导，避免标题天数与实际数据脱节
export const TOTAL_DAILY_ALERTS = DAILY_ALERT_STATS.reduce((sum, d) => sum + d.alerts, 0);
export const DAILY_STATS_DAYS = DAILY_ALERT_STATS.length;
export const LATEST_DAY_STATS = DAILY_ALERT_STATS[DAILY_ALERT_STATS.length - 1];
