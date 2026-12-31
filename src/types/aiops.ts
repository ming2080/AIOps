export type CapabilityStatus = 'built' | 'building' | 'planned';

export interface CapabilityNode {
  id: string;
  title: string;
  category: 'foundation' | 'scenario';
  status: CapabilityStatus; // '已建' | '在建' | '规划'
  metrics: { label: string; value: string | number; unit?: string }[];
  description: string;
  subModules?: string[];
  owner?: string;
  activeModelsCount?: number;
}

export interface KPIItem {
  id: string;
  title: string;
  value: string | number;
  unit?: string;
  changeRate: number; // e.g. 10.35
  isUp: boolean;
  subMetrics?: { label: string; value: string }[];
}

export interface ModelCategoryItem {
  name: string;
  count: number;
  /** 占比由数量推导，调用方按 count / 总数计算，不再手写 */
  percentage?: number;
  color: string;
}

export interface ResourceMonitorCard {
  id: string;
  title: string;
  type: 'host' | 'network' | 'pool' | 'cluster';
  icon: string;
  singleMetricCount: number;
  modelCount: number;
  managedDevicesCount: number;
  status: 'nominal' | 'warning' | 'critical';
}

export type NotificationLevel = 'P1' | 'P2' | 'P3';

export type NotificationStatus = 'pending' | 'diagnosing' | 'resolved';

export interface NotificationItem {
  id: string;
  deviceCode: string;
  location: string;
  timestamp: string;
  contentType: string;
  level: NotificationLevel;
  status: NotificationStatus;
}

export interface TrendPredictionItem {
  id: number;
  deviceName: string;
  ip: string;
  riskPercent: number;
  category: string; // '交换机' | '路由器' | '防火墙' | '负载均衡' | 'SDN'
  predictionType: 'fault' | 'capacity' | 'performance';
}

export interface Top5AlertItem {
  id: string;
  name: string;
  alertCount: number;
  metric: string;
  category: string;
}

export interface ClassifiedTrendPoint {
  date: string;
  anomalyAlerts: number; // 异常检测模型告警数
  regressionAlerts: number; // 回归预测模型告警数
}

/** 算法族图标名（图标组件由各组件按名映射，数据层只存名称） */
export type FamilyIconName =
  | 'Brain'
  | 'Sparkles'
  | 'Activity'
  | 'ShieldAlert'
  | 'Boxes'
  | 'Cpu';

export interface AlgorithmFamily {
  id: string;
  name: string;
  description: string;
  modelTypes: string[];
  activeCount: number;
  accuracy: string;
  icon: FamilyIconName;
}

/** 首页看板：KPI 图标与有利方向配置（告警数、定位时长以下降为有利） */
export interface OverviewKpiConfig {
  icon: 'server' | 'cpu' | 'alert' | 'shield' | 'clock';
  favorableDirection: 'up' | 'down';
}

/** 首页看板：趋势预测类型页签 */
export interface OverviewPredictionTab {
  id: TrendPredictionItem['predictionType'];
  label: string;
}

/** 首页看板：Top5 指标选项，factor 为相对基准指标的折算系数 */
export interface OverviewMetricOption {
  label: string;
  factor: number;
}

/** 首页看板：分类告警趋势的系列配置 */
export interface OverviewTrendSeries {
  key: 'anomalyAlerts' | 'regressionAlerts';
  label: string;
  color: string;
  gradientId: string;
  dotClass: string;
  textClass: string;
}

/** 首页看板：监控资源卡片的指标列配置 */
export interface OverviewResourceColumn {
  key: 'singleMetricCount' | 'modelCount' | 'managedDevicesCount';
  label: string;
  valueClass: string;
}

export type AlertLevel = '重大告警' | '高级告警' | '中级告警' | '一般告警';

export interface AnomalyAlert {
  seq: number;
  checkTime: string;
  alarmTime: string;
  level: AlertLevel;
  title: string;
  text: string;
  actualValue: string;
  predictedValue: string;
  upperLimit: string;
  lowerLimit: string;
  resId: string;
  resType: string;
  resIp: string;
}

export interface AnomalyTrendDay {
  date: string;
  alert: number;
  major: number;
  high: number;
}

/** 模型状态分布：label 为状态名，count 为该状态模型数，failed 为失败状态（用叉号图标而非圆点） */
export interface ModelStatusStat {
  label: string;
  count: number;
  dotClass: string;
  failed?: boolean;
}

/** 告警级别配色：图例圆点与列表徽标共用同一份配置 */
export interface AlertLevelStyle {
  level: AlertLevel;
  dotClass: string;
  badgeClass: string;
}

