import type {
  FaultPredictionDay,
  FaultPredictAlert,
  FaultAnomalyAlert,
  FaultNmsAlert,
  FaultBubblePoint,
  FaultPerfPoint,
  FaultLogEntry,
  FaultEventEntry,
  FaultReportHeaderField,
  FaultHistoryPrediction,
  FaultLatestPrediction,
  FaultReportMainTab,
} from '../types/aiops';

// 近7日预测故障数与告警数统计 (2026-10-10 ~ 2026-10-16 近期数据)
export const DAILY_PREDICTION_STATS: FaultPredictionDay[] = [
  { date: '10.10', predictFaults: 3, totalAlerts: 1 },
  { date: '10.11', predictFaults: 6, totalAlerts: 2 },
  { date: '10.12', predictFaults: 4, totalAlerts: 1 },
  { date: '10.13', predictFaults: 3, totalAlerts: 2 },
  { date: '10.14', predictFaults: 5, totalAlerts: 8 },
  { date: '10.15', predictFaults: 4, totalAlerts: 2 },
  { date: '10.16', predictFaults: 5, totalAlerts: 7 },
];

// 1. AI故障预测告警数据 (严格按时间降序排列，近期 2026-10-16)
export const AI_PREDICT_ALERTS: FaultPredictAlert[] = [
  {
    seq: 1,
    isNew: true,
    checkTime: '2026-10-16 16:30:00',
    alarmTime: '2026-10-16 16:31:00',
    level: '严重',
    title: '网络中断故障预测',
    body: '未来1小时内，2026-10-16 16:30:00 至 2026-10-16 17:30:00，虚拟机 SN-46567 发生 网络中断 故障概率达65%；触发原因为cpu利用率异常检测告警，cpu_rate>75%|网络数据包速率异常检测告警，data_I/O_rate<35kb|异常日志级别严重，记录内容虚拟机 SN-46567 产生网管告警。未来2小时内，2026-10-16 16:30:00 至 2026-10-16 18:30:00，虚拟机 SN-46567 发生 网络中断 故障概率达75%；触发原因为未来3小时内，2026-10-16 16:30:00 至 2026-10-16 19:30:00，虚拟机 SN-46567 发生 网络中断 故障概率达85%；触发原因为...',
  },
  {
    seq: 2,
    isNew: true,
    checkTime: '2026-10-16 15:30:00',
    alarmTime: '2026-10-16 15:30:00',
    level: '致命',
    title: '存储空间不足风险预测',
    body: '虚拟机SN-8379952的存储空间在接下来的1小时内将耗尽，当前使用率已达到98%，触发告警条件为storage_usage>95%。可能导致业务中断，请立即采取措施释放存储空间。',
  },
  {
    seq: 3,
    isNew: false,
    checkTime: '2026-10-16 14:15:00',
    alarmTime: '2026-10-16 14:15:00',
    level: '一般',
    title: 'CPU使用率过高预测',
    body: '虚拟机SN-775589的CPU使用率在过去1小时内持续超过80%，触发告警条件为cpu_usage>80%。建议检查相关进程并优化资源分配。',
  },
  {
    seq: 4,
    isNew: false,
    checkTime: '2026-10-16 12:45:00',
    alarmTime: '2026-10-16 12:45:00',
    level: '严重',
    title: 'SAN存储死锁与IO排队过载预测',
    body: '预计未来2小时内SAN存储控制器阵列01将发生IO死锁，磁盘等待队列大于45个请求，读写时延陡增至180ms，触发原因为多线程文件锁定竞争。',
  },
  {
    seq: 5,
    isNew: false,
    checkTime: '2026-10-16 10:20:00',
    alarmTime: '2026-10-16 10:20:00',
    level: '重要',
    title: 'BBU电池定期自检降级风险预警',
    body: 'RAID卡BBU电池放电测试显示电容衰减超25%，未来22小时内Write-Back模式有降级为Write-Through风险，写性能预计下降60%。',
  },
  {
    seq: 6,
    isNew: false,
    checkTime: '2026-10-15 22:10:00',
    alarmTime: '2026-10-15 22:10:00',
    level: '一般',
    title: 'TCP连接池套接字泄露预警',
    body: 'JVM老年代内存占用达到89%，CLOSE_WAIT状态连接数达4,200个，预计未来4小时内引发OutOfMemoryError溢出故障。',
  },
  {
    seq: 7,
    isNew: false,
    checkTime: '2026-10-15 18:30:00',
    alarmTime: '2026-10-15 18:30:00',
    level: '重要',
    title: '日志分区容量水位暴涨预警',
    body: '/var/log 挂载分区日志写入速率异常翻倍 (12MB/s)，预计未来6小时内达到 100% 满盘阈值，引发系统级读写锁保护。',
  },
];

