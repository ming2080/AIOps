import type {
  GeneralAlarmConfigItem,
  GeneralAlarmScopeField,
  GeneralAlarmStatus,
  GeneralAlarmSummary,
} from '../types/aiops';

/** 通用告警配置分页：每页条数固定，总记录数与总页数由筛选后列表长度推导 */
export const GENERAL_ALARM_PAGE_SIZE = 10;

/** 通用告警配置状态选项（筛选下拉、列表徽标与新增表单共用同一口径） */
export const GENERAL_ALARM_STATUS_OPTIONS: GeneralAlarmStatus[] = ['已启用', '待启用'];

export type GeneralAlarmStatusFilter = GeneralAlarmStatus | 'ALL';

/** 四级告警范围字段：表头、单元格配色与新增表单标签共用同一份配置 */
export const GENERAL_ALARM_SCOPE_FIELDS: GeneralAlarmScopeField[] = [
  { key: 'lowScope', label: '低级告警范围', textClass: 'text-sky-300' },
  { key: 'midScope', label: '中级告警范围', textClass: 'text-yellow-300' },
  { key: 'highScope', label: '高级告警范围', textClass: 'text-amber-300' },
  { key: 'majorScope', label: '重大告警范围', textClass: 'text-rose-300' },
];

/** 新增配置表单默认值（四级范围、初始状态与创建时间共用一份） */
export const GENERAL_ALARM_FORM_DEFAULTS = {
  lowScope: '70%',
  midScope: '80%',
  highScope: '90%',
  majorScope: '95%',
  status: '已启用' as GeneralAlarmStatus,
  createTime: '2026-10-16 15:00:00',
};

export const INITIAL_GENERAL_CONFIGS: GeneralAlarmConfigItem[] = [
  {
    id: 1,
    name: '高密度服务器_CPU温度离群检测',
    createTime: '2026-10-16 15:20:00',
    lowScope: '72°C',
    midScope: '82°C',
    highScope: '90°C',
    majorScope: '98°C',
    status: '已启用',
  },
  {
    id: 2,
    name: '核心存储阵列_IOPS抖动阈值预警',
    createTime: '2026-10-16 14:45:00',
    lowScope: '+15%',
    midScope: '+30%',
    highScope: '+50%',
    majorScope: '+80%',
    status: '已启用',
  },
  {
    id: 3,
    name: 'GPU算力节点_显存利用率异常检测',
    createTime: '2026-10-16 14:10:00',
    lowScope: '80%',
    midScope: '88%',
    highScope: '94%',
    majorScope: '99%',
    status: '已启用',
  },
  {
    id: 4,
    name: 'IDC机房水冷系统_流量陡降监测',
    createTime: '2026-10-16 13:30:00',
    lowScope: '<18 L/min',
    midScope: '<15 L/min',
    highScope: '<11 L/min',
    majorScope: '<7 L/min',
    status: '已启用',
  },
  {
    id: 5,
    name: '5G边缘网关_丢包率升高告警',
    createTime: '2026-10-16 12:50:00',
    lowScope: '>1.5%',
    midScope: '>3.0%',
    highScope: '>5.0%',
    majorScope: '>10.0%',
    status: '待启用',
  },
  {
    id: 6,
    name: '核心交换机_端口吞吐量偏低分析',
    createTime: '2026-10-16 11:40:00',
    lowScope: '<20 Gbps',
    midScope: '<15 Gbps',
    highScope: '<10 Gbps',
    majorScope: '<5 Gbps',
    status: '已启用',
  },
  {
    id: 7,
    name: 'AI推理加速卡_功耗激增安全监控',
    createTime: '2026-10-16 10:15:00',
    lowScope: '280W',
    midScope: '320W',
    highScope: '360W',
    majorScope: '400W',
    status: '待启用',
  },
  {
    id: 8,
    name: '工业机器人关节_扭矩震荡告警',
    createTime: '2026-10-15 17:05:00',
    lowScope: '45 N·m',
    midScope: '60 N·m',
    highScope: '75 N·m',
    majorScope: '90 N·m',
    status: '已启用',
  },
  {
    id: 9,
    name: '高压变电站_绝缘气体压力监测',
    createTime: '2026-10-15 15:25:00',
    lowScope: '<5.8 bar',
    midScope: '<5.2 bar',
    highScope: '<4.6 bar',
    majorScope: '<4.0 bar',
    status: '已启用',
  },
  {
    id: 10,
    name: '分布式数据库_响应时延突增预警',
    createTime: '2026-10-15 11:10:00',
    lowScope: '>35ms',
    midScope: '>80ms',
    highScope: '>150ms',
    majorScope: '>300ms',
    status: '待启用',
  },
];

/** 配置名称关键字与状态两条件组合过滤，状态为 ALL 时不限制状态 */
export const filterGeneralAlarmConfigs = (
  configs: GeneralAlarmConfigItem[],
  keyword: string,
  statusFilter: GeneralAlarmStatusFilter,
): GeneralAlarmConfigItem[] => {
  const q = keyword.trim().toLowerCase();
  return configs.filter((item) => {
    const matchesKeyword = !q || item.name.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
    return matchesKeyword && matchesStatus;
  });
};

/** 通用告警配置汇总：总数、启用/待启用数、启用率与最近创建时间全部由列表推导 */
export const summarizeGeneralAlarmConfigs = (
  configs: GeneralAlarmConfigItem[],
): GeneralAlarmSummary => {
  const enabled = configs.filter((item) => item.status === '已启用').length;
  return {
    total: configs.length,
    enabled,
    pending: configs.length - enabled,
    enabledRate: configs.length ? Math.round((enabled / configs.length) * 1000) / 10 : 0,
    latestCreateTime: configs.length
      ? configs.reduce((latest, item) => (item.createTime > latest ? item.createTime : latest), configs[0].createTime)
      : null,
  };
};