/** 异常发现统计大厅 KPI 卡：模型数卡不写 value，由模型状态分布求和推导 */
export interface AnomalyHallKpi {
  key: 'yesterdayAlerts' | 'monitoredMetrics' | 'managedDevices' | 'modelCount' | 'modelCalls';
  label: string;
  value?: number;
  icon: 'bell' | 'activity' | 'server' | 'cpu' | 'boxes';
  tone: 'rose' | 'sky';
  bounce?: boolean;
}

/** 模型 Top 卡表格行 */
export interface ModelTopRow {
  metric: string;
  resId: string;
  resType: string;
}

/** 模型 Top 卡：标题中的 TopN 由 rows 条数推导，summary 为卡内两项汇总 */
export interface ModelTopCard {
  titlePrefix: string;
  summary: { label: string; value: string }[];
  rows: ModelTopRow[];
}

/** AI故障预测报告：近7日每日预测故障数与告警数 */
export interface FaultPredictionDay {
  date: string;
  predictFaults: number;
  totalAlerts: number;
}

/** AI故障预测报告：AI故障预测告警 */
export interface FaultPredictAlert {
  seq: number;
  isNew: boolean;
  checkTime: string;
  alarmTime: string;
  level: string;
  title: string;
  body: string;
}

/** AI故障预测报告：AI异常检测告警 */
export interface FaultAnomalyAlert {
  seq: number;
  time: string;
  metric: string;
  val: string;
  baseline: string;
  level: string;
  title: string;
}

/** AI故障预测报告：网管中心告警 */
export interface FaultNmsAlert {
  seq: number;
  time: string;
  source: string;
  level: string;
  title: string;
  body: string;
}

/** AI故障预测报告：故障趋势气泡点（气泡大小代表离群概率或风险等级） */
export interface FaultBubblePoint {
  time: string;
  value: number;
  size: number;
  label: string;
}

/** AI故障预测报告：性能指标时序点 */
export interface FaultPerfPoint {
  time: string;
  cpu: number;
  mem: number;
  netRate: number;
  ioQueue: number;
  trigger: number | null;
  isFaultPoint?: boolean;
}

/** AI故障预测报告：日志条目 */
export interface FaultLogEntry {
  seq: number;
  time: string;
  category: string;
  service: string;
  program: string;
  level: string;
  tag: string;
  body: string;
}

/** AI故障预测报告：事件条目 */
export interface FaultEventEntry {
  seq: number;
  time: string;
  source: string;
  type: string;
  title: string;
  content: string;
}

/** AI故障预测报告：页头信息字段 */
export interface FaultReportHeaderField {
  label: string;
  value: string;
  tone: 'sky' | 'cyan' | 'plain';
}

/** AI故障预测报告：历史预测汇总 */
export interface FaultHistoryPrediction {
  predictedFaults: number;
  predictedAlerts: number;
  avgLeadHours: number;
  maxLeadHours: number;
  minLeadHours: number;
}

/** AI故障预测报告：最新预测汇总（概率达到阈值时标红） */
export interface FaultLatestPrediction {
  upcomingFaults: number;
  upcomingAlerts: number;
  nearestTime: string;
  nearestProbability: number;
  highProbThreshold: number;
}

/** AI故障预测报告：主面板页签 */
export type FaultReportMainTab = '告警' | '性能指标' | '日志' | '事件';

/** AI故障预测报告：告警子页签 */
export type FaultAlarmSubTab = 'AI故障预测' | 'AI异常检测' | '网管中心';

/** 模型看板：模型数据类型（左侧总览「数据类型」四项计数由该字段推导） */
export type ModelDataType = '时间序列' | '表格数据' | '日志' | '告警';

/** 模型看板：模型训练状态（左侧总览「模型训练历史」五项计数由该字段推导） */
export type ModelTrainStatus = '训练成功' | '训练失败' | '训练中' | '已禁用' | '待发布';

/** 模型看板：纳管模型 */
export interface ModelBoardItem {
  id: string;
  name: string;
  type: string;
  isDisabled?: boolean;
  currentValue: string;
  upperLimit?: string;
  lowerLimit?: string;
  aiConclusion?: '异常' | '正常' | '未知';
  totalAlerts: string;
  aiScore: string;
  lastCheckTime: string;
  lastAlertTime: string;
  lastTrainTime: string;
  /** 模型数据类型：时间序列 20 项 / 表格数据 6 项 / 日志 2 项 / 告警 2 项 */
  dataType: ModelDataType;
  /** 模型训练状态：训练成功 22 / 训练失败 2 / 训练中 4 / 已禁用 1 / 待发布 1 */
  trainStatus: ModelTrainStatus;
}

