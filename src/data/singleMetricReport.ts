import type {
  SingleMetricAlertLevel,
  SingleMetricAlertRecord,
  SingleMetricDataset,
  SingleMetricInfoField,
  SingleMetricSummary,
} from '../types/aiops';

/** 单指标异常检测报告：页面默认值（初始状态与重置共用同一份） */
export const SINGLE_METRIC_DEFAULTS = {
  metric: '主机cpu利用率',
  subDevice: 'GE 1/1/1',
  period: '近7天',
  startDate: '2026-10-09',
  endDate: '2026-10-16',
  syncTime: '2026-10-16 14:30:00',
  chartStartTime: '2026-10-16 12:55:00',
  chartEndTime: '2026-10-16 14:30:00',
};

export const SINGLE_METRIC_OPTIONS = ['主机cpu利用率', '主机内存利用率'];
export const SINGLE_SUB_DEVICE_OPTIONS = ['GE 1/1/1', 'GE 1/1/2'];
export const SINGLE_PERIOD_OPTIONS = ['近3天', '近7天', '近30天'];
export const SINGLE_LEVEL_OPTIONS: SingleMetricAlertLevel[] = [
  '重大告警',
  '高级告警',
  '中级告警',
  '一般告警',
];
export type SingleLevelFilter = SingleMetricAlertLevel | 'ALL';

/** 告警列表分页：总记录数与总页数由筛选后列表推导 */
export const SINGLE_ALERT_PAGE_SIZE = 10;
export const SINGLE_PAGE_SIZE_OPTIONS = [10, 20, 50];

/** AI 异常检测看板纵轴刻度（百分比）与图例 */
export const SINGLE_CHART_TICKS = [0, 20, 40, 60, 80, 100];
export const SINGLE_CHART_LEGEND = [
  { label: '实际值', swatchClass: 'w-3 h-1 bg-cyan-400 inline-block' },
  { label: '告警点', swatchClass: 'w-2.5 h-2.5 rounded-full bg-rose-500 inline-block' },
];

/** AI 异常检测看板默认悬停提示点 */
export const SINGLE_DEFAULT_TOOLTIP = {
  time: '2026-10-16 13:30:00',
  actualVal: '82%',
  isBreach: true,
  x: 350,
  y: 80,
};

/** 单指标异常检测报告：检测对象信息字段（子设备名称由页面所选值动态展示） */
export const SINGLE_TARGET_FIELDS: SingleMetricInfoField[] = [
  { label: '主机序列号', value: 'SN-46567', valueClass: 'text-sky-400 font-bold hover:underline cursor-pointer' },
  { label: '管理IP地址', value: '220.10.51.15' },
  { label: '业务IP地址', value: '220.10.51.55' },
  { label: '设备类型', value: 'server' },
  { label: '设备名称', value: 'PC-001' },
  { label: '系统信息', value: 'Linux 78.6.0.0' },
];

/** 单指标异常检测报告：AI 模型信息字段 */
export const SINGLE_MODEL_FIELDS: SingleMetricInfoField[] = [
  { label: '模型ID', value: 'sn-190001' },
  { label: '模型工程名称', value: '语言处理', mono: false },
  { label: '算法名称', value: '线性回归', mono: false },
  { label: '评价方法', value: 'AUC' },
  { label: '问题类型', value: '异常检测', mono: false },
  { label: '数据类型', value: '时间序列', mono: false },
  { label: '数据特征', value: '周期型', mono: false },
  { label: '样本数量', value: '35100' },
  { label: '首次训练时间', value: '2026-03-15 13:15:30' },
  { label: '训练时长', value: '3day23hours' },
  { label: '训练结果', value: '失败', mono: false, valueClass: 'text-rose-400 font-bold' },
  { label: 'Score', value: '0.63', valueClass: 'text-cyan-400' },
  { label: '上次训练时间', value: '2026-10-05 13:15:30' },
  { label: '训练时长', value: '23hours' },
  { label: '训练结果', value: '成功', mono: false, valueClass: 'text-emerald-400 font-bold' },
  { label: 'Score', value: '0.77', valueClass: 'text-cyan-400' },
];

