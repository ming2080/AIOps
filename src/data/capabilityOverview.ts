import type {
  AlgorithmFamily,
  AlgorithmFamilySummary,
  CapabilityLayoutItem,
  CapabilityNode,
  CapabilityStatus,
  CapabilityStatusConfig,
  CapabilitySummary,
  FamilyIconName,
} from '../types/aiops';

/**
 * 首页能力图谱与算法族矩阵的配置与汇总：
 * 节点状态展示、图谱布局顺序、算法族图标配色、弹窗文案统一在此维护，
 * 各组件只负责渲染；汇总数字全部由传入数据推导，不再在组件里手写。
 */

/** 能力节点状态：文案、徽标/图例配色与图标（图谱、详情弹窗共用） */
export const CAPABILITY_STATUS_CONFIGS: CapabilityStatusConfig[] = [
  {
    status: 'built',
    label: '已建',
    badgeClass: 'text-emerald-400 bg-emerald-950/80 border-emerald-800/60',
    dotClass: 'bg-emerald-400',
    icon: 'check',
  },
  {
    status: 'building',
    label: '在建',
    badgeClass: 'text-cyan-400 bg-cyan-950/80 border-cyan-800/60',
    dotClass: 'bg-cyan-400',
    icon: 'clock',
  },
  {
    status: 'planned',
    label: '规划',
    badgeClass: 'text-slate-400 bg-slate-800/80 border-slate-700/60',
    dotClass: 'bg-slate-400',
    icon: 'compass',
  },
];

export const getCapabilityStatusConfig = (
  status: CapabilityStatus
): CapabilityStatusConfig =>
  CAPABILITY_STATUS_CONFIGS.find((config) => config.status === status) ??
  CAPABILITY_STATUS_CONFIGS[CAPABILITY_STATUS_CONFIGS.length - 1];

/** 节点分类文案（详情弹窗展示） */
export const CAPABILITY_CATEGORY_LABELS: Record<CapabilityNode['category'], string> = {
  foundation: '建模基础能力',
  scenario: 'AIOps 场景应用能力',
};

/**
 * 图谱布局：左侧建模基础能力纵向排列，右侧场景能力按行排列。
 * 未排入布局的节点由组件追加展示，不会因新增节点而漏显。
 */
export const CAPABILITY_FOUNDATION_LAYOUT: CapabilityLayoutItem[] = [
  { nodeId: 'cap-data-explore', icon: 'layers' },
  { nodeId: 'cap-algo-modeling', icon: 'cpu' },
];

export const CAPABILITY_SCENARIO_ROWS: CapabilityLayoutItem[][] = [
  [
    { nodeId: 'cap-anomaly-discovery', icon: 'alertTriangle' },
    { nodeId: 'cap-smart-predict', icon: 'trendingUp' },
    { nodeId: 'cap-alert-mgmt', icon: 'bellRing' },
  ],
  [
    { nodeId: 'cap-knowledge-graph', icon: 'gitGraph' },
    { nodeId: 'cap-fault-self-healing', icon: 'zap' },
    { nodeId: 'cap-fault-review', icon: 'rotateCcw' },
  ],
  [
    { nodeId: 'cap-fault-rca', icon: 'search' },
    { nodeId: 'cap-fault-demarcation', icon: 'checkCircle' },
    { nodeId: 'cap-fault-lineage', icon: 'compass' },
  ],
];

/** 布局中已排入的节点 id 集合，用于找出未排入布局的节点 */
export const CAPABILITY_LAYOUT_NODE_IDS = new Set<string>([
  ...CAPABILITY_FOUNDATION_LAYOUT.map((item) => item.nodeId),
  ...CAPABILITY_SCENARIO_ROWS.flat().map((item) => item.nodeId),
]);

/** 能力图谱与节点详情的文案与缺省值 */
export const CAPABILITY_OVERVIEW_CONFIG = {
  title: 'AIOps 场景全景 & 建模基础能力图谱',
  subtitle: '涵盖数据采集、算法训练、场景感知与全流程故障治理链路',
  foundationTitle: '建模基础能力',
  foundationBadge: 'CORE PIPELINE',
  scenarioTitle: 'AIOps 场景应用能力',
  scenarioBadge: 'SCENARIO ENGINES',
  detailLabel: '详情',
  /** 节点未填负责团队时的图谱卡片缺省文案 */
  cardOwnerFallback: 'AIOps Engine',
  /** 节点未填负责团队时的详情弹窗缺省文案 */
  modalOwnerFallback: '运维架构组',
  /** 节点未填活跃模型数时的缺省值（填 0 时按 0 展示，不套用缺省） */
  modalActiveModelsFallback: 42,
  emptyLabel: '暂无能力节点数据',
  unplacedTitle: '其他能力节点',
};

/** 节点详情弹窗文案 */
export const NODE_DETAIL_LABELS = {
  description: '能力概述',
  metrics: '运行核心指标',
  subModules: '包含核心子模块',
  owner: '负责团队',
  activeModels: '活跃模型',
  close: '关闭',
  enterWorkbench: '进入建模工作台',
};