// 2. AI异常检测告警 (降序)
export const AI_ANOMALY_ALERTS: FaultAnomalyAlert[] = [
  {
    seq: 1,
    time: '2026-10-16 16:25:00',
    metric: '主机cpu利用率',
    val: '94.2%',
    baseline: '35.0%',
    level: '重大告警',
    title: 'CPU内核#3软中断持续100%离群',
  },
  {
    seq: 2,
    time: '2026-10-16 15:10:00',
    metric: '网络数据包丢包率',
    val: '6.42%',
    baseline: '0.01%',
    level: '高级告警',
    title: 'GE 1/1/1网卡Rx接口丢包突增',
  },
  {
    seq: 3,
    time: '2026-10-16 13:40:00',
    metric: '内存使用率',
    val: '88.5%',
    baseline: '45.0%',
    level: '中级告警',
    title: 'JVM堆外内存占用偏离包络线',
  },
  {
    seq: 4,
    time: '2026-10-16 11:15:00',
    metric: '磁盘I/O等待耗时',
    val: '48.2ms',
    baseline: '2.5ms',
    level: '高级告警',
    title: 'SATA SSD写延迟异常偏高',
  },
];

// 3. 网管中心告警 (降序)
export const NMS_ALERTS: FaultNmsAlert[] = [
  {
    seq: 1,
    time: '2026-10-16 16:30:05',
    source: '网管中心',
    level: '重大',
    title: '呼池015虚拟节点网络接口Flapping中断',
    body: '核心交换机SW-01检测到端口GE0/1状态频繁Up/Down',
  },
  {
    seq: 2,
    time: '2026-10-16 15:00:12',
    source: '网管中心',
    level: '高',
    title: 'SAN存储控制器B通道链路通信丢失',
    body: 'FC光纤通道光衰减大于15dB，冗余链路已切换',
  },
  {
    seq: 3,
    time: '2026-10-16 12:20:00',
    source: '网管中心',
    level: '中',
    title: '主机硬件风扇转速告警',
    body: '服务器01号散热风扇转速下降至1200 RPM',
  },
];

/** 近7日预测故障总数：每日预测故障数求和 */
export function sumDailyPredictFaults(days: FaultPredictionDay[]): number {
  return days.reduce((sum, d) => sum + d.predictFaults, 0);
}

/** 近7日告警总数：每日告警数求和 */
export function sumDailyAlerts(days: FaultPredictionDay[]): number {
  return days.reduce((sum, d) => sum + d.totalAlerts, 0);
}

/** AI异常检测指标数：去重后的检测指标数 */
export function countDistinctAnomalyMetrics(alerts: FaultAnomalyAlert[]): number {
  return new Set(alerts.map((a) => a.metric)).size;
}

// 故障趋势时间轴 (近期时间 2026-10-16 12:55:00 - 14:30:00)
export const BUBBLE_TIMELINE_PREDICT: FaultBubblePoint[] = [
  { time: '12:55', value: 1, size: 18, label: 'CPU异常预测' },
  { time: '13:00', value: 1, size: 24, label: '内存泄露预警' },
  { time: '13:05', value: 1, size: 30, label: '网络接口包丢失' },
  { time: '13:10', value: 1, size: 36, label: 'SAN存储死锁风险' },
  { time: '13:15', value: 1, size: 28, label: '软中断饱和' },
  { time: '13:30', value: 1, size: 20, label: 'BBU电池降级' },
  { time: '13:35', value: 1, size: 26, label: 'GC停顿预警' },
  { time: '13:40', value: 1, size: 16, label: 'TCP重传突增' },
  { time: '13:45', value: 1, size: 22, label: '磁盘队列超标' },
  { time: '13:50', value: 1, size: 28, label: '连接池逼近上限' },
  { time: '13:55', value: 1, size: 34, label: '微服务响应延迟' },
  { time: '14:00', value: 1, size: 38, label: 'CPU负载突破95%' },
  { time: '14:05', value: 1, size: 40, label: '网络拥塞风险' },
  { time: '14:20', value: 1, size: 24, label: '日志分区容量不足' },
  { time: '14:25', value: 1, size: 18, label: '线程阻塞隐患' },
  { time: '14:30', value: 1, size: 22, label: '网络中断故障预测' },
];

