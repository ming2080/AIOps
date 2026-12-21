import type {
  AlertLevel,
  AlertLevelStyle,
  AnomalyAlert,
  AnomalyHallKpi,
  AnomalyTrendDay,
  ModelStatusStat,
  ModelTopCard,
} from '../types/aiops';

/** 异常检测：每日告警趋势（10.01–10.16） */
export const ALERT_TREND_DAYS: AnomalyTrendDay[] = [
    { date: '10.01', alert: 3, major: 1, high: 1 },
    { date: '10.02', alert: 6, major: 2, high: 1 },
    { date: '10.03', alert: 2, major: 0, high: 1 },
    { date: '10.04', alert: 3, major: 1, high: 0 },
    { date: '10.05', alert: 8, major: 3, high: 2 },
    { date: '10.06', alert: 5, major: 1, high: 2 },
    { date: '10.07', alert: 4, major: 1, high: 1 },
    { date: '10.08', alert: 7, major: 2, high: 3 },
    { date: '10.09', alert: 3, major: 0, high: 1 },
    { date: '10.10', alert: 5, major: 1, high: 2 },
    { date: '10.11', alert: 2, major: 0, high: 0 },
    { date: '10.12', alert: 4, major: 1, high: 1 },
    { date: '10.13', alert: 5, major: 2, high: 1 },
    { date: '10.14', alert: 3, major: 0, high: 1 },
    { date: '10.15', alert: 6, major: 2, high: 2 },
    { date: '10.16', alert: 4, major: 1, high: 1 },
];

/** 动态阈值：每日告警趋势（10.01–10.16） */
export const DYNAMIC_ALERT_TREND_DAYS: AnomalyTrendDay[] = [
    { date: '10.01', alert: 2, major: 0, high: 1 },
    { date: '10.02', alert: 5, major: 1, high: 2 },
    { date: '10.03', alert: 3, major: 1, high: 0 },
    { date: '10.04', alert: 4, major: 1, high: 1 },
    { date: '10.05', alert: 7, major: 2, high: 2 },
    { date: '10.06', alert: 4, major: 1, high: 1 },
    { date: '10.07', alert: 3, major: 0, high: 1 },
    { date: '10.08', alert: 6, major: 2, high: 2 },
    { date: '10.09', alert: 2, major: 0, high: 1 },
    { date: '10.10', alert: 4, major: 1, high: 1 },
    { date: '10.11', alert: 3, major: 1, high: 0 },
    { date: '10.12', alert: 5, major: 2, high: 1 },
    { date: '10.13', alert: 4, major: 1, high: 1 },
    { date: '10.14', alert: 2, major: 0, high: 0 },
    { date: '10.15', alert: 5, major: 2, high: 1 },
    { date: '10.16', alert: 3, major: 1, high: 1 },
];

