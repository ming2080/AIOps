import type {
  DynamicThresholdAlertLevel,
  DynamicThresholdAlertRecord,
  DynamicThresholdExceedType,
  DynamicThresholdInfoField,
  DynamicThresholdLevelRange,
  DynamicThresholdSummary,
} from '../types/aiops';

/** 动态阈值报告：页面默认值（初始状态与重置共用同一份） */
export const DYNAMIC_THRESHOLD_DEFAULTS = {
  metric: '主机cpu利用率',
  subDevice: 'GE 1/1/1',
  period: '近7天',
  startDate: '2026-10-09',
  endDate: '2026-10-16',
  syncDate: '2026-10-16',
};

/** 动态阈值报告：顶部筛选选项 */
export const DYNAMIC_THRESHOLD_METRIC_OPTIONS = [
  '主机cpu利用率',
  '内存利用率',
  '磁盘IO读写速率',
  '网络接口丢包率',
];
export const DYNAMIC_THRESHOLD_SUB_DEVICE_OPTIONS = ['GE 1/1/1', 'GE 1/1/2', 'XGE 2/0/1'];
export const DYNAMIC_THRESHOLD_PERIOD_OPTIONS = ['近3天', '近7天', '近30天'];

/** 动态阈值报告：告警级别与超限类别选项（筛选下拉与汇总共用同一口径） */
export const DYNAMIC_THRESHOLD_LEVEL_OPTIONS: DynamicThresholdAlertLevel[] = [
  '低级告警',
  '中级告警',
  '高级告警',
  '重大告警',
];
export const DYNAMIC_THRESHOLD_EXCEED_TYPE_OPTIONS: DynamicThresholdExceedType[] = ['超上限', '超下限'];

export type DynamicThresholdLevelFilter = DynamicThresholdAlertLevel | 'ALL';
export type DynamicThresholdExceedTypeFilter = DynamicThresholdExceedType | 'ALL';

/** 动态阈值报告：各级别对应的超限程度范围说明 */
export const DYNAMIC_THRESHOLD_LEVEL_RANGES: DynamicThresholdLevelRange[] = [
  { level: '低级告警', range: '0%-50%' },
  { level: '中级告警', range: '50%-100%' },
  { level: '高级告警', range: '100%-200%' },
  { level: '重大告警', range: '超过200%' },
];

/** 动态阈值报告：告警列表分页（每页条数固定，总记录数与总页数由筛选后列表推导） */
export const DYNAMIC_THRESHOLD_PAGE_SIZE = 10;
export const DYNAMIC_THRESHOLD_PAGE_SIZE_OPTIONS = [5, 10, 20];

/** 动态阈值报告：检测对象信息字段 */
export const DYNAMIC_THRESHOLD_TARGET_FIELDS: DynamicThresholdInfoField[] = [
  { label: '主机序列号', value: 'SN-46567', valueClass: 'text-sky-400 font-bold hover:underline cursor-pointer' },
  { label: '管理IP地址', value: '220.10.51.15' },
  { label: '业务IP地址', value: '220.10.51.15' },
  { label: '设备类型', value: 'server' },
  { label: '设备名称', value: 'PC-001' },
  { label: '系统信息', value: 'Linux 78.6.0.0' },
  { label: '子设备名称', value: 'GE 1/1/1' },
];

