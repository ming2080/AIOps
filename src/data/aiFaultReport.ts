import type {
  FaultPredictionDay,
  FaultPredictAlert,
  FaultAnomalyAlert,
  FaultNmsAlert,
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