/** 异常检测：最新告警 */
export const LATEST_ALERTS: AnomalyAlert[] = [
    {
      seq: 1,
      checkTime: '2026-10-16 14:30:00',
      alarmTime: '2026-10-16 14:30:05',
      level: '重大告警',
      title: '核心网关SDN控制器CPU利用率突增离群',
      text: '指标值已超出上限100%',
      actualValue: '96.5%',
      predictedValue: '45.0%',
      upperLimit: '80.0%',
      lowerLimit: '10.0%',
      resId: 'RES-SDN-001',
      resType: 'SDN',
      resIp: '10.240.2.20',
    },
    {
      seq: 2,
      checkTime: '2026-10-16 13:30:00',
      alarmTime: '2026-10-16 13:30:04',
      level: '高级告警',
      title: '云主机App内存占用骤增离群',
      text: '指标值已超出82%',
      actualValue: '82.0%',
      predictedValue: '50.0%',
      upperLimit: '75.0%',
      lowerLimit: '15.0%',
      resId: 'RES-SRV-008',
      resType: 'Server',
      resIp: '10.240.1.15',
    },
    {
      seq: 3,
      checkTime: '2026-10-16 12:15:00',
      alarmTime: '2026-10-16 12:15:02',
      level: '中级告警',
      title: '核心交换机GE0/1端口丢包率抖动',
      text: '包丢弃率连续3个周期超基线',
      actualValue: '12.4%',
      predictedValue: '0.1%',
      upperLimit: '5.0%',
      lowerLimit: '0.0%',
      resId: 'RES-SW-004',
      resType: 'Switch',
      resIp: '10.240.0.1',
    },
    {
      seq: 4,
      checkTime: '2026-10-16 11:00:00',
      alarmTime: '2026-10-16 11:00:01',
      level: '一般告警',
      title: '分布式存储SAN-Storage IO延迟增加',
      text: '指标值已超出61%',
      actualValue: '61.0%',
      predictedValue: '30.0%',
      upperLimit: '55.0%',
      lowerLimit: '5.0%',
      resId: 'RES-STOR-002',
      resType: 'Storage',
      resIp: '10.240.5.12',
    },
    {
      seq: 5,
      checkTime: '2026-10-16 10:20:00',
      alarmTime: '2026-10-16 10:20:03',
      level: '高级告警',
      title: 'Web前端节点HTTP 5xx状态码突增',
      text: '错误响应数突破动态离群上限',
      actualValue: '78.2%',
      predictedValue: '2.0%',
      upperLimit: '10.0%',
      lowerLimit: '0.0%',
      resId: 'RES-WEB-009',
      resType: 'Server',
      resIp: '10.240.1.99',
    },
    {
      seq: 6,
      checkTime: '2026-10-16 09:45:00',
      alarmTime: '2026-10-16 09:45:02',
      level: '中级告警',
      title: '数据库写集群TCP连接数陡增',
      text: '当前活跃连接数超置信区间',
      actualValue: '880',
      predictedValue: '320',
      upperLimit: '600',
      lowerLimit: '50',
      resId: 'RES-DB-003',
      resType: 'Database',
      resIp: '10.240.3.18',
    },
    {
      seq: 7,
      checkTime: '2026-10-16 08:30:00',
      alarmTime: '2026-10-16 08:30:01',
      level: '一般告警',
      title: '边界防火墙Session表利用率较高',
      text: '利用率超出常规基线',
      actualValue: '68.5%',
      predictedValue: '40.0%',
      upperLimit: '65.0%',
      lowerLimit: '10.0%',
      resId: 'RES-FW-001',
      resType: 'Firewall',
      resIp: '10.240.0.254',
    },
    {
      seq: 8,
      checkTime: '2026-10-16 07:10:00',
      alarmTime: '2026-10-16 07:10:02',
      level: '重大告警',
      title: '核心路由节点BGP邻居会话断开',
      text: '路由可达性严重偏离正常概率分布',
      actualValue: '0 (Down)',
      predictedValue: '1 (Up)',
      upperLimit: '1',
      lowerLimit: '1',
      resId: 'RES-RT-002',
      resType: 'Router',
      resIp: '10.240.0.2',
    },
    {
      seq: 9,
      checkTime: '2026-10-16 06:00:00',
      alarmTime: '2026-10-16 06:00:01',
      level: '一般告警',
      title: '大数据计算节点Disk I/O Wait率上升',
      text: '等待时间突破边缘阈值',
      actualValue: '42.1%',
      predictedValue: '12.0%',
      upperLimit: '35.0%',
      lowerLimit: '0.0%',
      resId: 'RES-HADOOP-05',
      resType: 'Server',
      resIp: '10.240.8.55',
    },
    {
      seq: 10,
      checkTime: '2026-10-16 04:15:00',
      alarmTime: '2026-10-16 04:15:04',
      level: '中级告警',
      title: '容器Pod网络吞吐流量异常掉落',
      text: '包吞吐速率偏离正常周期型曲线',
      actualValue: '12 MB/s',
      predictedValue: '120 MB/s',
      upperLimit: '200 MB/s',
      lowerLimit: '80 MB/s',
      resId: 'RES-K8S-POD12',
      resType: 'Container',
      resIp: '10.244.3.44',
    },
];

