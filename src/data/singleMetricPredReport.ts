import type {
  EnvelopePoint,
  PredAlertItem,
  PredAlertLevel,
  PredFieldItem,
  PredTrainingItem,
} from '../types/aiops';

/** 单指标预测报告：筛选下拉选项 */
export const PRED_METRIC_OPTIONS = [
  '主机cpu利用率',
  '主机内存利用率',
  '磁盘I/O读写速率',
  '网络接口丢包率',
];
export const PRED_SUB_DEVICE_OPTIONS = ['GE 1/1/1', 'GE 1/1/2', 'eth0', 'sdb1'];
export const PRED_PERIOD_OPTIONS = ['近24小时', '近3天', '近7天', '近30天'];

/** 单指标预测报告：筛选默认值（初始值与重置共用） */
export const PRED_FILTER_DEFAULTS = {
  metricOption: PRED_METRIC_OPTIONS[0],
  subDevice: PRED_SUB_DEVICE_OPTIONS[0],
  period: '近7天',
  startTime: '2026-10-09 00:00:00',
  endTime: '2026-10-16 16:30:00',
};

/** 单指标预测报告：检测对象字段 */
export const PRED_DETECTION_FIELDS: PredFieldItem[] = [
  { label: '主机序列号', value: 'SN-46567', valueClass: 'text-sky-400 font-bold hover:underline cursor-pointer' },
  { label: '管理IP地址', value: '220.10.51.15', valueClass: 'text-cyan-400 font-bold hover:underline cursor-pointer' },
  { label: '业务IP地址', value: '220.10.51.15', valueClass: 'text-cyan-400 font-bold hover:underline cursor-pointer' },
  { label: '设备类型', value: 'server', valueClass: 'text-slate-200' },
  { label: '设备名称', value: 'PC-001', valueClass: 'text-sky-300 font-bold' },
  { label: '系统信息', value: 'Linux 78.6.0.0', valueClass: 'text-slate-200' },
  { label: '子设备名称', value: 'GE 1/1/1', valueClass: 'text-sky-300 font-bold' },
];

/** 单指标预测报告：AI模型字段 */
export const PRED_MODEL_FIELDS: PredFieldItem[] = [
  { label: '模型ID', value: 'sn-190001', valueClass: 'text-slate-200' },
  { label: '模型工程名称', value: '时序异常预测', valueClass: 'text-slate-200' },
  { label: '算法名称', value: 'Prophet-V2 + 线性回归', valueClass: 'text-sky-300 font-bold' },
  { label: '评价方法', value: 'AUC', valueClass: 'text-slate-200' },
  { label: '问题类型', value: '异常检测', valueClass: 'text-slate-200' },
  { label: '数据类型', value: '时间序列', valueClass: 'text-slate-200' },
  { label: '数据特征', value: '周期型', valueClass: 'text-slate-200' },
  { label: '样本数量', value: '35100', valueClass: 'text-white font-bold' },
];

/** 单指标预测报告：模型训练历史 */
export const PRED_TRAINING_HISTORY: PredTrainingItem[] = [
  { label: '首次训练时间', time: '2026-03-15 13:15:30', duration: '3day23hours', result: '失败', score: '0.63' },
  { label: '上次训练时间', time: '2026-10-03 13:15:30', duration: '23hours', result: '成功', score: '0.77' },
];

/** 单指标预测报告：最近预测时间 */
export const PRED_LATEST_TIME = '2026-10-16 23:59:59';