/** 性能指标预测：监控对象分类 */
export type PerfCategoryKey =
  | 'cloud_host'
  | 'network_dev'
  | 'security_dev'
  | 'sdn_dev'
  | 'storage_dev'
  | 'vcenter_dev';

/** 性能指标预测：筛选对象指标模型记录 */
export interface PerfRecord {
  sn: string;
  regionCategory: string;
  regionCenter: string;
  resourcePool: string;
  pod: string;
  mgmtIp: string;
  bizIp: string;
  model: string;
  name: string;
  vendor: string;
  bizSystem: string;
  osType: string;
  osVer: string;
  monitoredMetricsCount: number;
  enabledModelsCount: number;
  categoryKey: PerfCategoryKey;
}

/** 性能指标预测：五维筛选字段 */
export type PerfFilterField =
  | 'regionCategory'
  | 'regionCenter'
  | 'resourcePool'
  | 'pod'
  | 'vendor';

/** 性能指标预测：精确查询方式（全部表示跨字段匹配） */
export type PerfExactType = '全部' | '按序列号' | '按管理IP' | '按设备名称' | '按业务系统';

/** 性能指标预测：筛选条件 */
export interface PerfFilterCriteria {
  categoryKey: PerfCategoryKey;
  regionCategory: string;
  regionCenter: string;
  resourcePool: string;
  pod: string;
  vendor: string;
  exactType: PerfExactType;
  exactQuery: string;
}

/** 性能指标预测：带计数的筛选选项 */
export interface PerfFilterOption {
  value: string;
  count: number;
}

/** 性能指标预测：页面配置（默认值、选项与文案集中维护） */
export interface PerfPageConfig {
  defaultCategory: PerfCategoryKey;
  allLabel: string;
  sidebarTitle: string;
  panelTitle: string;
  periodOptions: string[];
  periodPlaceholder: string;
  periodHint: string;
  exactTypeOptions: PerfExactType[];
  exactTypePlaceholder: string;
  startTimePlaceholder: string;
  endTimePlaceholder: string;
  exactQueryPlaceholder: string;
  emptyText: string;
  toastDurationMs: number;
  filterRows: { field: PerfFilterField; label: string }[];
}

/** 性能指标预测：筛选后汇总（全部由当前列表推导） */
export interface PerfSummary {
  total: number;
  metricsTotal: number;
  modelsTotal: number;
  avgMetrics: number | null;
  avgModels: number | null;
  modelCoverage: number | null;
  vendorCount: number;
  podCount: number;
  bizSystemCount: number;
  topVendor: string | null;
  topVendorCount: number;
  maxMetricsName: string | null;
  maxMetricsCount: number;
}

/** MLOps：模型版本管理 / 劣化模型监控共用模型记录 */
export interface MlopsModelItem {
  modelId: string;
  problemType: string;
  dataName: string;
  dataType: string;
  algorithmName: string;
  score: string;
  status: string;
  version: string;
  projectName: string;
  projectId: string;
}

/** MLOps：模型快照记录 */
export interface MlopsSnapshotItem {
  modelId: string;
  problemType: string;
  dataName: string;
  dataType: string;
  algorithmName: string;
  score: string;
  createTime: string;
  latestFinishTime: string;
  latestEnableTime: string;
  projectName: string;
  projectId: string;
}

/** MLOps：模型版本变更历史记录 */
export interface MlopsHistoryItem {
  seq: number;
  modelId: string;
  modelName: string;
  changeTime: string;
  success: string;
  author: string;
  currentVer: string;
  prevVer: string;
  description: string;
}

/** 单指标预测报告：动态阈值包络线数据点 */
export interface EnvelopePoint {
  time: string;
  actual: number;
  predict: number;
  upper: number;
  lower: number;
}

/** 单指标预测报告：预警级别 */
export type PredAlertLevel = '重大告警' | '高级告警' | '中级告警' | '低级告警';

/** 单指标预测报告：预警记录 */
export interface PredAlertItem {
  checkTime: string;
  predTime: string;
  level: PredAlertLevel;
  title: string;
  body: string;
  predictVal: string;
  upperVal: string;
  lowerVal: string;
}

/** 单指标预测报告：标签-值字段（检测对象 / AI模型） */
export interface PredFieldItem {
  label: string;
  value: string;
  valueClass: string;
}

/** 单指标预测报告：模型训练历史记录 */
export interface PredTrainingItem {
  label: string;
  time: string;
  duration: string;
  result: string;
  score: string;
}