/** 动态阈值：最新告警 */
export const DYNAMIC_LATEST_ALERTS: AnomalyAlert[] = [
    {
      seq: 1,
      checkTime: '2026-10-16 14:25:00',
      alarmTime: '2026-10-16 14:25:03',
      level: '重大告警',
      title: 'SDN节点CPU动态阈值超越100%',
      text: '指标值已超出100%',
      actualValue: '95.2%',
      predictedValue: '40.0%',
      upperLimit: '78.0%',
      lowerLimit: '10.0%',
      resId: 'RES-SDN-002',
      resType: 'SDN',
      resIp: '10.240.2.22',
    },
    {
      seq: 2,
      checkTime: '2026-10-16 13:10:00',
      alarmTime: '2026-10-16 13:10:02',
      level: '高级告警',
      title: '应用服务器内存动态基线偏移',
      text: '指标值已超出82%',
      actualValue: '82.0%',
      predictedValue: '48.0%',
      upperLimit: '72.0%',
      lowerLimit: '12.0%',
      resId: 'RES-SRV-005',
      resType: 'Server',
      resIp: '10.240.1.18',
    },
    {
      seq: 3,
      checkTime: '2026-10-16 12:00:00',
      alarmTime: '2026-10-16 12:00:01',
      level: '中级告警',
      title: '核心交换机接口包丢弃率超越边界',
      text: '指标值已超出61%',
      actualValue: '61.0%',
      predictedValue: '25.0%',
      upperLimit: '50.0%',
      lowerLimit: '5.0%',
      resId: 'RES-SW-008',
      resType: 'Switch',
      resIp: '10.240.0.8',
    },
    {
      seq: 4,
      checkTime: '2026-10-16 10:45:00',
      alarmTime: '2026-10-16 10:45:02',
      level: '一般告警',
      title: '存储集群写入IO延迟超出动态包络',
      text: '指标低于动态下限',
      actualValue: '15.0%',
      predictedValue: '45.0%',
      upperLimit: '85.0%',
      lowerLimit: '20.0%',
      resId: 'RES-STOR-005',
      resType: 'Storage',
      resIp: '10.240.5.15',
    },
    {
      seq: 5,
      checkTime: '2026-10-16 09:30:00',
      alarmTime: '2026-10-16 09:30:03',
      level: '高级告警',
      title: '网关QoS策略流速抖动超过动态边界',
      text: '流量峰值突破3卡方显著区',
      actualValue: '84.5%',
      predictedValue: '35.0%',
      upperLimit: '70.0%',
      lowerLimit: '10.0%',
      resId: 'RES-GW-003',
      resType: 'Gateway',
      resIp: '10.240.0.3',
    },
];

export const ALERT_LEVELS: AlertLevel[] = ['重大告警', '高级告警', '中级告警', '一般告警'];

/** 按告警级别筛选，'全部' 返回全部记录 */
export function filterAlertsByLevel(alerts: AnomalyAlert[], level: AlertLevel | '全部'): AnomalyAlert[] {
  if (level === '全部') return alerts;
  return alerts.filter((a) => a.level === level);
}

/** 统计各告警级别的条数 */
export function countAlertsByLevel(alerts: AnomalyAlert[]): Record<AlertLevel, number> {
  const counts: Record<AlertLevel, number> = { '重大告警': 0, '高级告警': 0, '中级告警': 0, '一般告警': 0 };
  alerts.forEach((a) => {
    counts[a.level] += 1;
  });
  return counts;
}

/** 趋势区间内的告警总数 */
export function sumTrendAlerts(days: AnomalyTrendDay[]): number {
  return days.reduce((sum, d) => sum + d.alert, 0);
}

/** 异常检测：模型状态分布（监控中 335 / 已停用 24 / 待启用 68 / 失败 12） */
export const ANOMALY_MODEL_STATUS: ModelStatusStat[] = [
  { label: '监控中模型', count: 335, dotClass: 'bg-emerald-500 shadow-md shadow-emerald-500/50' },
  { label: '已停用模型', count: 24, dotClass: 'bg-rose-500 shadow-md shadow-rose-500/50' },
  { label: '待启用模型', count: 68, dotClass: 'bg-slate-500 shadow-md shadow-slate-500/50' },
  { label: '失败模型', count: 12, dotClass: '', failed: true },
];

/** 动态阈值：模型状态分布（监控中 136 / 已停用 18 / 待启用 42 / 失败 6） */
export const DYNAMIC_MODEL_STATUS: ModelStatusStat[] = [
  { label: '监控中模型', count: 136, dotClass: 'bg-emerald-500 shadow-md shadow-emerald-500/50' },
  { label: '已停用模型', count: 18, dotClass: 'bg-rose-500 shadow-md shadow-rose-500/50' },
  { label: '待启用模型', count: 42, dotClass: 'bg-slate-500 shadow-md shadow-slate-500/50' },
  { label: '失败模型', count: 6, dotClass: '', failed: true },
];

/** 模型状态分布合计，即模型总数 */
export function sumModelStatusCount(stats: ModelStatusStat[]): number {
  return stats.reduce((sum, s) => sum + s.count, 0);
}

/** 告警级别配色：趋势图图例圆点与最新告警徽标共用 */
export const ALERT_LEVEL_STYLES: AlertLevelStyle[] = [
  { level: '重大告警', dotClass: 'bg-rose-500', badgeClass: 'bg-rose-950 border border-rose-800 text-rose-400' },
  { level: '高级告警', dotClass: 'bg-amber-500', badgeClass: 'bg-amber-950 border border-amber-800 text-amber-400' },
  { level: '中级告警', dotClass: 'bg-yellow-400', badgeClass: 'bg-yellow-950 border border-yellow-800 text-yellow-300' },
  { level: '一般告警', dotClass: 'bg-sky-400', badgeClass: 'bg-sky-950 border border-sky-800 text-sky-300' },
];

