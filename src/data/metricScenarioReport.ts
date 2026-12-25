import type {
  ScenarioAlertLevel,
  ScenarioAnomalyRecord,
  ScenarioInfoField,
  ScenarioLevelRange,
  ScenarioMetricDataset,
  ScenarioSummary,
} from '../types/aiops';

/** 单指标场景报告：页面默认值（初始状态与重置共用同一份） */
export const SCENARIO_DEFAULTS = {
  metricOption: '主机cpu利用率',
  period: '近7天',
  startDate: '2026-10-09',
  endDate: '2026-10-16',
  activeTab: '主机CPU利用率',
  syncTime: '2026-10-16 14:30:00',
  chartStartTime: '2026-10-16 12:55:00',
  chartEndTime: '2026-10-16 14:30:00',
  exceedConclusion: '0%-50%',
};

export const SCENARIO_METRIC_OPTIONS = ['主机cpu利用率', '主机内存利用率'];
export const SCENARIO_PERIOD_OPTIONS = ['近3天', '近7天', '近30天'];
export const SCENARIO_LEVEL_OPTIONS: ScenarioAlertLevel[] = [
  '超限非告警',
  '警告告警',
  '高级告警',
  '重大告警',
];
export type ScenarioLevelFilter = ScenarioAlertLevel | 'ALL';

/** 异常列表分页：每页条数固定，总记录数与总页数由筛选后列表推导 */
export const SCENARIO_PAGE_SIZE = 10;
export const SCENARIO_PAGE_SIZE_OPTIONS = [10, 20, 50];

/** AI 检测看板纵轴刻度（百分比）与图例 */
export const SCENARIO_CHART_TICKS = [0, 20, 40, 60, 80, 100];
export const SCENARIO_CHART_LEGEND = [
  { label: '动态区间', swatchClass: 'w-3 h-3 rounded bg-sky-500/20 border border-sky-400/50 inline-block' },
  { label: '动态基线', swatchClass: 'w-3 h-1 bg-slate-400 inline-block' },
  { label: '实际值', swatchClass: 'w-3 h-1 bg-cyan-400 inline-block' },
  { label: '告警点', swatchClass: 'w-2.5 h-2.5 rounded-full bg-rose-500 inline-block' },
];

/** AI 检测看板默认悬停提示点 */
export const SCENARIO_DEFAULT_TOOLTIP = {
  time: '2026-10-16 13:30:00',
  actualVal: '82%',
  baselineVal: '40%',
  upperVal: '58%',
  lowerVal: '0%',
  isBreach: true,
  x: 350,
  y: 80,
};

/** 单指标场景报告：检测对象信息字段（资源池单独整行展示） */
export const SCENARIO_TARGET_FIELDS: ScenarioInfoField[] = [
  { label: '主机序列号', value: 'SN-46567', valueClass: 'text-sky-400 font-bold hover:underline cursor-pointer' },
  { label: '主机IP地址', value: '220.10.51.15' },
  { label: '设备类型', value: 'server' },
  { label: '设备名称', value: 'PC-001' },
  { label: '系统信息', value: 'Linux 78.6.0.0' },
];
export const SCENARIO_RESOURCE_POOL = {
  label: '资源池',
  value: '省级IT云|华北二|呼池|呼池-虚拟015',
  note: '(按照资源池级别显示)',
};

/** 单指标场景报告：AI 模型信息字段 */
export const SCENARIO_MODEL_FIELDS: ScenarioInfoField[] = [
  { label: '模型ID', value: 'sn-190001' },
  { label: '模型工程名称', value: '语言处理', mono: false },
  { label: '算法名称', value: '线性回归', mono: false },
  { label: '评价方法', value: 'AUC' },
  { label: '问题类型', value: '异常检测', mono: false },
  { label: '数据类型', value: '时间序列', mono: false },
  { label: '数据特征', value: '周期型', mono: false },
  { label: '样本数量', value: '35100' },
  { label: '首次训练完成时间', value: '2026-03-15 13:15:30' },
  { label: '训练时长', value: '3day23hours' },
  { label: '训练结果', value: '失败', mono: false, valueClass: 'text-rose-400 font-bold' },
  { label: 'Score', value: '0.63', valueClass: 'text-cyan-400' },
  { label: '最新训练完成时间', value: '2026-10-05 13:15:30' },
  { label: '训练时长', value: '23hours' },
  { label: '训练结果', value: '成功', mono: false, valueClass: 'text-emerald-400 font-bold' },
  { label: 'Score', value: '0.77', valueClass: 'text-cyan-400' },
];

