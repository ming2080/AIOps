import type {
  MultiMetricAlertLevel,
  MultiMetricAlertRecord,
  MultiMetricDatasetCombo,
  MultiMetricInfoField,
  MultiMetricSummary,
} from '../types/aiops';

/** 多指标异常检测报告：页面默认值（初始状态与重置共用同一份） */
export const MULTI_METRIC_DEFAULTS = {
  metricOption: '主机cpu利用率, 主机内存利用率',
  period: '近7天',
  startDate: '2026-10-09',
  endDate: '2026-10-16',
  syncTime: '2026-10-16 14:30:00',
  chartStartTime: '2026-10-16 12:55:00',
  chartEndTime: '2026-10-16 14:30:00',
};

export const MULTI_METRIC_PERIOD_OPTIONS = ['近3天', '近7天', '近30天'];
export const MULTI_METRIC_LEVEL_OPTIONS: MultiMetricAlertLevel[] = [
  '重大异常',
  '高级异常',
  '中级异常',
  '一般异常',
];
export type MultiMetricLevelFilter = MultiMetricAlertLevel | 'ALL';

/** 告警列表分页：每页条数固定，总记录数与总页数由筛选后列表推导 */
export const MULTI_METRIC_PAGE_SIZE = 10;
export const MULTI_METRIC_PAGE_SIZE_OPTIONS = [5, 10, 20];

/** 双指标图纵轴刻度与详情弹窗的跨指标相关性说明参数 */
export const MULTI_METRIC_CHART_TICKS = [0, 20, 40, 60, 80, 100];
export const MULTI_METRIC_CORRELATION = '0.89';
export const MULTI_METRIC_EXTRA_DISPLAY_METRICS = [
  '主机CPU iowait时间占比',
  '主机CPU iowait状态占比',
];

/** 多指标异常检测报告：检测对象信息字段 */
export const MULTI_METRIC_TARGET_FIELDS: MultiMetricInfoField[] = [
  { label: '主机序列号', value: 'SN-46567', valueClass: 'text-sky-400 font-bold hover:underline cursor-pointer' },
  { label: '管理IP地址', value: '220.10.51.15' },
  { label: '业务IP地址', value: '220.10.51.15' },
  { label: '设备类型', value: 'server' },
  { label: '设备名称', value: 'PC-001' },
  { label: '系统信息', value: 'Linux 78.6.0.0' },
];