/** 异常检测：KPI 卡（模型数由 ANOMALY_MODEL_STATUS 求和推导，不在此写死） */
export const ANOMALY_KPIS: AnomalyHallKpi[] = [
  { key: 'yesterdayAlerts', label: '昨日告警数', value: 203, icon: 'bell', tone: 'rose', bounce: true },
  { key: 'monitoredMetrics', label: '监控指标数', value: 35, icon: 'activity', tone: 'sky' },
  { key: 'managedDevices', label: '纳管设备数', value: 352, icon: 'server', tone: 'sky' },
  { key: 'modelCount', label: '模型数', icon: 'cpu', tone: 'sky' },
  { key: 'modelCalls', label: '模型调用总数', value: 2365, icon: 'boxes', tone: 'sky' },
];

/** 动态阈值：KPI 卡（模型数由 DYNAMIC_MODEL_STATUS 求和推导，不在此写死） */
export const DYNAMIC_KPIS: AnomalyHallKpi[] = [
  { key: 'yesterdayAlerts', label: '昨日告警数', value: 263, icon: 'bell', tone: 'rose' },
  { key: 'monitoredMetrics', label: '监控指标数', value: 35, icon: 'activity', tone: 'sky' },
  { key: 'managedDevices', label: '纳管设备数', value: 225, icon: 'server', tone: 'sky' },
  { key: 'modelCount', label: '模型数', icon: 'cpu', tone: 'sky' },
  { key: 'modelCalls', label: '模型调用总数', value: 2651, icon: 'boxes', tone: 'sky' },
];

/** 异常检测：告警总数 */
export const ANOMALY_ALERT_TOTAL = 35568;

/** 动态阈值：告警总数 */
export const DYNAMIC_ALERT_TOTAL = 28950;

/** 异常检测：模型监控时长与近7天告警数 Top 卡 */
export const ANOMALY_MODEL_TOP_CARDS: ModelTopCard[] = [
  {
    titlePrefix: '模型监控时长',
    summary: [
      { label: '监控时长', value: '87 天' },
      { label: '启用时间', value: '2026.08.19' },
    ],
    rows: [
      { metric: 'cpu_rate_percent', resId: 'RES-SDN-001', resType: 'SDN' },
      { metric: 'memory_usage_ratio', resId: 'RES-SRV-008', resType: 'Server' },
      { metric: 'traffic_latency_ms', resId: 'RES-GW-012', resType: 'Gateway' },
    ],
  },
  {
    titlePrefix: '模型近7天告警数',
    summary: [
      { label: '告警数', value: '898' },
      { label: '告警率', value: '6 %' },
    ],
    rows: [
      { metric: 'cpu_rate_percent', resId: 'RES-SDN-001', resType: 'SDN' },
      { metric: 'interface_drop_packets', resId: 'RES-SW-004', resType: 'Switch' },
      { metric: 'disk_io_wait', resId: 'RES-STOR-002', resType: 'Storage' },
    ],
  },
];

/** 动态阈值：模型监控时长与近7天告警数 Top 卡 */
export const DYNAMIC_MODEL_TOP_CARDS: ModelTopCard[] = [
  {
    titlePrefix: '模型监控时长',
    summary: [
      { label: '监控时长', value: '65 天' },
      { label: '启用时间', value: '2026.09.01' },
    ],
    rows: [
      { metric: 'cpu_usage_dynamic_threshold', resId: 'RES-SDN-002', resType: 'SDN' },
      { metric: 'mem_dynamic_baseline', resId: 'RES-SRV-005', resType: 'Server' },
      { metric: 'bandwidth_dynamic_wave', resId: 'RES-GW-003', resType: 'Gateway' },
    ],
  },
  {
    titlePrefix: '模型近7天告警数',
    summary: [
      { label: '告警数', value: '520' },
      { label: '告警率', value: '4 %' },
    ],
    rows: [
      { metric: 'cpu_usage_dynamic_threshold', resId: 'RES-SDN-002', resType: 'SDN' },
      { metric: 'interface_drop_packets', resId: 'RES-SW-008', resType: 'Switch' },
      { metric: 'disk_iops_dynamic', resId: 'RES-STOR-005', resType: 'Storage' },
    ],
  },
];

/** 趋势柱高百分比：按区间内单日告警最大值归一，最高柱占 88% */
export function trendBarHeightPercent(days: AnomalyTrendDay[], alert: number): number {
  const max = Math.max(...days.map((d) => d.alert), 1);
  return (alert / max) * 88;
}

/** 最新告警的检测日期（取 checkTime 最大值的日期部分），供页头推演日期推导 */
export function latestAlertDate(alerts: AnomalyAlert[]): string {
  return alerts.reduce((latest, a) => (a.checkTime > latest ? a.checkTime : latest), '').slice(0, 10);
}