/** 异常列表上方级别超限范围说明 */
export const SCENARIO_LEVEL_RANGES: ScenarioLevelRange[] = [
  { label: '低级告警', range: '0%-50%' },
  { label: '中级告警', range: '50%-100%' },
  { label: '高级告警', range: '100%-200%' },
  { label: '重大告警', range: '超过200%' },
];

/** 三个场景页签顺序由数据集键序推导 */
export function scenarioTabNames(): string[] {
  return Object.keys(SCENARIO_DATASETS);
}

/** 异常列表两条件真实过滤：告警级别 + 标题/正文关键字 */
export function filterScenarioAnomalies(
  anomalies: ScenarioAnomalyRecord[],
  level: ScenarioLevelFilter,
  keyword: string,
): ScenarioAnomalyRecord[] {
  const kw = keyword.trim().toLowerCase();
  return anomalies.filter(
    (row) =>
      (level === 'ALL' || row.level === level) &&
      (!kw || row.title.toLowerCase().includes(kw) || row.body.toLowerCase().includes(kw)),
  );
}

/** 汇总全部由传入（筛选后）异常列表推导 */
export function summarizeScenarioAnomalies(anomalies: ScenarioAnomalyRecord[]): ScenarioSummary {
  const byLevel = Object.fromEntries(
    SCENARIO_LEVEL_OPTIONS.map((level) => [level, 0]),
  ) as Record<ScenarioAlertLevel, number>;
  const byExceedDegree: Record<string, number> = {};
  let latestAlertTime: string | null = null;
  let earliestAlertTime: string | null = null;
  for (const row of anomalies) {
    byLevel[row.level] += 1;
    byExceedDegree[row.exceedDegree] = (byExceedDegree[row.exceedDegree] ?? 0) + 1;
    if (!latestAlertTime || row.alertTime > latestAlertTime) latestAlertTime = row.alertTime;
    if (!earliestAlertTime || row.alertTime < earliestAlertTime) earliestAlertTime = row.alertTime;
  }
  const topExceed = Object.entries(byExceedDegree).sort((a, b) => b[1] - a[1])[0];
  return {
    total: anomalies.length,
    byLevel,
    topExceedDegree: topExceed ? topExceed[0] : null,
    topExceedCount: topExceed ? topExceed[1] : 0,
    latestAlertTime,
    earliestAlertTime,
  };
}