/** 动态阈值拟合包络线数据 (近期 2026-10-16) */
export const DYNAMIC_ENVELOPE_SERIES: EnvelopePoint[] = [
  { time: '12:55:00', actual: 28, predict: 30, upper: 52, lower: 0 },
  { time: '13:00:00', actual: 32, predict: 34, upper: 53, lower: 0 },
  { time: '13:05:00', actual: 35, predict: 36, upper: 54, lower: 0 },
  { time: '13:10:00', actual: 34, predict: 35, upper: 55, lower: 0 },
  { time: '13:15:00', actual: 32, predict: 33, upper: 55, lower: 0 },
  { time: '13:20:00', actual: 28, predict: 30, upper: 56, lower: 0 },
  { time: '13:25:00', actual: 48, predict: 35, upper: 57, lower: 0 },
  { time: '13:30:00', actual: 82, predict: 40, upper: 58, lower: 0 },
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

/** 包络线统计：点数、实际值突破上限的点数与实际峰值均由序列推导 */
export const envelopeStats = (series: EnvelopePoint[]) => ({
  pointCount: series.length,
  overUpperCount: series.filter((p) => p.actual > p.upper).length,
  peakActual: series.reduce((max, p) => Math.max(max, p.actual), 0),
});

/** 预警列表数据 (近期 2026-10-16，展示时按预警时间降序) */
export const INITIAL_PRED_ALERTS: PredAlertItem[] = [
  {
    checkTime: '2026-10-16 14:30:00',
    predTime: '2026-10-16 14:30:00',
    level: '低级告警',
    title: '超限非告警',
    body: '当前资源使用率低于设定下限，属于基线轻微下偏移离群',
    predictVal: '38%',
    upperVal: '59%',
    lowerVal: '0%',
  },
  {
    checkTime: '2026-10-16 13:30:00',
    predTime: '2026-10-16 13:30:00',
    level: '中级告警',
    title: '警告告警',
    body: '当前资源使用率超过设定上限，实际突破至 82%，超过基线上限 24%',
    predictVal: '40%',
    upperVal: '58%',
    lowerVal: '0%',
  },
  {
    checkTime: '2026-10-16 12:15:00',
    predTime: '2026-10-16 12:15:00',
    level: '高级告警',
    title: 'CPU计算突发峰值离群',
    body: '密集批处理作业触发多核软中断突增，预测拐点提前 15 分钟召回',
    predictVal: '75%',
    upperVal: '62%',
    lowerVal: '10%',
  },
  {
    checkTime: '2026-10-16 11:00:00',
    predTime: '2026-10-16 11:00:00',
    level: '重大告警',
    title: '主机算力持续过载预警',
    body: 'CPU使用率已连续 3 个采集周期逼近 95%，预测未来 2 小时将产生线程阻塞锁死',
    predictVal: '92%',
    upperVal: '70%',
    lowerVal: '15%',
  },
  {
    checkTime: '2026-10-16 09:45:00',
    predTime: '2026-10-16 09:45:00',
    level: '低级告警',
    title: '网络子接口I/O队列平缓包络',
    body: '网络收发包速率在置信区间内小幅震荡，无系统故障风险',
    predictVal: '28%',
    upperVal: '55%',
    lowerVal: '5%',
  },
  {
    checkTime: '2026-10-15 22:30:00',
    predTime: '2026-10-15 22:30:00',
    level: '中级告警',
    title: '内存Swap频繁交换离群',
    body: '交换区使用率持续上升，预测老年代回收停顿增长 1.8 秒',
    predictVal: '68%',
    upperVal: '50%',
    lowerVal: '0%',
  },
];

/** 预警级别展示顺序 */
export const PRED_ALERT_LEVELS: PredAlertLevel[] = ['重大告警', '高级告警', '中级告警', '低级告警'];

/** 预警按预警时间降序排列（不改动原数组） */
export const sortPredAlertsDesc = (alerts: PredAlertItem[]): PredAlertItem[] =>
  [...alerts].sort((a, b) => b.predTime.localeCompare(a.predTime));

/** 各级别预警计数由预警列表推导 */
export const countPredAlertsByLevel = (
  alerts: PredAlertItem[],
): { level: PredAlertLevel; count: number }[] =>
  PRED_ALERT_LEVELS.map((level) => ({
    level,
    count: alerts.filter((a) => a.level === level).length,
  }));