/** 算法族矩阵与详情弹窗文案 */
export const ALGORITHM_FAMILY_LABELS = {
  title: 'AI 算法族矩阵与智能大脑',
  subtitle: '点击算法节点展开底层算法模型与推理树',
  centerName: 'DeepBrain',
  centerSubtitle: '推理协同中心',
  accuracy: '准确率',
  activeModels: '在用模型',
  knowledgeRules: '知识图谱关联规则',
  averageAccuracy: '平均准确率',
  modelTypes: '模型架构',
  mapEntry: '算法族大地图',
  description: '算法族特性说明',
  coveredModels: '涵盖算法模型架构',
  modelOnline: '已训练上线',
  runningModels: '正在推理模型例程',
  activeShare: '在用占比',
  evolving: '持续自适应演进中',
  close: '关闭',
  viewHyperParams: '查看模型超参配置',
};

/** 算法族图标配色：按数据中的 icon 字段取色，不再按族 id 写死分支 */
export const FAMILY_ICON_CLASS: Record<FamilyIconName, string> = {
  Brain: 'text-cyan-400',
  Sparkles: 'text-indigo-400',
  Activity: 'text-emerald-400',
  ShieldAlert: 'text-amber-400',
  Boxes: 'text-cyan-300',
  Cpu: 'text-slate-400',
};

/** 能力节点汇总：状态计数、已建占比、活跃模型与子模块合计、负责团队去重数 */
export const summarizeCapabilityNodes = (nodes: CapabilityNode[]): CapabilitySummary => {
  const byStatus: Record<CapabilityStatus, number> = {
    built: 0,
    building: 0,
    planned: 0,
  };
  nodes.forEach((node) => {
    byStatus[node.status] += 1;
  });
  return {
    total: nodes.length,
    byStatus,
    builtRatio:
      nodes.length === 0 ? 0 : Math.round((byStatus.built / nodes.length) * 1000) / 10,
    foundationCount: nodes.filter((node) => node.category === 'foundation').length,
    scenarioCount: nodes.filter((node) => node.category === 'scenario').length,
    totalActiveModels: nodes.reduce((sum, node) => sum + (node.activeModelsCount ?? 0), 0),
    totalSubModules: nodes.reduce((sum, node) => sum + (node.subModules?.length ?? 0), 0),
    ownerCount: new Set(nodes.map((node) => node.owner).filter(Boolean)).size,
  };
};

/** 取能力节点某个指标的数值（指标不存在时为 0） */
export const getCapabilityMetricValue = (
  nodes: CapabilityNode[],
  nodeId: string,
  metricLabel: string
): number =>
  Number(
    nodes.find((node) => node.id === nodeId)?.metrics.find((m) => m.label === metricLabel)
      ?.value ?? 0
  );

/** 知识图谱关联规则数（供算法族矩阵底部展示） */
export const getKnowledgeRuleCount = (nodes: CapabilityNode[]): number =>
  getCapabilityMetricValue(nodes, 'cap-knowledge-graph', '规则数');

/** 知识图谱节点数（供页脚展示） */
export const getKnowledgeNodeCount = (nodes: CapabilityNode[]): number =>
  getCapabilityMetricValue(nodes, 'cap-knowledge-graph', '节点数');

/** 解析 '98.4%' 形式的准确率为数值，无法解析时返回 null */
export const parseAccuracy = (accuracy: string): number | null => {
  const value = Number.parseFloat(accuracy);
  return Number.isFinite(value) ? value : null;
};

/** 单个算法族在用模型占全部在用模型的百分比（保留一位小数） */
export const familyActiveShare = (family: AlgorithmFamily, totalActiveModels: number): number =>
  totalActiveModels === 0
    ? 0
    : Math.round((family.activeCount / totalActiveModels) * 1000) / 10;

/** 算法族汇总：在用模型合计、模型架构数、平均准确率、在用最多与准确率最高的一族 */
export const summarizeAlgorithmFamilies = (
  families: AlgorithmFamily[]
): AlgorithmFamilySummary => {
  const accuracies = families
    .map((family) => parseAccuracy(family.accuracy))
    .filter((value): value is number => value !== null);
  return {
    totalActiveModels: families.reduce((sum, family) => sum + family.activeCount, 0),
    modelTypeCount: families.reduce((sum, family) => sum + family.modelTypes.length, 0),
    averageAccuracy:
      accuracies.length === 0
        ? 0
        : Math.round(
            (accuracies.reduce((sum, value) => sum + value, 0) / accuracies.length) * 10
          ) / 10,
    topByActive:
      families.length === 0
        ? null
        : families.reduce((top, family) =>
            family.activeCount > top.activeCount ? family : top
          ),
    topByAccuracy:
      families.length === 0
        ? null
        : families.reduce((top, family) =>
            (parseAccuracy(family.accuracy) ?? 0) > (parseAccuracy(top.accuracy) ?? 0)
              ? family
              : top
          ),
  };
};
