import type { FaultPredFilters, FaultPredItem } from '../types/aiops';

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
  exactQuery: '',
};

/** 下拉选项由列表实际取值去重推导，首项固定为「全部」 */
export const faultPredOptions = (
  list: FaultPredItem[],
  key: keyof Omit<FaultPredFilters, 'exactQuery'>,
): string[] => ['全部', ...Array.from(new Set(list.map((item) => item[key]))) ];

/** 六项下拉与精确查询（序列号/IP/设备名称/告警标题）真实过滤 */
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
