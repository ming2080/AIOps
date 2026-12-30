import type {
  ModelBoardConfig,
  ModelBoardFilter,
  ModelBoardFilterOption,
  ModelBoardItem,
  ModelBoardSummary,
  ModelDataType,
  ModelTrainStatus,
} from '../types/aiops';

// 模型看板：纳管模型列表（原内联于 ModelBoardView.tsx，现抽到数据层）
// 左侧总览两组统计均由本列表推导，不再手写：
// - 数据类型：时间序列 20 项 / 表格数据 6 项 / 日志 2 项 / 告警 2 项（合计 30 项）
// - 训练历史：训练成功 22 / 训练失败 2 / 训练中 4 / 已禁用 1 / 待发布 1（合计 30 项）
// 改动模型数据时只需改本文件，两组统计随之联动，显示数字保持不变。
export const INITIAL_MODELS: ModelBoardItem[] = [
  // 1 ~ 10: 单指标异常检测
  {
    id: 'm-1',
    name: 'CPU利用率',
    type: '单指标异常检测',
    currentValue: '61%',
    aiConclusion: '异常',
    totalAlerts: '3155',
    aiScore: '0.77',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 19:12:23',
    lastTrainTime: '2026-11-05 13:15:30',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-2',
    name: '近15分钟平均CPU利用率',
    type: '单指标异常检测',
    currentValue: '58.4%',
    aiConclusion: '正常',
    totalAlerts: '1240',
    aiScore: '0.85',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 18:22:10',
    lastTrainTime: '2026-11-05 13:15:30',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-3',
    name: '磁盘I/O使用率 (sda)',
    type: '单指标异常检测',
    currentValue: '84.2%',
    aiConclusion: '异常',
    totalAlerts: '2680',
    aiScore: '0.92',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 18:45:12',
    lastTrainTime: '2026-11-06 11:20:00',
    dataType: '时间序列',
    trainStatus: '训练中',
  },
  {
    id: 'm-4',
    name: '网卡接收丢包数 (eth0)',
    type: '单指标异常检测',
    currentValue: '142包/s',
    aiConclusion: '异常',
    totalAlerts: '1890',
    aiScore: '0.81',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 17:15:00',
    lastTrainTime: '2026-11-07 14:00:00',
    dataType: '表格数据',
    trainStatus: '训练失败',
  },
  {
    id: 'm-5',
    name: 'TCP活跃连接数 (Active Connections)',
    type: '单指标异常检测',
    currentValue: '8520',
    aiConclusion: '正常',
    totalAlerts: '954',
    aiScore: '0.88',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-10 20:10:05',
    lastTrainTime: '2026-11-08 09:30:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-6',
    name: '系统上下文切换频率 (Context Switch)',
    type: '单指标异常检测',
    currentValue: '45,210/s',
    aiConclusion: '正常',
    totalAlerts: '620',
    aiScore: '0.90',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-09 15:40:22',
    lastTrainTime: '2026-11-08 16:45:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-7',
    name: '内存活跃页占用率 (Active Pages)',
    type: '单指标异常检测',
    currentValue: '72.6%',
    aiConclusion: '正常',
    totalAlerts: '1120',
    aiScore: '0.86',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 11:05:40',
    lastTrainTime: '2026-11-09 10:15:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-8',
    name: '网卡发送丢包率 (Tx Dropped)',
    type: '单指标异常检测',
    currentValue: '0.04%',
    aiConclusion: '正常',
    totalAlerts: '430',
    aiScore: '0.94',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-08 18:30:11',
    lastTrainTime: '2026-11-09 15:20:00',
    dataType: '表格数据',
    trainStatus: '训练成功',
  },
  {
    id: 'm-9',
    name: '交换分区使用率 (Swap Usage)',
    type: '单指标异常检测',
    currentValue: '12.8%',
    aiConclusion: '正常',
    totalAlerts: '310',
    aiScore: '0.89',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-07 09:12:35',
    lastTrainTime: '2026-11-10 14:10:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-10',
    name: '进程句柄打开数 (File Descriptors)',
    type: '单指标异常检测',
    currentValue: '28,450',
    aiConclusion: '异常',
    totalAlerts: '2150',
    aiScore: '0.79',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 16:20:45',
    lastTrainTime: '2026-11-10 18:30:00',
    dataType: '时间序列',
    trainStatus: '训练失败',
  },

  // 11 ~ 18: 动态阈值
  {
    id: 'm-11',
    name: '近5分钟平均CPU利用率',
    type: '动态阈值',
    isDisabled: true,
    currentValue: '--',
    upperLimit: '--',
    lowerLimit: '--',
    totalAlerts: '--',
    aiScore: '0.77',
    lastCheckTime: '--',
    lastAlertTime: '--',
    lastTrainTime: '2026-11-05 13:15:30',
    dataType: '表格数据',
    trainStatus: '已禁用',
  },
  {
    id: 'm-12',
    name: '接口接收丢包数 (sub_resname)',
    type: '动态阈值',
    currentValue: '61%',
    upperLimit: '59%',
    lowerLimit: '13%',
    totalAlerts: '3155',
    aiScore: '0.77',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 19:12:23',
    lastTrainTime: '2026-11-05 13:15:30',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-13',
    name: '微服务网关HTTP响应延迟动态基线',
    type: '动态阈值',
    currentValue: '128ms',
    upperLimit: '150ms',
    lowerLimit: '30ms',
    totalAlerts: '1420',
    aiScore: '0.88',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 17:40:15',
    lastTrainTime: '2026-11-07 10:20:00',
    dataType: '时间序列',
    trainStatus: '训练中',
  },
  {
    id: 'm-14',
    name: '数据库活跃连接数动态包络',
    type: '动态阈值',
    currentValue: '340',
    upperLimit: '420',
    lowerLimit: '80',
    totalAlerts: '890',
    aiScore: '0.91',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-10 16:55:00',
    lastTrainTime: '2026-11-08 11:30:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-15',
    name: 'JVM老年代堆内存占用动态阈值',
    type: '动态阈值',
    currentValue: '76.5%',
    upperLimit: '85.0%',
    lowerLimit: '25.0%',
    totalAlerts: '1640',
    aiScore: '0.86',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 15:10:20',
    lastTrainTime: '2026-11-09 13:45:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-16',
    name: '存储卷读写响应延迟 (Latency)',
    type: '动态阈值',
    currentValue: '4.8ms',
    upperLimit: '8.0ms',
    lowerLimit: '0.5ms',
    totalAlerts: '760',
    aiScore: '0.93',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-09 14:22:18',
    lastTrainTime: '2026-11-10 09:15:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-17',
    name: '接口发送队列长度 (Tx Queue)',
    type: '动态阈值',
    currentValue: '35',
    upperLimit: '50',
    lowerLimit: '0',
    totalAlerts: '510',
    aiScore: '0.89',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-08 11:04:30',
    lastTrainTime: '2026-11-11 15:30:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-18',
    name: '消息队列消费积压数动态包络',
    type: '动态阈值',
    currentValue: '124条',
    upperLimit: '500条',
    lowerLimit: '0条',
    totalAlerts: '980',
    aiScore: '0.87',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 18:35:42',
    lastTrainTime: '2026-11-10 10:20:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },

  // 19 ~ 25: 回归预测
  {
    id: 'm-19',
    name: '内存利用率',
    type: '回归预测',
    currentValue: '61%',
    upperLimit: '59%',
    lowerLimit: '13%',
    totalAlerts: '3155',
    aiScore: '0.77',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 19:12:23',
    lastTrainTime: '2026-11-05 13:15:30',
    dataType: '时间序列',
    trainStatus: '训练中',
  },
  {
    id: 'm-20',
    name: '接口接收速率 (sub_resname)',
    type: '回归预测',
    currentValue: '61%',
    upperLimit: '59%',
    lowerLimit: '13%',
    totalAlerts: '3155',
    aiScore: '0.77',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 19:12:23',
    lastTrainTime: '2026-11-05 13:15:30',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-21',
    name: '磁盘存储空间耗尽时间预测 (Days to Full)',
    type: '回归预测',
    currentValue: '28天',
    upperLimit: '90天',
    lowerLimit: '7天',
    totalAlerts: '1840',
    aiScore: '0.91',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 14:10:00',
    lastTrainTime: '2026-11-08 17:30:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-22',
    name: '出口带宽峰值容量预测 (Egress Bandwidth)',
    type: '回归预测',
    currentValue: '8.4Gbps',
    upperLimit: '9.2Gbps',
    lowerLimit: '2.0Gbps',
    totalAlerts: '2100',
    aiScore: '0.89',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 11:25:00',
    lastTrainTime: '2026-11-09 11:45:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-23',
    name: 'CPU温度与散热负荷预测 (Temperature)',
    type: '回归预测',
    currentValue: '68°C',
    upperLimit: '75°C',
    lowerLimit: '40°C',
    totalAlerts: '1290',
    aiScore: '0.85',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-10 12:40:00',
    lastTrainTime: '2026-11-10 16:10:00',
    dataType: '时间序列',
    trainStatus: '训练成功',
  },
  {
    id: 'm-24',
    name: '日志盘写入吞吐预测 (Log IOPS Trend)',
    type: '回归预测',
    currentValue: '1,450 IOPS',
    upperLimit: '2,200 IOPS',
    lowerLimit: '300 IOPS',
    totalAlerts: '1620',
    aiScore: '0.90',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 08:50:00',
    lastTrainTime: '2026-11-11 13:20:00',
    dataType: '表格数据',
    trainStatus: '训练成功',
  },
  {
    id: 'm-25',
    name: 'GPU算力集群显存分配预测 (VRAM Allocation)',
    type: '回归预测',
    currentValue: '21.4GB',
    upperLimit: '23.0GB',
    lowerLimit: '4.0GB',
    totalAlerts: '1980',
    aiScore: '0.93',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 14:15:30',
    lastTrainTime: '2026-11-10 14:40:00',
    dataType: '表格数据',
    trainStatus: '待发布',
  },

  // 26 ~ 30: 多指标异常检测
  {
    id: 'm-26',
    name: 'CPU利用率，内存利用率',
    type: '多指标异常检测',
    currentValue: '61%, 74%',
    aiConclusion: '正常',
    totalAlerts: '3155',
    aiScore: '0.77',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 19:12:23',
    lastTrainTime: '2026-11-05 13:15:30',
    dataType: '表格数据',
    trainStatus: '训练成功',
  },
  {
    id: 'm-27',
    name: '网络丢包率，重传率，往返时延 (RTT)',
    type: '多指标异常检测',
    currentValue: '1.2%, 0.8%, 42ms',
    aiConclusion: '异常',
    totalAlerts: '2410',
    aiScore: '0.88',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 18:12:00',
    lastTrainTime: '2026-11-07 15:50:00',
    dataType: '日志',
    trainStatus: '训练中',
  },
  {
    id: 'm-28',
    name: '磁盘读写延迟，IOPS，I/O队列深度',
    type: '多指标异常检测',
    currentValue: '6.2ms, 1850, 14',
    aiConclusion: '正常',
    totalAlerts: '1360',
    aiScore: '0.91',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-10 17:35:10',
    lastTrainTime: '2026-11-09 10:30:00',
    dataType: '日志',
    trainStatus: '训练成功',
  },
  {
    id: 'm-29',
    name: '数据库连接数，慢SQL耗时，行锁等待数',
    type: '多指标异常检测',
    currentValue: '380, 1.4s, 8',
    aiConclusion: '异常',
    totalAlerts: '2890',
    aiScore: '0.84',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 17:45:20',
    lastTrainTime: '2026-11-11 11:25:00',
    dataType: '告警',
    trainStatus: '训练成功',
  },
  {
    id: 'm-30',
    name: '微服务响应时间，调用错误率，吞吐量',
    type: '多指标异常检测',
    currentValue: '85ms, 0.02%, 4800QPS',
    aiConclusion: '正常',
    totalAlerts: '1750',
    aiScore: '0.92',
    lastCheckTime: '2026-11-11 19:12:23',
    lastAlertTime: '2026-11-11 12:10:05',
    lastTrainTime: '2026-11-10 16:00:00',
    dataType: '告警',
    trainStatus: '训练成功',
  },
];

/** 按数据类型统计模型数，供左侧总览「数据类型」四项使用 */
export function countModelsByDataType(
  models: ReadonlyArray<ModelBoardItem>,
  dataType: ModelDataType,
): number {
  return models.filter((m) => m.dataType === dataType).length;
}

/** 按训练状态统计模型数，供左侧总览「模型训练历史」五项使用 */
export function countModelsByTrainStatus(
  models: ReadonlyArray<ModelBoardItem>,
  trainStatus: ModelTrainStatus,
): number {
  return models.filter((m) => m.trainStatus === trainStatus).length;
}

/** 模型看板：页面默认值、文案与总览分组配置（原内联于视图，现抽到数据层） */
export const MODEL_BOARD_CONFIG: ModelBoardConfig = {
  title: '模型看板',
  backLabel: '返回上一页',
  overviewTitle: '纳管模型总览',
  boardTitle: '纳管模型看板',
  statTimeLabel: '统计时间:',
  statTime: '2026-11-08 19:16 - 2026-11-11 19:16',
  targetLabel: '纳管对象:',
  mgmtIpLabel: '管理IP地址:',
  bizIpLabel: '业务IP地址:',
  managedLabel: '已纳管模型',
  defaultSn: 'SN-46567',
  defaultMgmtIp: '220.10.51.15',
  defaultBizIp: '220.10.51.80',
  pageSize: 10,
  allTypeLabel: '全部类型',
  allStatusLabel: '全部状态',
  allConclusionLabel: '全部结论',
  typeFilterLabel: '模型问题类型:',
  statusFilterLabel: '训练状态:',
  conclusionFilterLabel: 'AI结论:',
  keywordLabel: '模型名称:',
  keywordPlaceholder: '输入名称关键字',
  emptyText: '没有符合筛选条件的模型，请调整筛选条件后重试。',
  detailNote: '📊 AI 推理算法已根据过去 30 天时序特征建立概率包络区，当前离群概率符合 99.2% 置信度分布。',
  kpiCards: [
    { label: '已检测告警数量', value: '13568' },
    { label: '重大告警占比', value: '18%' },
    { label: '高级告警占比', value: '18%' },
  ],
  dataTypeTitle: '数据类型',
  dataTypeRows: [
    { label: '时间序列', icon: 'clock', countBy: 'dataType', keys: ['时间序列'] },
    { label: '表格数据', icon: 'table', countBy: 'dataType', keys: ['表格数据'] },
    { label: '日志', icon: 'file', countBy: 'dataType', keys: ['日志'] },
    { label: '告警', icon: 'bell', countBy: 'dataType', keys: ['告警'] },
  ],
  scenarioTitle: '问题场景',
  scenarioRows: [
    { label: '异常检测', icon: 'search', countBy: 'type', keys: ['单指标异常检测', '多指标异常检测'] },
    { label: '动态阈值', icon: 'activity', countBy: 'type', keys: ['动态阈值'] },
    { label: '回归/预测', icon: 'trend', countBy: 'type', keys: ['回归预测'] },
  ],
  trainTitle: '模型训练历史',
  trainRows: [
    { label: '训练成功', icon: 'none', countBy: 'trainStatus', keys: ['训练成功'], valueClass: 'text-emerald-400' },
    { label: '训练失败', icon: 'none', countBy: 'trainStatus', keys: ['训练失败'], valueClass: 'text-rose-400', underline: true },
    { label: '训练中', icon: 'none', countBy: 'trainStatus', keys: ['训练中'], valueClass: 'text-cyan-300', underline: true },
    { label: '已禁用', icon: 'none', countBy: 'trainStatus', keys: ['已禁用'], valueClass: 'text-slate-200', underline: true },
    { label: '待发布', icon: 'none', countBy: 'trainStatus', keys: ['待发布'], valueClass: 'text-slate-200', underline: true },
  ],
};

/** 按总览行配置计数：数据类型 / 模型类型（多类合并）/ 训练状态 */
export function countModelsByOverviewRow(
  models: ReadonlyArray<ModelBoardItem>,
  row: ModelBoardConfig['dataTypeRows'][number],
): number {
  return models.filter((m) => {
    if (row.countBy === 'dataType') return row.keys.includes(m.dataType);
    if (row.countBy === 'trainStatus') return row.keys.includes(m.trainStatus);
    return row.keys.includes(m.type);
  }).length;
}

function buildOptions(
  models: ReadonlyArray<ModelBoardItem>,
  pick: (m: ModelBoardItem) => string | undefined,
): ModelBoardFilterOption[] {
  const counts = new Map<string, number>();
  models.forEach((m) => {
    const value = pick(m);
    if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
  });
  return [...counts.entries()].map(([value, count]) => ({ value, count }));
}

/** 筛选选项由模型数据实际取值推导并带计数，不再写死 */
export function buildModelBoardFilterOptions(models: ReadonlyArray<ModelBoardItem>) {
  return {
    types: buildOptions(models, (m) => m.type),
    trainStatuses: buildOptions(models, (m) => m.trainStatus),
    conclusions: buildOptions(models, (m) => m.aiConclusion),
  };
}

/** 四条件真实过滤：问题类型 / 训练状态 / AI 结论 / 名称关键字 */
export function filterModelBoardModels(
  models: ReadonlyArray<ModelBoardItem>,
  filter: ModelBoardFilter,
): ModelBoardItem[] {
  const keyword = filter.keyword.trim().toLowerCase();
  return models.filter((m) => {
    if (filter.type !== MODEL_BOARD_CONFIG.allTypeLabel && m.type !== filter.type) return false;
    if (filter.trainStatus !== MODEL_BOARD_CONFIG.allStatusLabel && m.trainStatus !== filter.trainStatus) return false;
    if (filter.conclusion !== MODEL_BOARD_CONFIG.allConclusionLabel && m.aiConclusion !== filter.conclusion) return false;
    if (keyword && !m.name.toLowerCase().includes(keyword)) return false;
    return true;
  });
}

/** 筛选后汇总：告警合计、Score 均值、异常/停用/训练成功、最多类型、最新告警 */
export function summarizeModelBoardModels(
  models: ReadonlyArray<ModelBoardItem>,
): ModelBoardSummary {
  const totalAlerts = models.reduce((sum, m) => {
    const n = Number.parseInt(m.totalAlerts.replace(/,/g, ''), 10);
    return Number.isNaN(n) ? sum : sum + n;
  }, 0);
  const scores = models
    .map((m) => Number.parseFloat(m.aiScore))
    .filter((n) => !Number.isNaN(n));
  const trainSuccessCount = countModelsByTrainStatus(models, '训练成功');
  const typeOptions = buildOptions(models, (m) => m.type).sort((a, b) => b.count - a.count);
  const alertTimes = models.map((m) => m.lastAlertTime).filter((t) => t !== '--').sort();
  return {
    total: models.length,
    totalAlerts,
    avgAiScore: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null,
    abnormalCount: models.filter((m) => m.aiConclusion === '异常').length,
    disabledCount: models.filter((m) => m.isDisabled).length,
    trainSuccessCount,
    trainSuccessRate: models.length ? (trainSuccessCount / models.length) * 100 : null,
    topType: typeOptions[0]?.value ?? null,
    topTypeCount: typeOptions[0]?.count ?? 0,
    latestAlertTime: alertTimes[alertTimes.length - 1] ?? null,
  };
}