/** 智能预测-故障预测：预测对象记录 */
export interface FaultPredItem {
  seq: number;
  sn: string;
  regionCategory: string;
  regionCenter: string;
  resourcePool: string;
  pod: string;
  ip: string;
  deviceType: string;
  deviceName: string;
  status: string;
  vendor: string;
  bizSystem: string;
  os: string;
  alarmTime: string;
  alarmLevel: string;
  alarmTitle: string;
  alarmBody: string;
}

/** 智能预测-故障预测：筛选条件（'全部' 表示不过滤该项） */
export interface FaultPredFilters {
  regionCategory: string;
  regionCenter: string;
  resourcePool: string;
  pod: string;
  vendor: string;
  bizSystem: string;
  status: string;
  alarmLevel: string;
  exactQuery: string;
}

/** 智能预测-故障预测：下拉筛选字段键 */
export type FaultPredFilterKey = keyof Omit<FaultPredFilters, 'exactQuery'>;

/** 智能预测-故障预测：带计数的下拉选项 */
export interface FaultPredOption {
  value: string;
  count: number;
}

/** 智能预测-故障预测：页面配置 */
export interface FaultPredPageConfig {
  defaultTargetCategory: '业务' | '服务' | '设备';
  pageSize: number;
  defaultSelectedIds: string[];
  emptyText: string;
}

/** 智能预测-故障预测：筛选后汇总（全部由筛选后列表推导） */
export interface FaultPredSummary {
  total: number;
  monitoring: number;
  stopped: number;
  monitoringRate: string;
  majorOrHigh: number;
  levelDistribution: string;
  distinctPods: number;
  distinctVendors: number;
  distinctBizSystems: number;
  topVendor: string;
  selectedInFiltered: number;
  earliestAlarmTime: string;
  latestAlarmTime: string;
}

/** 数据管理-数据探索：探索任务 */
export interface ExploreTask {
  seq: number;
  name: string;
  tableName: string;
  dbName: string;
  source: string;
  sampleCount: number;
  fileName: string;
  owner: string;
  status: string;
  startTime: string;
  finishTime: string;
}

/** 数据管理-重大活动日期标注：重大活动 */
export interface MajorEvent {
  seq: number;
  name: string;
  dateRange: string;
  desc: string;
}


/** 应用外壳：侧边导航图标名（图标组件由侧边栏按名映射） */
export type NavIconName =
  | 'activity'
  | 'cpu'
  | 'shieldAlert'
  | 'stethoscope'
  | 'trendingUp'
  | 'gitBranch'
  | 'database';

/** 应用外壳：侧边导航子项 */
export interface NavSubItemConfig {
  id: string;
  label: string;
}

/** 应用外壳：侧边导航一级项 */
export interface NavItemConfig {
  id: string;
  label: string;
  icon: NavIconName;
  subItems?: NavSubItemConfig[];
}

/** 应用外壳：登录页配置 */
export interface LoginConfig {
  title: string;
  subtitle: string;
  defaultUsername: string;
  defaultPassword: string;
  defaultRememberMe: boolean;
  demoUsername: string;
  demoPassword: string;
  loginDelayMs: number;
  emptyUsernameMessage: string;
  emptyPasswordMessage: string;
  usernameLabel: string;
  usernamePlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  rememberLabel: string;
  quickFillLabel: string;
  loadingLabel: string;
  submitLabel: string;
  securityBadge: string;
  copyright: string;
}

/** 应用外壳：顶栏配置 */
export interface HeaderConfig {
  brandName: string;
  brandBadge: string;
  statusLabel: string;
  aiAssistantLabel: string;
  liveModeLabel: string;
  staticModeLabel: string;
  liveToggleTitle: string;
  clockFallback: string;
  logoutTitle: string;
}

/** 应用外壳：应用默认状态 */
export interface AppDefaultsConfig {
  currentUser: string;
  activeTab: string;
  subViews: {
    modeling: string;
    anomaly: string;
    diagnosis: string;
    prediction: string;
    mlops: string;
    data: string;
  };
  isLiveMode: boolean;
}

/** 应用外壳：整体配置（登录、顶栏、侧边导航与默认状态共用一份） */
export interface AppShellConfig {
  login: LoginConfig;
  header: HeaderConfig;
  navItems: NavItemConfig[];
  sidebarCollapseLabel: string;
  defaults: AppDefaultsConfig;
}


/** 能力图谱：节点状态展示配置（文案、徽标与图例配色、图标名共用一份） */
export interface CapabilityStatusConfig {
  status: CapabilityStatus;
  label: string;
  badgeClass: string;
  dotClass: string;
  icon: 'check' | 'clock' | 'compass';
}

