// 多指标异常检测报告时序推演数据（2026-10-16）：由 OverallMetricPredReportView 引用
// 采样点数与起止时间均由序列推导，看板标注随序列变化自动更新
export interface MetricSeriesPoint {
  time: string;
  actual: number;
  predict: number;
  upper: number;
  lower: number;
}

// 主机CPU利用率时序推演数据 (近期 2026-10-16)
export const CPU_METRIC_SERIES: MetricSeriesPoint[] = [
  { time: '12:55:00', actual: 28, predict: 30, upper: 52, lower: 0 },
  { time: '13:00:00', actual: 32, predict: 34, upper: 53, lower: 0 },
  { time: '13:05:00', actual: 35, predict: 36, upper: 54, lower: 0 },
  { time: '13:10:00', actual: 34, predict: 35, upper: 55, lower: 0 },
  { time: '13:15:00', actual: 32, predict: 33, upper: 55, lower: 0 },
  { time: '13:20:00', actual: 28, predict: 30, upper: 56, lower: 0 },
  { time: '13:25:00', actual: 48, predict: 35, upper: 57, lower: 0 },
  { time: '13:30:00', actual: 82, predict: 40, upper: 58, lower: 0 }, // Outlier Peak
  { time: '13:35:00', actual: 68, predict: 38, upper: 58, lower: 0 },
  { time: '13:40:00', actual: 42, predict: 32, upper: 57, lower: 0 },
  { time: '13:45:00', actual: 26, predict: 28, upper: 56, lower: 0 },
  { time: '13:50:00', actual: 20, predict: 24, upper: 55, lower: 0 },
  { time: '13:55:00', actual: 16, predict: 22, upper: 55, lower: 0 },
  { time: '14:00:00', actual: 20, predict: 25, upper: 56, lower: 0 },
  { time: '14:05:00', actual: 28, predict: 30, upper: 57, lower: 0 },
  { time: '14:10:00', actual: 32, predict: 34, upper: 58, lower: 0 },
  { time: '14:15:00', actual: 36, predict: 38, upper: 59, lower: 0 },
  { time: '14:20:00', actual: 38, predict: 40, upper: 59, lower: 0 },
  { time: '14:25:00', actual: 40, predict: 42, upper: 60, lower: 0 },
  { time: '14:30:00', actual: 61, predict: 38, upper: 59, lower: 0 },
];

// 主机内存利用率时序推演数据 (近期 2026-10-16)
export const MEM_METRIC_SERIES: MetricSeriesPoint[] = [
  { time: '12:55:00', actual: 30, predict: 32, upper: 55, lower: 0 },
  { time: '13:00:00', actual: 34, predict: 35, upper: 56, lower: 0 },
  { time: '13:05:00', actual: 38, predict: 38, upper: 56, lower: 0 },
  { time: '13:10:00', actual: 36, predict: 37, upper: 57, lower: 0 },
  { time: '13:15:00', actual: 35, predict: 36, upper: 57, lower: 0 },
  { time: '13:20:00', actual: 30, predict: 32, upper: 58, lower: 0 },
  { time: '13:25:00', actual: 52, predict: 38, upper: 59, lower: 0 },
  { time: '13:30:00', actual: 88, predict: 45, upper: 60, lower: 0 }, // Outlier Peak
  { time: '13:35:00', actual: 72, predict: 42, upper: 60, lower: 0 },
  { time: '13:40:00', actual: 48, predict: 35, upper: 59, lower: 0 },
  { time: '13:45:00', actual: 30, predict: 30, upper: 58, lower: 0 },
  { time: '13:50:00', actual: 22, predict: 26, upper: 57, lower: 0 },
  { time: '13:55:00', actual: 18, predict: 24, upper: 56, lower: 0 },
  { time: '14:00:00', actual: 22, predict: 28, upper: 57, lower: 0 },
  { time: '14:05:00', actual: 30, predict: 32, upper: 58, lower: 0 },
  { time: '14:10:00', actual: 35, predict: 36, upper: 59, lower: 0 },
  { time: '14:15:00', actual: 38, predict: 40, upper: 60, lower: 0 },
  { time: '14:20:00', actual: 42, predict: 42, upper: 60, lower: 0 },
  { time: '14:25:00', actual: 45, predict: 44, upper: 61, lower: 0 },
  { time: '14:30:00', actual: 68, predict: 40, upper: 60, lower: 0 },
];

// 采样点数与起止时间由序列推导（两序列点数一致，取 CPU 序列为准）
export const METRIC_SERIES_POINTS = CPU_METRIC_SERIES.length;
export const METRIC_SERIES_START_TIME = CPU_METRIC_SERIES[0].time;
export const METRIC_SERIES_END_TIME = CPU_METRIC_SERIES[CPU_METRIC_SERIES.length - 1].time;