/** 多指标异常检测报告：AI 模型信息字段（算法名称随当前指标组合变化） */
export function buildMultiMetricModelFields(algorithmName: string): MultiMetricInfoField[] {
  return [
    { label: '模型ID', value: 'sn-190001' },
    { label: '模型工程名称', value: '语言处理', mono: false },
    { label: '算法名称', value: algorithmName, mono: false },
    { label: '评价方法', value: 'AUC' },
    { label: '问题类型', value: '异常检测', mono: false },
    { label: '数据类型', value: '表格数据', mono: false },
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
}

/** 多指标异常检测报告：各指标组合数据集 */
export const MULTI_METRIC_DATASETS: Record<string, MultiMetricDatasetCombo> = {
  '主机cpu利用率, 主机内存利用率': {
    name: '主机CPU利用率, 主机内存利用率',
    metric1Label: '主机CPU利用率',
    metric2Label: '主机内存利用率',
    metric1Value: '61%',
    metric2Value: '68%',
    totalPoints: 135,
    alertCount: 5,
    algorithmName: '线性回归 + IsolationForest',
    lastCheckTime: '2026-10-16 14:30:00',
    alerts: [
      { id: 1, checkTime: '2026-10-16 14:20:00', alertTime: '2026-10-16 14:18:00', level: '重大异常', title: '注塑机冷却系统失效导致连锁过热', body: '冷却水流量↓、模具温度↑、电机温度↑、能耗↑' },
      { id: 2, checkTime: '2026-10-16 13:05:00', alertTime: '2026-10-16 13:00:00', level: '高级异常', title: '光伏逆变器散热不良引发电压与效率双降', body: '散热风扇转速↓、模块温度↑、输出功率↓' },
      { id: 3, checkTime: '2026-10-16 11:40:00', alertTime: '2026-10-16 11:35:00', level: '中级异常', title: '空压机加载异常伴随压力与电流波动', body: '排气压力波动↑、电机电流脉冲↑、运行状态频繁切换' },
      { id: 4, checkTime: '2026-10-16 10:15:00', alertTime: '2026-10-16 10:10:00', level: '高级异常', title: '车床主轴综合健康度下降', body: '振动加速度↑、轴承温度↑、切削力波动↑、进给误差↑、刀具磨损指数↑' },
      { id: 5, checkTime: '2026-10-16 09:25:00', alertTime: '2026-10-16 09:20:00', level: '一般异常', title: '工业网关通信延迟与CPU负载同步升高', body: '网络延迟↑、CPU使用率↑' },
    ],
  },
  '磁盘IO, 网络丢包率': {
    name: '磁盘IO读写速率, 网络接口丢包率',
    metric1Label: '磁盘IO读写速率',
    metric2Label: '网络接口丢包率',
    metric1Value: '82MB/s',
    metric2Value: '3.2%',
    totalPoints: 210,
    alertCount: 8,
    algorithmName: '主成分分析 (PCA) + 随机森林',
    lastCheckTime: '2026-10-16 14:28:10',
    alerts: [
      { id: 1, checkTime: '2026-10-16 14:15:00', alertTime: '2026-10-16 14:12:00', level: '重大异常', title: 'SAN存储阵列IO死锁与网卡丢包暴增', body: '磁盘等待队列>45、接口Rx/Tx丢包率达到3.2%' },
      { id: 2, checkTime: '2026-10-16 12:40:00', alertTime: '2026-10-16 12:35:00', level: '高级异常', title: '分布式数据库集群刷盘同步延迟', body: 'Write I/O 阻塞、网络吞吐瞬间大幅跌落' },
    ],
  },
  'TCP连接数, 句柄占用数': {
    name: 'TCP连接数, 句柄占用数',
    metric1Label: 'TCP连接数',
    metric2Label: '句柄占用数',
    metric1Value: '14,200',
    metric2Value: '38,500',
    totalPoints: 98,
    alertCount: 3,
    algorithmName: '多维协同聚类 (DBSCAN)',
    lastCheckTime: '2026-10-16 14:25:00',
    alerts: [
      { id: 1, checkTime: '2026-10-16 11:10:00', alertTime: '2026-10-16 11:05:00', level: '中级异常', title: '高并发套接字句柄未及时释放异常', body: 'CLOSE_WAIT 数量达到 4200、File Descriptors 占用 92%' },
    ],
  },
};

/** 统计指标下拉选项由数据集键推导，与数据集保持一致 */
export const MULTI_METRIC_OPTION_KEYS = Object.keys(MULTI_METRIC_DATASETS);

export function getMultiMetricDataset(metricOption: string): MultiMetricDatasetCombo {
  return MULTI_METRIC_DATASETS[metricOption] ?? MULTI_METRIC_DATASETS[MULTI_METRIC_DEFAULTS.metricOption];
}

/** 告警列表两条件真实过滤：级别 + 标题/正文关键字 */
export function filterMultiMetricAlerts(
  alerts: MultiMetricAlertRecord[],
  level: MultiMetricLevelFilter,
  keyword: string,
): MultiMetricAlertRecord[] {
  const kw = keyword.trim().toLowerCase();
  return alerts.filter((alert) => {
    if (level !== 'ALL' && alert.level !== level) return false;
    if (kw && !`${alert.title} ${alert.body}`.toLowerCase().includes(kw)) return false;
    return true;
  });
}

/** 汇总全部由传入（筛选后）告警列表推导 */
export function summarizeMultiMetricAlerts(alerts: MultiMetricAlertRecord[]): MultiMetricSummary {
  const byLevel = Object.fromEntries(
    MULTI_METRIC_LEVEL_OPTIONS.map((level) => [level, 0]),
  ) as Record<MultiMetricAlertLevel, number>;
  for (const alert of alerts) byLevel[alert.level] += 1;
  const times = alerts.map((alert) => alert.alertTime).sort();
  return {
    total: alerts.length,
    byLevel,
    latestAlertTime: times.length ? times[times.length - 1] : null,
    earliestAlertTime: times.length ? times[0] : null,
  };
}