/** 能力图谱：节点图标名（图标组件由图谱组件按名映射） */
export type CapabilityIconName =
  | 'layers'
  | 'cpu'
  | 'alertTriangle'
  | 'trendingUp'
  | 'bellRing'
  | 'gitGraph'
  | 'zap'
  | 'rotateCcw'
  | 'search'
  | 'checkCircle'
  | 'compass';

/** 能力图谱：布局中的一个节点位（节点 id + 图标），顺序即展示顺序 */
export interface CapabilityLayoutItem {
  nodeId: string;
  icon: CapabilityIconName;
}

/** 能力图谱：节点分类文案 */
export type CapabilityCategoryLabel = Record<CapabilityNode['category'], string>;

/** 能力图谱汇总：全部由节点数据推导 */
export interface CapabilitySummary {
  total: number;
  byStatus: Record<CapabilityStatus, number>;
  /** 已建节点占比（百分比，保留一位小数） */
  builtRatio: number;
  foundationCount: number;
  scenarioCount: number;
  totalActiveModels: number;
  totalSubModules: number;
  /** 去重后的负责团队数 */
  ownerCount: number;
}

/** 算法族汇总：全部由算法族数据推导 */
export interface AlgorithmFamilySummary {
  totalActiveModels: number;
  modelTypeCount: number;
  /** 各族准确率均值（百分比数值，保留一位小数；无可解析准确率时为 0） */
  averageAccuracy: number;
  topByActive: AlgorithmFamily | null;
  topByAccuracy: AlgorithmFamily | null;
}

/** AI 诊断抽屉：文案、推演参数与报告模板参数共用一份配置 */
export interface DiagnosticAssistantConfig {
  title: string;
  subtitle: string;
  lockedTargetLabel: string;
  runLabel: string;
  runningLabel: string;
  placeholder: string;
  /** 模拟推演耗时（毫秒） */
  diagnoseDelayMs: number;
  /** 告警诊断报告模板参数 */
  alertReport: {
    matchedFamily: string;
    upstreamGateway: string;
    upstreamEventTime: string;
    upstreamCpuPercent: number;
    actions: string[];
    selfHealingRatePercent: number;
  };
  /** 全局诊断报告模板参数（纳管设备数与收敛率由调用方按 KPI 传入） */
  globalReport: {
    forecastDevice: string;
    forecastHours: number;
    forecastProbabilityPercent: number;
    suggestion: string;
  };
}

/** 指标异常发现：模型类型 */
export type MetricAnomalyModelType = 'single' | 'dynamic' | 'multi';

/** 指标异常发现：筛选对象指标模型记录 */
export interface MetricAnomalyItem {
  sn: string;
  regionCategory: string;
  regionCenter: string;
  resourcePool: string;
  pod: string;
  mgmtIp: string;
  bizIp: string;
  deviceModel: string;
  deviceName: string;
  vendor: string;
  bizSystem?: string;
  osType?: string;
  osVersion?: string;
  modelType: MetricAnomalyModelType;
}

/** 指标异常发现：五维筛选条件（'ALL' 表示不过滤该项） */
export interface MetricAnomalyFilters {
  regionCategory: string;
  regionCenter: string;
  resourcePool: string;
  pod: string;
  vendor: string;
}

/** 指标异常发现：模型页签配置（默认筛选随页签切换一并生效） */
export interface MetricAnomalyTab {
  id: MetricAnomalyModelType;
  label: string;
  algorithmLabel: string;
  engineLabel: string;
  defaultFilters: MetricAnomalyFilters;
}

/** 指标异常发现：报告统计周期选项（未选时按默认天数推导） */
export interface MetricAnomalyPeriodOption {
  value: string;
  label: string;
  days: number;
}

/** 指标异常发现：精确查询方式（all 为未选方式时三字段任一命中） */
export type MetricAnomalySearchMode = 'all' | 'sn' | 'ip' | 'name';

export interface MetricAnomalySearchModeOption {
  id: MetricAnomalySearchMode;
  label: string;
}

/** 指标异常发现：筛选结果汇总，全部由传入记录推导 */
export interface MetricAnomalySummary {
  total: number;
  vendorCount: number;
  resourcePoolCount: number;
  podCount: number;
  bizSystemFilled: number;
  /** 业务系统已标注占比（百分比，保留一位小数；无记录时为 0） */
  bizSystemRate: number;
  topVendor: { name: string; count: number } | null;
}