/** 动态阈值报告：AI 模型信息字段 */
export const DYNAMIC_THRESHOLD_MODEL_FIELDS: DynamicThresholdInfoField[] = [
  { label: '模型ID', value: 'sn-190001' },
  { label: '模型工程名称', value: '用户行为分析', mono: false },
  { label: '算法名称', value: '随机森林', mono: false },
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

/** 动态阈值报告：看板最新检测点与 AI 结论 */
export const DYNAMIC_THRESHOLD_LATEST_POINT = {
  time: '2026-10-16 09:30:23',
  metricLabel: '主机CPU利用率',
  actual: '61%',
  upper: '59%',
  lower: '12%',
  exceedRange: '0%-50%',
  rangeStart: '2026-10-16 12:55:00',
  rangeEnd: '2026-10-16 14:30:00',
};

/** 动态阈值报告：看板默认悬停点 */
export const DYNAMIC_THRESHOLD_DEFAULT_HOVER = {
  time: '2026-10-16 13:30:00',
  actual: '82%',
  baseline: '40%',
  upper: '58%',
  lower: '0%',
  isBreach: true,
  x: 350,
  y: 80,
};

export const INITIAL_DYNAMIC_THRESHOLD_ALERTS: DynamicThresholdAlertRecord[] = [
  {
    id: 1,
    checkTime: '2026-10-16 14:30:00',
    alertTime: '2026-10-16 14:30:00',
    exceedDegree: '0%-30%',
    exceedType: '超下限',
    alertLevel: '低级告警',
    alertTitle: '超限非告警',
    alertBody: '当前资源使用率低于设定下限',
    actualVal: '61%',
    predVal: '38%',
    upperVal: '59%',
    lowerVal: '0%',
  },
  {
    id: 2,
    checkTime: '2026-10-16 13:30:00',
    alertTime: '2026-10-16 13:30:00',
    exceedDegree: '30%-50%',
    exceedType: '超上限',
    alertLevel: '中级告警',
    alertTitle: '警告告警',
    alertBody: '当前资源使用率超过设定上限',
    actualVal: '82%',
    predVal: '40%',
    upperVal: '58%',
    lowerVal: '0%',
  },
  {
    id: 3,
    checkTime: '2026-10-16 12:30:00',
    alertTime: '2026-10-16 12:30:00',
    exceedDegree: '50%-100%',
    exceedType: '超上限',
    alertLevel: '高级告警',
    alertTitle: '资源使用率过高',
    alertBody: '当前资源使用率显著高于正常范围',
    actualVal: '120%',
    predVal: '50%',
    upperVal: '60%',
    lowerVal: '0%',
  },
  {
    id: 4,
    checkTime: '2026-10-16 11:15:00',
    alertTime: '2026-10-16 11:15:00',
    exceedDegree: '30%-50%',
    exceedType: '超上限',
    alertLevel: '中级告警',
    alertTitle: '警告告警',
    alertBody: 'CPU计算突发峰值离群',
    actualVal: '78%',
    predVal: '42%',
    upperVal: '58%',
    lowerVal: '0%',
  },
  {
    id: 5,
    checkTime: '2026-10-16 09:45:00',
    alertTime: '2026-10-16 09:45:00',
    exceedDegree: '0%-30%',
    exceedType: '超下限',
    alertLevel: '低级告警',
    alertTitle: '轻微偏离',
    alertBody: 'IO Wait 偏离参考包络线',
    actualVal: '11%',
    predVal: '25%',
    upperVal: '55%',
    lowerVal: '12%',
  },
];

/** 百分比字符串转数值（无法解析时按 0 计） */
const parsePercent = (value: string): number => {
  const parsed = parseFloat(value);
  return Number.isNaN(parsed) ? 0 : parsed;
};

/** 按告警级别与超限类别真实过滤（ALL 表示不过滤该条件） */
export const filterDynamicThresholdAlerts = (
  alerts: DynamicThresholdAlertRecord[],
  level: DynamicThresholdLevelFilter,
  exceedType: DynamicThresholdExceedTypeFilter,
): DynamicThresholdAlertRecord[] =>
  alerts.filter(
    (row) =>
      (level === 'ALL' || row.alertLevel === level) &&
      (exceedType === 'ALL' || row.exceedType === exceedType),
  );

/** 动态阈值报告汇总：全部由传入（筛选后）告警列表推导 */
export const summarizeDynamicThresholdAlerts = (
  alerts: DynamicThresholdAlertRecord[],
): DynamicThresholdSummary => {
  const byLevel = Object.fromEntries(
    DYNAMIC_THRESHOLD_LEVEL_OPTIONS.map((level) => [level, 0]),
  ) as Record<DynamicThresholdAlertLevel, number>;
  const byExceedType = Object.fromEntries(
    DYNAMIC_THRESHOLD_EXCEED_TYPE_OPTIONS.map((type) => [type, 0]),
  ) as Record<DynamicThresholdExceedType, number>;
  let actualTotal = 0;
  let deviationTotal = 0;
  let latestAlertTime: string | null = null;
  alerts.forEach((row) => {
    byLevel[row.alertLevel] += 1;
    byExceedType[row.exceedType] += 1;
    const actual = parsePercent(row.actualVal);
    actualTotal += actual;
    deviationTotal += Math.abs(actual - parsePercent(row.predVal));
    if (latestAlertTime === null || row.alertTime > latestAlertTime) {
      latestAlertTime = row.alertTime;
    }
  });
  const round1 = (value: number) => Math.round(value * 10) / 10;
  return {
    total: alerts.length,
    byLevel,
    byExceedType,
    avgActual: alerts.length ? round1(actualTotal / alerts.length) : 0,
    avgDeviation: alerts.length ? round1(deviationTotal / alerts.length) : 0,
    latestAlertTime,
  };
};