export const BUBBLE_TIMELINE_ANOMALY: FaultBubblePoint[] = [
  { time: '12:55', value: 1, size: 22, label: 'NMS网管告警' },
  { time: '13:00', value: 1, size: 16, label: 'AI指标离群' },
  { time: '13:05', value: 1, size: 28, label: 'CPU软中断溢出' },
  { time: '13:10', value: 1, size: 32, label: '丢包率达到6.4%' },
  { time: '13:15', value: 1, size: 36, label: '端口Down预警' },
  { time: '13:30', value: 1, size: 24, label: '内存利用率88%' },
  { time: '13:35', value: 1, size: 18, label: 'I/O读写延迟48ms' },
  { time: '13:40', value: 1, size: 22, label: '网卡Rx错包率升高' },
  { time: '13:45', value: 1, size: 26, label: '系统句柄占用92%' },
  { time: '13:50', value: 1, size: 16, label: 'SWAP交换区频繁读写' },
  { time: '13:55', value: 1, size: 30, label: '数据库响应耗时突增' },
  { time: '14:00', value: 1, size: 32, label: '网关抖动加剧' },
  { time: '14:05', value: 1, size: 38, label: '流量旁路失败' },
  { time: '14:20', value: 1, size: 22, label: '磁盘剩余空间5%' },
  { time: '14:25', value: 1, size: 20, label: '链路光衰异常' },
  { time: '14:30', value: 1, size: 18, label: '接口心跳丢包' },
];

// 性能指标时序数据 (2026-10-16 近期 12:55 ~ 14:30)
export const PERFORMANCE_METRICS_DATA: FaultPerfPoint[] = [
  { time: '12:55', cpu: 28, mem: 30, netRate: 15, ioQueue: 2, trigger: null },
  { time: '13:00', cpu: 32, mem: 34, netRate: 38, ioQueue: 5, trigger: null },
  { time: '13:05', cpu: 30, mem: 36, netRate: 62, ioQueue: 4, trigger: null },
  { time: '13:10', cpu: 28, mem: 38, netRate: 12, ioQueue: 3, trigger: null },
  { time: '13:15', cpu: 26, mem: 37, netRate: 48, ioQueue: 2, trigger: null },
  { time: '13:20', cpu: 25, mem: 28, netRate: 8, ioQueue: 1, trigger: null },
  { time: '13:25', cpu: 35, mem: 32, netRate: 12, ioQueue: 8, trigger: 52 },
  { time: '13:30', cpu: 40, mem: 82, netRate: 58, ioQueue: 0, trigger: 82, isFaultPoint: true },
  { time: '13:35', cpu: 42, mem: 68, netRate: 30, ioQueue: 2, trigger: 68, isFaultPoint: true },
  { time: '13:40', cpu: 32, mem: 42, netRate: 12, ioQueue: 1, trigger: null },
  { time: '13:45', cpu: 24, mem: 26, netRate: 8, ioQueue: 0, trigger: null },
  { time: '13:50', cpu: 20, mem: 18, netRate: 5, ioQueue: 0, trigger: null },
  { time: '13:55', cpu: 18, mem: 14, netRate: 12, ioQueue: 0, trigger: null },
  { time: '14:00', cpu: 22, mem: 12, netRate: 88, ioQueue: 3, trigger: null },
  { time: '14:05', cpu: 30, mem: 24, netRate: 64, ioQueue: 2, trigger: null },
  { time: '14:10', cpu: 22, mem: 32, netRate: 18, ioQueue: 1, trigger: null },
  { time: '14:15', cpu: 15, mem: 38, netRate: 65, ioQueue: 4, trigger: 65 },
  { time: '14:20', cpu: 12, mem: 36, netRate: 82, ioQueue: 8, trigger: null },
  { time: '14:25', cpu: 10, mem: 34, netRate: 90, ioQueue: 12, trigger: null },
  { time: '14:30', cpu: 8, mem: 32, netRate: 95, ioQueue: 15, trigger: 95, isFaultPoint: true },
];