/** 指标异常发现：AI 诊断报告模板参数（检测点数按每日点数与周期天数推导） */
export interface MetricAnomalyReportConfig {
  checkTime: string;
  outlierNoisePercent: number;
  checkPointsPerDay: number;
  outlierPoints: number;
  confidencePercent: number;
}

/** 告警配置汇总条：通用与动态告警配置页共用，数值均由各页数据推导后传入 */
export interface AlarmConfigSummaryItem {
  label: string;
  value: string;
  hint?: string;
}

/** 通用告警配置：启用状态 */
export type GeneralAlarmStatus = '已启用' | '待启用';

/** 通用告警配置：一条四级告警范围配置 */
export interface GeneralAlarmConfigItem {
  id: number;
  name: string;
  createTime: string;
  lowScope: string;
  midScope: string;
  highScope: string;
  majorScope: string;
  status: GeneralAlarmStatus;
}

/** 通用告警配置：四级范围字段配置（表头、单元格与新增表单共用同一口径） */
export interface GeneralAlarmScopeField {
  key: 'lowScope' | 'midScope' | 'highScope' | 'majorScope';
  label: string;
  textClass: string;
}

/** 通用告警配置汇总：全部由传入配置列表推导 */
export interface GeneralAlarmSummary {
  total: number;
  enabled: number;
  pending: number;
  /** 已启用占比（百分比，保留一位小数；无配置时为 0） */
  enabledRate: number;
  /** 最近一条配置的创建时间（无配置时为 null） */
  latestCreateTime: string | null;
}

/** 动态告警配置：设备类型 */
export type DynamicAlarmDeviceType = 'server' | 'edge-node' | 'switch' | 'router';

/** 动态告警配置：告警级别 */
export type DynamicAlarmLevel = '重大告警' | '高级告警' | '警告告警' | '提示告警';

/** 动态告警配置：一个配置对象的指标模型与阈值 */
export interface DynamicAlarmConfigItem {
  id: number;
  sn: string;
  regionCategory: string;
  regionCenter: string;
  resourcePool: string;
  pod: string;
  mgmtIp: string;
  deviceType: DynamicAlarmDeviceType;
  deviceName: string;
  vendor: string;
  bizSystem: string;
  osSystem: string;
  monitoredMetricCount: number;
  alarmLevel: DynamicAlarmLevel;
  cpuUpperThreshold: number;
  cpuLowerThreshold: number;
  iowaitThreshold: number;
  isEnabled: boolean;
}

/** 动态告警配置：精确查询方式 */
export type DynamicAlarmSearchType = 'sn' | 'ip' | 'deviceName';

/** 动态告警配置汇总：全部由传入（筛选后）列表推导 */
export interface DynamicAlarmSummary {
  total: number;
  enabled: number;
  disabled: number;
  /** 已启用占比（百分比，保留一位小数；无记录时为 0） */
  enabledRate: number;
  vendorCount: number;
  podCount: number;
  monitoredMetricTotal: number;
  /** CPU 上限阈值均值（保留一位小数；无记录时为 0） */
  avgCpuUpperThreshold: number;
  /** iowait 阈值均值（保留一位小数；无记录时为 0） */
  avgIowaitThreshold: number;
  byLevel: Record<DynamicAlarmLevel, number>;
}

/** 动态阈值报告：告警级别 */
export type DynamicThresholdAlertLevel = '低级告警' | '中级告警' | '高级告警' | '重大告警';

/** 动态阈值报告：超限类别 */
export type DynamicThresholdExceedType = '超上限' | '超下限';

/** 动态阈值报告：一条告警记录 */
export interface DynamicThresholdAlertRecord {
  id: number;
  checkTime: string;
  alertTime: string;
  exceedDegree: string;
  exceedType: DynamicThresholdExceedType;
  alertLevel: DynamicThresholdAlertLevel;
  alertTitle: string;
  alertBody: string;
  actualVal: string;
  predVal: string;
  upperVal: string;
  lowerVal: string;
}

/** 动态阈值报告：检测对象 / AI 模型信息字段 */
export interface DynamicThresholdInfoField {
  label: string;
  value: string;
  /** 值是否按等宽字体展示（缺省为等宽） */
  mono?: boolean;
  /** 值的高亮样式类（缺省为 text-slate-200） */
  valueClass?: string;
}

/** 动态阈值报告：级别超限范围说明 */
export interface DynamicThresholdLevelRange {
  level: DynamicThresholdAlertLevel;
  range: string;
}