export const SCENARIO_DATASETS: Record<string, ScenarioMetricDataset> = {
  '主机CPU利用率': {
    scenarioName: '主机CPU利用率',
    totalPoints: 135,
    alertCount: 5,

    upperBreachCount: 22,
    lowerBreachCount: 13,
    currentVal: '61%',
    upperLimit: '59%',
    lowerLimit: '12%',
    lastCheckTime: '2026-10-16 09:30:23',
    anomalies: [
      {
        id: 1,
        checkTime: '2026-10-16 14:30:00',
        alertTime: '2026-10-16 14:30:00',
        exceedDegree: '0%-30%',
        level: '超限非告警',
        title: '注塑模具温度偏高',
        body: '当前温度61%，超出正常范围但未达阈值',
        actualVal: '61%',
        fittedVal: '38%',
      },
      {
        id: 2,
        checkTime: '2026-10-16 13:45:00',
        alertTime: '2026-10-16 13:45:00',
        exceedDegree: '30%-50%',
        level: '警告告警',
        title: '光伏板电压波动风险',
        body: '指标已超出40%',
        actualVal: '82%',
        fittedVal: '40%',
      },
      {
        id: 3,
        checkTime: '2026-10-16 12:20:00',
        alertTime: '2026-10-16 12:20:00',
        exceedDegree: '50%-70%',
        level: '高级告警',
        title: '空压机排气压力持续偏低',
        body: '压力连续30分钟低于设定值，需检查泄漏',
        actualVal: '76%',
        fittedVal: '25%',
      },
      {
        id: 4,
        checkTime: '2026-10-16 11:10:00',
        alertTime: '2026-10-16 11:10:00',
        exceedDegree: '70%-90%',
        level: '重大告警',
        title: '车床主轴振动幅值急剧上升',
        body: '振动峰值接近报警上限，存在断裂风险',
        actualVal: '88%',
        fittedVal: '12%',
      },
      {
        id: 5,
        checkTime: '2026-10-16 10:05:00',
        alertTime: '2026-10-16 10:05:00',
        exceedDegree: '90%-100%',
        level: '重大告警',
        title: '工业网关CPU负载逼近极限',
        body: 'CPU占用率已达95%，可能引发通信中断',
        actualVal: '95%',
        fittedVal: '5%',
      },
      {
        id: 6,
        checkTime: '2026-10-16 09:30:00',
        alertTime: '2026-10-16 09:30:00',
        exceedDegree: '30%-50%',
        level: '警告告警',
        title: '变压器油温升高趋势明显',
        body: '油温上升速率超过正常值2倍',
        actualVal: '78%',
        fittedVal: '42%',
      },
      {
        id: 7,
        checkTime: '2026-10-15 16:15:00',
        alertTime: '2026-10-15 16:15:00',
        exceedDegree: '0%-30%',
        level: '超限非告警',
        title: '冷却水流量轻微波动',
        body: '流量在允许范围内波动，无影响',
        actualVal: '65%',
        fittedVal: '35%',
      },
      {
        id: 8,
        checkTime: '2026-10-15 14:40:00',
        alertTime: '2026-10-15 14:40:00',
        exceedDegree: '50%-70%',
        level: '高级告警',
        title: '除尘系统滤袋压差异常增大',
        body: '压差增长速度加快，可能存在堵塞',
        actualVal: '72%',
        fittedVal: '28%',
      },
      {
        id: 9,
        checkTime: '2026-10-15 10:25:00',
        alertTime: '2026-10-15 10:25:00',
        exceedDegree: '70%-90%',
        level: '重大告警',
        title: '气体浓度监测异常波动',
        body: 'CO浓度出现尖峰，疑似泄漏源附近',
        actualVal: '85%',
        fittedVal: '15%',
      },
      {
        id: 10,
        checkTime: '2026-10-15 08:10:00',
        alertTime: '2026-10-15 08:10:00',
        exceedDegree: '30%-50%',
        level: '警告告警',
        title: '液位传感器数据漂移趋势',
        body: '液位显示值持续偏离历史曲线',
        actualVal: '70%',
        fittedVal: '45%',
      },
    ],
  },
  '主机CPU近5分钟平均负载': {
    scenarioName: '主机CPU近5分钟平均负载',
    totalPoints: 180,
    alertCount: 3,

    upperBreachCount: 15,
    lowerBreachCount: 8,
    currentVal: '3.85',
    upperLimit: '3.50',
    lowerLimit: '0.20',
    lastCheckTime: '2026-10-16 14:25:00',
    anomalies: [
      {
        id: 1,
        checkTime: '2026-10-16 14:15:00',
        alertTime: '2026-10-16 14:15:00',
        exceedDegree: '30%-50%',
        level: '警告告警',
        title: '短期计算密集任务爆发',
        body: '5分钟平均 Load Average 骤增至 3.85',
        actualVal: '3.85',
        fittedVal: '2.10',
      },
    ],
  },
  '主机CPU近15分钟平均负载': {
    scenarioName: '主机CPU近15分钟平均负载',
    totalPoints: 140,
    alertCount: 2,

    upperBreachCount: 10,
    lowerBreachCount: 5,
    currentVal: '2.90',
    upperLimit: '3.00',
    lowerLimit: '0.30',
    lastCheckTime: '2026-10-16 14:20:00',
    anomalies: [
      {
        id: 1,
        checkTime: '2026-10-16 13:00:00',
        alertTime: '2026-10-16 13:00:00',
        exceedDegree: '0%-30%',
        level: '超限非告警',
        title: '15分钟负载持续阴跌恢复中',
        body: '负载均值缓慢回落至正常区间',
        actualVal: '2.90',
        fittedVal: '2.60',
      },
    ],
  },
};