// 日志数据 (严格降序 2026-10-16)
export const LOG_DATA: FaultLogEntry[] = [
  {
    seq: 1,
    time: '2026-10-16 16:30:00',
    category: 'System',
    service: 'kernel',
    program: 'systemd',
    level: 'ERROR',
    tag: 'net_drop',
    body: 'kernel: [198234.102] eth0: rx_dropped exceeded 1400/s threshold, softirq cpu#3 bottleneck',
  },
  {
    seq: 2,
    time: '2026-10-16 15:30:00',
    category: 'Storage',
    service: 'stor-daemon',
    program: 'stor-cli',
    level: 'CRITICAL',
    tag: 'disk_full',
    body: 'stor-daemon: /dev/sdb1 mount threshold reached 98.2%. Free capacity < 2.1GB.',
  },
  {
    seq: 3,
    time: '2026-10-16 14:15:00',
    category: 'Application',
    service: 'CRM-Core',
    program: 'java',
    level: 'WARN',
    tag: 'gc_pause',
    body: 'java[18902]: [GC (Allocation Failure) [PSYoungGen: 409600K->6210K] 820100K->412000K, 0.4210921 secs]',
  },
  {
    seq: 4,
    time: '2026-10-16 12:45:00',
    category: 'Database',
    service: 'MySQL-Cluster',
    program: 'mysqld',
    level: 'ERROR',
    tag: 'conn_overflow',
    body: 'mysqld[2210]: Aborted connection 14920 to db: "crm_db" user: "app_usr" (Got timeout reading communication packets)',
  },
  {
    seq: 5,
    time: '2026-10-16 10:20:00',
    category: 'Hardware',
    service: 'IPMI-Driver',
    program: 'ipmitool',
    level: 'WARN',
    tag: 'bbu_degraded',
    body: 'ipmitool: Sensor BBU_Battery_Status reported 0x04 (Learn Cycle In Progress, Capacity -26%)',
  },
];

// 事件数据 (严格降序 2026-10-16)
export const EVENT_DATA: FaultEventEntry[] = [
  {
    seq: 1,
    time: '2026-10-16 16:30:00',
    source: 'CRM',
    type: '漏洞升级',
    title: 'CRM核心服务安全补丁在线更新',
    content: '发布单 #PATCH-20261016-09 已对 呼池-虚拟015 完成微服务安全补丁热加载。',
  },
  {
    seq: 2,
    time: '2026-10-16 13:30:00',
    source: 'CMDB',
    type: '服务重启',
    title: '节点SWAP交换空间热清洗',
    content: '运维自动化脚本自动触发了SWAP虚拟内存热回收与缓存刷盘动作。',
  },
  {
    seq: 3,
    time: '2026-10-16 11:00:00',
    source: 'CloudPlatform',
    type: '配置变更',
    title: '呼池015带宽QoS策略调整',
    content: '流量控制引擎将虚拟节点入口带宽限制提升至 10Gbps。',
  },
  {
    seq: 4,
    time: '2026-10-15 21:15:00',
    source: 'Kubernetes',
    type: '节点扩容',
    title: 'CRM-Dispatch 弹性Pod扩容完成',
    content: '检测到业务请求高峰，自动横向扩容 4 个 Worker Pod 节点。',
  },
];

// 报告页头信息与页签配置（原写死在组件 JSX 中，现统一由数据模块维护）
export const FAULT_REPORT_DATE = '2026-10-16';
export const FAULT_REPORT_VM_IP = '220.10.51.15';
export const FAULT_REPORT_MAIN_TABS: FaultReportMainTab[] = ['告警', '性能指标', '日志', '事件'];