/** 动态阈值报告汇总：全部由传入（筛选后）告警列表推导 */
export interface DynamicThresholdSummary {
  total: number;
  byLevel: Record<DynamicThresholdAlertLevel, number>;
  byExceedType: Record<DynamicThresholdExceedType, number>;
  /** 实际值均值（百分比数值，保留一位小数；无记录时为 0） */
  avgActual: number;
  /** 实际值与预测值偏差均值（百分点，保留一位小数；无记录时为 0） */
  avgDeviation: number;
  /** 最近一条告警时间（无记录时为 null） */
  latestAlertTime: string | null;
}

/** 多指标异常检测报告：告警级别 */
export type MultiMetricAlertLevel = '重大异常' | '高级异常' | '中级异常' | '一般异常';

/** 多指标异常检测报告：一条关联告警记录 */
export interface MultiMetricAlertRecord {
  id: number;
  checkTime: string;
  alertTime: string;
  level: MultiMetricAlertLevel;
  title: string;
  body: string;
}

/** 多指标异常检测报告：一个指标组合数据集 */
export interface MultiMetricDatasetCombo {
  name: string;
  metric1Label: string;
  metric2Label: string;
  metric1Value: string;
  metric2Value: string;
  totalPoints: number;
  alertCount: number;
  algorithmName: string;
  lastCheckTime: string;
  alerts: MultiMetricAlertRecord[];
}

/** 多指标异常检测报告：检测对象 / AI 模型信息字段 */
export interface MultiMetricInfoField {
  label: string;
  value: string;
  mono?: boolean;
  valueClass?: string;
}

/** 多指标异常检测报告汇总：全部由传入（筛选后）告警列表推导 */
export interface MultiMetricSummary {
  total: number;
  byLevel: Record<MultiMetricAlertLevel, number>;
  latestAlertTime: string | null;
  earliestAlertTime: string | null;
}

/** 单指标场景报告：告警级别 */
export type ScenarioAlertLevel = '超限非告警' | '警告告警' | '高级告警' | '重大告警';

/** 单指标场景报告：一条异常记录 */
export interface ScenarioAnomalyRecord {
  id: number;
  checkTime: string;
  alertTime: string;
  exceedDegree: string;
  level: ScenarioAlertLevel;
  title: string;
  body: string;
  actualVal: string;
  fittedVal: string;
}

/** 单指标场景报告：一个场景数据集 */
export interface ScenarioMetricDataset {
  scenarioName: string;
  totalPoints: number;
  alertCount: number;
  upperBreachCount: number;
  lowerBreachCount: number;
  currentVal: string;
  upperLimit: string;
  lowerLimit: string;
  lastCheckTime: string;
  anomalies: ScenarioAnomalyRecord[];
}

/** 单指标场景报告：检测对象 / AI 模型信息字段 */
export interface ScenarioInfoField {
  label: string;
  value: string;
  mono?: boolean;
  valueClass?: string;
}

/** 单指标场景报告：级别超限范围说明 */
export interface ScenarioLevelRange {
  label: string;
  range: string;
}

/** 单指标场景报告汇总：全部由传入（筛选后）异常列表推导 */
export interface ScenarioSummary {
  total: number;
  byLevel: Record<ScenarioAlertLevel, number>;
  /** 出现最多的超限程度区间（无记录时为 null） */
  topExceedDegree: string | null;
  topExceedCount: number;
  latestAlertTime: string | null;
  earliestAlertTime: string | null;
}

/** 单指标异常检测报告：告警级别 */
export type SingleMetricAlertLevel = '重大告警' | '高级告警' | '中级告警' | '一般告警';

/** 单指标异常检测报告：一条告警记录 */
export interface SingleMetricAlertRecord {
  id: number;
  checkTime: string;
  alertTime: string;
  level: SingleMetricAlertLevel;
  title: string;
  body: string;
  actualVal: string;
}

/** 单指标异常检测报告：一个指标数据集 */
export interface SingleMetricDataset {
  metricName: string;
  subDevice: string;
  lastCheckTime: string;
  currentVal: string;
  algorithmName: string;
  alerts: SingleMetricAlertRecord[];
}

/** 单指标异常检测报告：检测对象 / AI 模型信息字段 */
export interface SingleMetricInfoField {
  label: string;
  value: string;
  mono?: boolean;
  valueClass?: string;
}

/** 单指标异常检测报告汇总：全部由传入（筛选后）告警列表推导 */
export interface SingleMetricSummary {
  total: number;
  byLevel: Record<SingleMetricAlertLevel, number>;
  /** 出现最多的告警级别（无记录时为 null） */
  topLevel: SingleMetricAlertLevel | null;
  topLevelCount: number;
  latestAlertTime: string | null;
  earliestAlertTime: string | null;
}

