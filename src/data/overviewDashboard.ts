import type {
  ClassifiedTrendPoint,
  ModelCategoryItem,
  OverviewKpiConfig,
  OverviewMetricOption,
  OverviewPredictionTab,
  OverviewResourceColumn,
  OverviewTrendSeries,
  ResourceMonitorCard,
  Top5AlertItem,
  TrendPredictionItem,
} from '../types/aiops';

/**
 * 首页看板配置与汇总：KPI 图标/有利方向、预测页签、Top5 指标折算、
 * 趋势系列、资源指标列统一在此维护，各卡片只负责渲染。
 * 汇总数字全部由传入数据推导，不再在组件里手写。
 */

/** KPI 图标与有利方向：纳管/模型/收敛率以上升为有利，告警数与定位时长以下降为有利 */
export const OVERVIEW_KPI_CONFIG: Record<string, OverviewKpiConfig> = {
  'kpi-1': { icon: 'server', favorableDirection: 'up' },
  'kpi-2': { icon: 'cpu', favorableDirection: 'up' },
  'kpi-3': { icon: 'alert', favorableDirection: 'down' },
  'kpi-4': { icon: 'shield', favorableDirection: 'up' },
  'kpi-5': { icon: 'clock', favorableDirection: 'down' },
};

export const OVERVIEW_KPI_FALLBACK: OverviewKpiConfig = {
  icon: 'server',
  favorableDirection: 'up',
};

/** 趋势预测类型页签 */
export const OVERVIEW_PREDICTION_TABS: OverviewPredictionTab[] = [
  { id: 'fault', label: '网络故障预测' },
  { id: 'capacity', label: '网络容量预测' },
  { id: 'performance', label: '网络性能预测' },
];

/** 风险值达到该阈值视为高风险（条形与数字转警示色） */
export const OVERVIEW_HIGH_RISK_THRESHOLD = 80;

/** Top5 指标选项：以 CPU 利用率为基准，其余指标按系数折算告警数 */
export const OVERVIEW_TOP5_METRICS: OverviewMetricOption[] = [
  { label: 'CPU利用率', factor: 1 },
  { label: '内存利用率', factor: 0.85 },
  { label: '带宽利用率', factor: 0.65 },
];

/** Top5 柱体配色：前两名高亮，其余弱化 */
export const OVERVIEW_TOP5_BAR_COLORS = ['#38BDF8', '#818CF8'];
export const OVERVIEW_TOP5_BAR_FALLBACK_COLOR = '#334155';

/** 分类模型告警趋势的两个系列 */
export const OVERVIEW_TREND_SERIES: OverviewTrendSeries[] = [
  {
    key: 'anomalyAlerts',
    label: '异常检测模型告警',
    color: '#F59E0B',
    gradientId: 'colorAnomaly',
    dotClass: 'bg-amber-400',
    textClass: 'text-amber-400',
  },
  {
    key: 'regressionAlerts',
    label: '回归预测模型告警',
    color: '#F43F5E',
    gradientId: 'colorRegression',
    dotClass: 'bg-rose-500',
    textClass: 'text-rose-400',
  },
];

/** 监控资源卡片的指标列 */
export const OVERVIEW_RESOURCE_COLUMNS: OverviewResourceColumn[] = [
  { key: 'singleMetricCount', label: '单一指标', valueClass: 'text-cyan-400' },
  { key: 'modelCount', label: '模型数', valueClass: 'text-indigo-400' },
  { key: 'managedDevicesCount', label: '纳管设备', valueClass: 'text-emerald-400' },
];

/** 监控资源状态文案 */
export const OVERVIEW_RESOURCE_STATUS: Record<
  ResourceMonitorCard['status'],
  { label: string; badgeClass: string }
> = {
  nominal: { label: '正常', badgeClass: 'text-emerald-400 border-emerald-800 bg-emerald-950/60' },
  warning: { label: '告警', badgeClass: 'text-amber-300 border-amber-800 bg-amber-950/60' },
  critical: { label: '严重', badgeClass: 'text-rose-300 border-rose-800 bg-rose-950/60' },
};

/** 启用模型分类汇总：总数、逐类占比与占比最高的一类 */
export function summarizeModelCategories(categories: ModelCategoryItem[]) {
  const total = categories.reduce((sum, cat) => sum + cat.count, 0);
  const withShare = categories.map((cat) => ({
    ...cat,
    percentage: total > 0 ? (cat.count / total) * 100 : 0,
  }));
  const largest = withShare.reduce<(typeof withShare)[number] | null>(
    (best, cat) => (best === null || cat.count > best.count ? cat : best),
    null,
  );
  return { total, withShare, largest };
}