export const FAULT_REPORT_HEADER_FIELDS: FaultReportHeaderField[] = [
  { label: '监控时间', value: '2026-10-09 16:36 - 2026-10-16 16:36', tone: 'sky' },
  { label: '监控对象', value: '虚拟机 SN-46567', tone: 'sky' },
  { label: 'IP地址', value: FAULT_REPORT_VM_IP, tone: 'cyan' },
  { label: '业务系统', value: 'CRM', tone: 'sky' },
  { label: '操作系统', value: 'Linux 63.5.28', tone: 'plain' },
  { label: '资源池', value: '省级IT云|华北二|呼池|呼池-虚拟015', tone: 'sky' },
];

// 历史预测与最新预测汇总（原写死在汇总卡 JSX 中，现抽至数据模块，展示格式由组件推导）
export const FAULT_HISTORY_PREDICTION: FaultHistoryPrediction = {
  predictedFaults: 8,
  predictedAlerts: 8,
  avgLeadHours: 3.5,
  maxLeadHours: 5,
  minLeadHours: 1,
};

export const FAULT_LATEST_PREDICTION: FaultLatestPrediction = {
  upcomingFaults: 3,
  upcomingAlerts: 3,
  nearestTime: '2026-10-16 18:45:00',
  nearestProbability: 88,
  highProbThreshold: 80,
};

/** 超前预警时长展示：整数不带小数，非整数保留一位 */
export function formatLeadHours(hours: number): string {
  return `${Number.isInteger(hours) ? hours : hours.toFixed(1)}h`;
}

/** 气泡时间轴汇总：点数、最大气泡（风险最高）及其时间 */
export function summarizeFaultBubbles(points: FaultBubblePoint[]) {
  const largest = points.reduce<FaultBubblePoint | null>(
    (max, p) => (max === null || p.size > max.size ? p : max),
    null,
  );
  return { count: points.length, largest };
}

/** 性能时序汇总：采样点数、触发点/故障点数与四项指标峰值（均由序列推导） */
export function summarizeFaultPerf(points: FaultPerfPoint[]) {
  const peak = (key: 'cpu' | 'mem' | 'netRate' | 'ioQueue') =>
    points.reduce((max, p) => Math.max(max, p[key]), 0);
  return {
    pointCount: points.length,
    triggerCount: points.filter((p) => p.trigger !== null).length,
    faultPointCount: points.filter((p) => p.isFaultPoint).length,
    cpuPeak: peak('cpu'),
    memPeak: peak('mem'),
    netPeak: peak('netRate'),
    ioPeak: peak('ioQueue'),
    firstTime: points[0]?.time ?? '',
    lastTime: points[points.length - 1]?.time ?? '',
  };
}

/** 按字段取值构建带计数的筛选选项（保持首次出现顺序） */
export function buildFaultFilterOptions<T>(rows: T[], pick: (row: T) => string) {
  const counts = new Map<string, number>();
  rows.forEach((row) => counts.set(pick(row), (counts.get(pick(row)) ?? 0) + 1));
  return Array.from(counts, ([value, count]) => ({ value, count }));
}

/** 日志两条件真实过滤：重要级别 + 服务/程序/标签/正文关键字 */
export function filterFaultLogs(logs: FaultLogEntry[], level: string, keyword: string): FaultLogEntry[] {
  const kw = keyword.trim().toLowerCase();
  return logs.filter((row) => {
    if (level !== '全部' && row.level !== level) return false;
    if (!kw) return true;
    return [row.category, row.service, row.program, row.tag, row.body]
      .some((field) => field.toLowerCase().includes(kw));
  });
}

/** 事件两条件真实过滤：事件类型 + 来源/标题/内容关键字 */
export function filterFaultEvents(events: FaultEventEntry[], type: string, keyword: string): FaultEventEntry[] {
  const kw = keyword.trim().toLowerCase();
  return events.filter((row) => {
    if (type !== '全部' && row.type !== type) return false;
    if (!kw) return true;
    return [row.source, row.title, row.content]
      .some((field) => field.toLowerCase().includes(kw));
  });
}