/** 指标整体预测报告：预警级别 */
export type OverallPredAlertLevel = '重大告警' | '高级告警' | '中级告警' | '低级告警';

/** 指标整体预测报告：一条预警记录 */
export interface OverallPredAlert {
  seq: number;
  checkTime: string;
  predTime: string;
  level: OverallPredAlertLevel;
  title: string;
  body: string;
  predictVal: string;
  upperVal: string;
  lowerVal: string;
}

/** 指标整体预测报告：检测对象信息字段 */
export interface OverallPredInfoField {
  label: string;
  value: string;
  valueClass?: string;
}

/** 指标整体预测报告：页面默认值与文案配置 */
export interface OverallPredPageConfig {
  title: string;
  metricSectionTitle: string;
  metricNamesLabel: string;
  metricNames: string[];
  targetSectionTitle: string;
  targetFields: OverallPredInfoField[];
  alertSectionTitle: string;
  alertSortLabel: string;
  boardTitle: string;
  latestPredTimeLabel: string;
  latestPredTime: string;
  metricOptions: string[];
  defaultSelectedMetrics: string[];
  defaultStartTime: string;
  defaultEndTime: string;
  minMetricToast: string;
  refreshToast: string;
  resetToast: string;
  boardFootnote: string;
}

/** 指标整体预测报告汇总：全部由传入（筛选后）预警列表推导 */
export interface OverallPredSummary {
  total: number;
  byLevel: Record<OverallPredAlertLevel, number>;
  topLevel: OverallPredAlertLevel | null;
  topLevelCount: number;
  latestPredTime: string | null;
  earliestPredTime: string | null;
  /** 预测值均值（百分点，无记录时为 null） */
  avgPredictVal: number | null;
  /** 预测值超过上限的条数 */
  overUpperCount: number;
}

/** 模型看板：左侧总览 KPI 卡片配置 */
export interface ModelBoardKpiCard {
  label: string;
  value: string;
}

/** 模型看板：总览分组行配置（数据类型 / 问题场景 / 训练历史共用） */
export interface ModelBoardOverviewRow {
  label: string;
  /** 图标键，组件层映射到具体图标 */
  icon: 'clock' | 'table' | 'file' | 'bell' | 'search' | 'activity' | 'trend' | 'none';
  /** 计数来源：按数据类型、按模型类型（可多类合并）或按训练状态 */
  countBy: 'dataType' | 'type' | 'trainStatus';
  keys: string[];
  valueClass?: string;
  underline?: boolean;
}

/** 模型看板：页面默认值与文案配置 */
export interface ModelBoardConfig {
  title: string;
  backLabel: string;
  overviewTitle: string;
  boardTitle: string;
  statTimeLabel: string;
  statTime: string;
  targetLabel: string;
  mgmtIpLabel: string;
  bizIpLabel: string;
  managedLabel: string;
  defaultSn: string;
  defaultMgmtIp: string;
  defaultBizIp: string;
  pageSize: number;
  allTypeLabel: string;
  allStatusLabel: string;
  allConclusionLabel: string;
  typeFilterLabel: string;
  statusFilterLabel: string;
  conclusionFilterLabel: string;
  keywordLabel: string;
  keywordPlaceholder: string;
  emptyText: string;
  detailNote: string;
  kpiCards: ModelBoardKpiCard[];
  dataTypeTitle: string;
  dataTypeRows: ModelBoardOverviewRow[];
  scenarioTitle: string;
  scenarioRows: ModelBoardOverviewRow[];
  trainTitle: string;
  trainRows: ModelBoardOverviewRow[];
}

/** 模型看板：筛选条件（类型 / 训练状态 / AI 结论 / 名称关键字） */
export interface ModelBoardFilter {
  type: string;
  trainStatus: string;
  conclusion: string;
  keyword: string;
}

/** 模型看板：带计数的筛选选项 */
export interface ModelBoardFilterOption {
  value: string;
  count: number;
}

/** 模型看板汇总：全部由筛选后模型列表推导 */
export interface ModelBoardSummary {
  total: number;
  /** 总告警数合计（忽略停用模型的占位符） */
  totalAlerts: number;
  /** AI Score 均值（无记录时为 null） */
  avgAiScore: number | null;
  abnormalCount: number;
  disabledCount: number;
  trainSuccessCount: number;
  /** 训练成功率（百分比，无记录时为 null） */
  trainSuccessRate: number | null;
  topType: string | null;
  topTypeCount: number;
  latestAlertTime: string | null;
}