/** 单指标异常检测报告：两指标数据集 */
export const SINGLE_DATASETS: Record<string, SingleMetricDataset> = {
  '主机cpu利用率': {
    metricName: '主机cpu利用率',
    subDevice: 'GE 1/1/1',
    lastCheckTime: '2026-10-16 14:30:00',
    currentVal: '61%',
    algorithmName: 'Prophet-V2 (单指标时序分解)',
    alerts: [
      {
        id: 1,
        checkTime: '2026-10-16 14:30:00',
        alertTime: '2026-10-16 14:30:00',
        level: '重大告警',
        title: '注塑机主机电机温度过高',
        body: '主电机温度达98°C，超过阈值85°C',
        actualVal: '98.2°C',
      },
      {
        id: 2,
        checkTime: '2026-10-16 13:30:00',
        alertTime: '2026-10-16 13:30:00',
        level: '高级告警',
        title: '光伏板电压波动异常',
        body: '电压突降至18V，低于正常范围 (22±2V)',
        actualVal: '17.8V',
      },
      {
        id: 3,
        checkTime: '2026-10-16 12:15:00',
        alertTime: '2026-10-16 12:15:00',
        level: '中级告警',
        title: '中级告警空压机排气压力偏低',
        body: '排气压力为6.2bar，低于设定值7.0bar',
        actualVal: '6.2bar',
      },
      {
        id: 4,
        checkTime: '2026-10-16 11:45:00',
        alertTime: '2026-10-16 11:45:00',
        level: '高级告警',
        title: '车床主轴振动幅值超标',
        body: '振动加速度峰值达5.2m/s²，超限4.0',
        actualVal: '5.2 m/s²',
      },
      {
        id: 5,
        checkTime: '2026-10-16 10:20:00',
        alertTime: '2026-10-16 10:20:00',
        level: '一般告警',
        title: '冷却水流量不足',
        body: '流量计读数仅12L/min，低于最低要求15L/min',
        actualVal: '12 L/min',
      },
      {
        id: 6,
        checkTime: '2026-10-16 09:50:00',
        alertTime: '2026-10-16 09:50:00',
        level: '重大告警',
        title: '变压器油温持续上升',
        body: '油温已连续5分钟高于90°C，存在过热风险',
        actualVal: '92.1°C',
      },
      {
        id: 7,
        checkTime: '2026-10-16 08:40:00',
        alertTime: '2026-10-16 08:40:00',
        level: '高级告警',
        title: '工业网关CPU使用率异常高',
        body: 'CPU占用率达98%，可能引发通信中断',
        actualVal: '98%',
      },
      {
        id: 8,
        checkTime: '2026-10-15 07:35:00',
        alertTime: '2026-10-15 07:35:00',
        level: '中级告警',
        title: '除尘系统滤袋压差增大',
        body: '压差达到2.1kPa，接近报警阈值2.5kPa',
        actualVal: '2.1 kPa',
      },
      {
        id: 9,
        checkTime: '2026-10-15 06:10:00',
        alertTime: '2026-10-15 06:10:00',
        level: '一般告警',
        title: '液位传感器数据漂移',
        body: '液位显示值波动频繁，误差大于±3%',
        actualVal: '45.7% (波动)',
      },
      {
        id: 10,
        checkTime: '2026-10-15 05:05:00',
        alertTime: '2026-10-15 05:05:00',
        level: '重大告警',
        title: '气体泄漏检测仪触发',
        body: 'CO浓度达到15ppm，超过安全阈值10ppm',
        actualVal: '15 ppm',
      },
    ],
  },
  '主机内存利用率': {
    metricName: '主机内存利用率',
    subDevice: 'GE 1/1/1',
    lastCheckTime: '2026-10-16 14:28:00',
    currentVal: '78%',
    algorithmName: 'Arima-ML (时序残差拟合)',
    alerts: [
      {
        id: 1,
        checkTime: '2026-10-16 14:10:00',
        alertTime: '2026-10-16 14:10:00',
        level: '高级告警',
        title: 'Java 虚拟机堆内存溢出预警',
        body: 'Heap Memory 使用率达到 92%，GC 耗时显著增加',
        actualVal: '92.4%',
      },
      {
        id: 2,
        checkTime: '2026-10-16 12:00:00',
        alertTime: '2026-10-16 12:00:00',
        level: '重大告警',
        title: 'Linux OOM Killer 告警触发',
        body: '系统可用物理内存低于 256MB，触发内核保护机制',
        actualVal: '98.7%',
      },
    ],
  },
};

/** 告警列表筛选：级别与标题/正文关键字两条件真实过滤 */
export function filterSingleMetricAlerts(
  alerts: SingleMetricAlertRecord[],
  level: SingleLevelFilter,
  keyword: string,
): SingleMetricAlertRecord[] {
  const kw = keyword.trim().toLowerCase();
  return alerts.filter(
    (row) =>
      (level === 'ALL' || row.level === level) &&
      (!kw || row.title.toLowerCase().includes(kw) || row.body.toLowerCase().includes(kw)),
  );
}

/** 告警汇总：级别分布、最多级别与最近/最早告警时间全部由筛选后列表推导 */
export function summarizeSingleMetricAlerts(alerts: SingleMetricAlertRecord[]): SingleMetricSummary {
  const byLevel = Object.fromEntries(
    SINGLE_LEVEL_OPTIONS.map((level) => [level, 0]),
  ) as Record<SingleMetricAlertLevel, number>;
  for (const row of alerts) byLevel[row.level] += 1;
  const topLevel = alerts.length
    ? SINGLE_LEVEL_OPTIONS.reduce((best, level) => (byLevel[level] > byLevel[best] ? level : best))
    : null;
  const times = alerts.map((row) => row.alertTime).sort();
  return {
    total: alerts.length,
    byLevel,
    topLevel,
    topLevelCount: topLevel ? byLevel[topLevel] : 0,
    latestAlertTime: times.length ? times[times.length - 1] : null,
    earliestAlertTime: times.length ? times[0] : null,
  };
}