/** 模型监控资源汇总：模型/设备/单一指标总数与非正常状态分类数 */
export function summarizeMonitoredResources(resources: ResourceMonitorCard[]) {
  return {
    totalModels: resources.reduce((sum, res) => sum + res.modelCount, 0),
    totalDevices: resources.reduce((sum, res) => sum + res.managedDevicesCount, 0),
    totalSingleMetrics: resources.reduce((sum, res) => sum + res.singleMetricCount, 0),
    abnormalCount: resources.filter((res) => res.status !== 'nominal').length,
  };
}

/** Top5 可选分类：由告警数据实际出现的分类去重推导，保持出现顺序 */
export function getTop5Categories(alerts: Top5AlertItem[]): string[] {
  return [...new Set(alerts.map((item) => item.category))];
}

/**
 * Top5 告警：按分类筛选、按所选指标系数折算告警数、降序取前 limit 条，
 * 并汇总这批告警的总数与 Top1 占比。
 */
export function getTopModelAlerts(
  alerts: Top5AlertItem[],
  category: string,
  metricLabel: string,
  limit = 5,
) {
  const factor =
    OVERVIEW_TOP5_METRICS.find((option) => option.label === metricLabel)?.factor ?? 1;
  const items = alerts
    .filter((item) => item.category === category)
    .map((item) => ({ ...item, alertCount: Math.round(item.alertCount * factor) }))
    .sort((a, b) => b.alertCount - a.alertCount)
    .slice(0, limit);
  const total = items.reduce((sum, item) => sum + item.alertCount, 0);
  const topShare = total > 0 && items.length > 0 ? (items[0].alertCount / total) * 100 : 0;
  return { items, total, topShare };
}

/** 把 '月.日' 形式的日期转成可比较的数值（无年份时按同一年内排序） */
function trendDateValue(date: string): number {
  const [month, day] = date.split('.').map((part) => Number(part));
  return (Number.isFinite(month) ? month : 0) * 100 + (Number.isFinite(day) ? day : 0);
}

/**
 * 分类告警趋势汇总：先按日期升序排好（原始数据为倒序，图表须从早到晚），
 * 再推导天数、峰值日、总告警数与逐系列合计。
 */
export function summarizeClassifiedTrend(data: ClassifiedTrendPoint[]) {
  const sorted = [...data].sort((a, b) => trendDateValue(a.date) - trendDateValue(b.date));
  const pointTotal = (point: ClassifiedTrendPoint) =>
    OVERVIEW_TREND_SERIES.reduce((sum, series) => sum + point[series.key], 0);
  const peak = sorted.reduce(
    (best, point) => {
      const total = pointTotal(point);
      return total > best.total ? { date: point.date, total } : best;
    },
    { date: '—', total: 0 },
  );
  const seriesTotals = OVERVIEW_TREND_SERIES.map((series) => ({
    ...series,
    total: sorted.reduce((sum, point) => sum + point[series.key], 0),
  }));
  return {
    sorted,
    days: sorted.length,
    peak,
    totalAlerts: seriesTotals.reduce((sum, series) => sum + series.total, 0),
    seriesTotals,
  };
}

/**
 * 趋势预测汇总：当前类型的全部预测、分类计数、按风险降序取前 limit 条，
 * 以及展示批的高风险条数与平均风险。
 */
export function summarizeTrendPredictions(
  predictions: TrendPredictionItem[],
  activeType: TrendPredictionItem['predictionType'],
  selectedCategory: string,
  limit = 10,
) {
  const typePredictions = predictions.filter((item) => item.predictionType === activeType);
  const counts = new Map<string, number>();
  typePredictions.forEach((item) => {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  });
  const categories = [
    { name: 'ALL', count: typePredictions.length },
    ...[...counts.entries()].map(([name, count]) => ({ name, count })),
  ];
  const matched = typePredictions.filter(
    (item) => selectedCategory === 'ALL' || item.category === selectedCategory,
  );
  const items = [...matched].sort((a, b) => b.riskPercent - a.riskPercent).slice(0, limit);
  const highRiskCount = items.filter(
    (item) => item.riskPercent >= OVERVIEW_HIGH_RISK_THRESHOLD,
  ).length;
  const averageRisk =
    items.length > 0
      ? items.reduce((sum, item) => sum + item.riskPercent, 0) / items.length
      : 0;
  return { typePredictions, categories, items, highRiskCount, averageRisk };
}
