import type {
  FaultPredFilterKey,
  FaultPredFilters,
  FaultPredItem,
  FaultPredOption,
  FaultPredPageConfig,
  FaultPredSummary,
} from '../types/aiops';

/** 智能预测：子页签导航 */
export const SMART_PRED_SUB_NAVS = [
  { id: 'fault_prediction', label: '故障预测' },
  { id: 'ai_fault_report', label: 'AI故障预测报告' },
  { id: 'perf_metric_prediction', label: '性能指标预测' },
  { id: 'single_metric_pred_report', label: '单指标预测报告' },
  { id: 'overall_metric_pred_report', label: '指标整体预测报告' },
];

/** 智能预测-故障预测：预测对象类别 */
export const FAULT_PRED_TARGET_CATEGORIES = ['业务', '服务', '设备'] as const;

/** 智能预测-故障预测：筛选默认值（初始值与重置共用） */
export const FAULT_PRED_FILTER_DEFAULTS: FaultPredFilters = {
  regionCategory: '全部',
  regionCenter: '全部',
  resourcePool: '全部',
  pod: '全部',
  vendor: '全部',
  bizSystem: '全部',
  status: '全部',
  alarmLevel: '全部',
  exactQuery: '',
};


/** 智能预测-故障预测：页面默认值与文案配置 */
export const FAULT_PRED_PAGE_CONFIG: FaultPredPageConfig = {
  defaultTargetCategory: '设备',
  pageSize: 10,
  defaultSelectedIds: ['sn-190001'],
  emptyText: '无符合筛选条件的预测对象',
};

/** 智能预测-故障预测：八项下拉筛选字段定义（顺序即页面展示顺序） */
export const FAULT_PRED_FILTER_FIELDS: { key: FaultPredFilterKey; label: string }[] = [
  { key: 'regionCategory', label: '区域分类' },
  { key: 'regionCenter', label: '区域中心' },
  { key: 'resourcePool', label: '资源池' },
  { key: 'pod', label: 'POD' },
  { key: 'vendor', label: '设备厂家' },
  { key: 'bizSystem', label: '业务系统' },
  { key: 'status', label: '监控状态' },
  { key: 'alarmLevel', label: '告警级别' },
];

/** 下拉选项由列表实际取值去重推导，首项固定为「全部」 */
export const faultPredOptions = (
  list: FaultPredItem[],
  key: keyof Omit<FaultPredFilters, 'exactQuery'>,
): string[] => ['全部', ...Array.from(new Set(list.map((item) => item[key]))) ];

/** 下拉选项带计数：首项「全部」为列表总数，其余为各实际取值的条数 */
export const faultPredOptionsWithCount = (
  list: FaultPredItem[],
  key: FaultPredFilterKey,
): FaultPredOption[] => [
  { value: '全部', count: list.length },
  ...Array.from(new Set(list.map((item) => item[key]))).map((value) => ({
    value,
    count: list.filter((item) => item[key] === value).length,
  })),
];

/** 八项下拉与精确查询（序列号/IP/设备名称/告警标题）真实过滤 */
export const filterFaultPredList = (
  list: FaultPredItem[],
  filters: FaultPredFilters,
): FaultPredItem[] => {
  const keyword = filters.exactQuery.trim().toLowerCase();
  return list.filter((item) => {
    const matchesSelect = (
      ['regionCategory', 'regionCenter', 'resourcePool', 'pod', 'vendor', 'bizSystem'] as const
    ).every((key) => filters[key] === '全部' || item[key] === filters[key]);
    const matchesKeyword =
      !keyword ||
      [item.sn, item.ip, item.deviceName, item.alarmTitle].some((value) =>
        value.toLowerCase().includes(keyword),
      );
    return matchesSelect && matchesKeyword;
  });
};

const mostCommonFaultPredValue = (values: string[]): string => {
  if (values.length === 0) return '—';
  const counts = new Map<string, number>();
  values.forEach((value) => counts.set(value, (counts.get(value) ?? 0) + 1));
  const [value, count] = Array.from(counts.entries()).sort((a, b) => b[1] - a[1])[0];
  return `${value}（${count}）`;
};

/** 筛选后汇总：监控状态、告警级别分布、去重数与告警时间范围全部由筛选后列表推导 */
export const summarizeFaultPred = (
  list: FaultPredItem[],
  selectedIds: string[],
): FaultPredSummary => {
  const monitoring = list.filter((item) => item.status === '监控中').length;
  const alarmTimes = list.map((item) => item.alarmTime).sort();
  const levels = Array.from(new Set(list.map((item) => item.alarmLevel)));
  return {
    total: list.length,
    monitoring,
    stopped: list.length - monitoring,
    monitoringRate: list.length ? `${((monitoring / list.length) * 100).toFixed(1)}%` : '—',
    majorOrHigh: list.filter((item) => item.alarmLevel === '重大' || item.alarmLevel === '高').length,
    levelDistribution: levels.length
      ? levels.map((level) => `${level} ${list.filter((item) => item.alarmLevel === level).length}`).join(' / ')
      : '—',
    distinctPods: new Set(list.map((item) => item.pod)).size,
    distinctVendors: new Set(list.map((item) => item.vendor)).size,
    distinctBizSystems: new Set(list.map((item) => item.bizSystem)).size,
    topVendor: mostCommonFaultPredValue(list.map((item) => item.vendor)),
    selectedInFiltered: list.filter((item) => selectedIds.includes(item.sn)).length,
    earliestAlarmTime: alarmTimes[0] ?? '—',
    latestAlarmTime: alarmTimes[alarmTimes.length - 1] ?? '—',
  };
};
