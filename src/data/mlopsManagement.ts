import type {
  MlopsHistoryItem,
  MlopsModelItem,
  MlopsSnapshotItem,
} from '../types/aiops';

/** 模型版本管理初始列表 */
export const INITIAL_VERSION_MODELS: MlopsModelItem[] = [
  {
    modelId: 'sn-190001',
    problemType: '分类问题',
    dataName: '用户行为日志',
    dataType: '结构化数据',
    algorithmName: '随机森林',
    score: '0.85',
    status: '启用',
    version: 'v1.2',
    projectName: '用户行为分析',
    projectId: 'ME_02525',
  },
  {
    modelId: 'SN_654482',
    problemType: '回归预测',
    dataName: '销售额历史数据',
    dataType: '结构化数据',
    algorithmName: 'XGBoost',
    score: '0.78',
    status: '停用',
    version: 'v2.0',
    projectName: '销售预测模型',
    projectId: 'ME_02526',
  },
  {
    modelId: 'No.99876',
    problemType: '异常检测',
    dataName: '服务器监控日志',
    dataType: '时序数据',
    algorithmName: 'Isolation Forest',
    score: '0.90',
    status: '待发布',
    version: 'v1.5',
    projectName: '服务器异常检测',
    projectId: 'ME_02527',
  },
  {
    modelId: 'sn-330654',
    problemType: '动态阈值',
    dataName: 'CPU/内存指标序列',
    dataType: '时序数据',
    algorithmName: 'LSTM-AE',
    score: '0.94',
    status: '启用',
    version: 'v3.1',
    projectName: '核心算力基线模型',
    projectId: 'ME_02528',
  },
  {
    modelId: 'sn-882109',
    problemType: '时序预测',
    dataName: '网关带宽流量序列',
    dataType: '时序数据',
    algorithmName: 'Prophet-V2',
    score: '0.91',
    status: '启用',
    version: 'v2.4',
    projectName: '出口带宽容量预测',
    projectId: 'ME_02529',
  },
];

/** 模型快照初始列表 */
export const INITIAL_SNAPSHOT_MODELS: MlopsSnapshotItem[] = [
  {
    modelId: 'sn-190001',
    problemType: '异常检测',
    dataName: '服务器监控日志',
    dataType: '时序数据',
    algorithmName: '逻辑回归 + IsolationForest',
    score: '0.88',
    createTime: '2026-10-10 14:30:00',
    latestFinishTime: '2026-10-15 16:20:00',
    latestEnableTime: '2026-10-16 09:00:00',
    projectName: '算力节点时序离群检测',
    projectId: 'ME_02525',
  },
  {
    modelId: 'SN_654482',
    problemType: '回归预测',
    dataName: '电网负荷历史时序',
    dataType: '时序数据',
    algorithmName: '线性回归 + Prophet',
    score: '0.92',
    createTime: '2026-10-08 11:00:00',
    latestFinishTime: '2026-10-14 18:30:00',
    latestEnableTime: '2026-10-15 10:00:00',
    projectName: '负荷高峰容量预测',
    projectId: 'ME_02526',
  },
];

/** 模型版本变更历史初始列表 */
export const INITIAL_VERSION_HISTORY: MlopsHistoryItem[] = [
  {
    seq: 1,
    modelId: 'sn-190001',
    modelName: '用户行为分析与算力离群模型',
    changeTime: '2026-10-16 08:30:00',
    success: '是',
    author: '陈宇',
    currentVer: 'v2.1',
    prevVer: 'v2.0',
    description: '优化数据流特征加权算法，降低误报率 12%',
  },
  {
    seq: 2,
    modelId: 'sn-330654',
    modelName: '核心算力基线与动态阈值模型',
    changeTime: '2026-10-15 14:20:00',
    success: '是',
    author: '郑希',
    currentVer: 'v3.1',
    prevVer: 'v3.0',
    description: '完成在线增量训练，提升高峰算力预测精度',
  },
  {
    seq: 3,
    modelId: 'SN_654482',
    modelName: '电网负荷与存储降级预测模型',
    changeTime: '2026-10-14 16:40:00',
    success: '是',
    author: '王琳',
    currentVer: 'v2.0',
    prevVer: 'v1.9',
    description: '集成 Prophet-V2 超参自动调优，完成快照归档',
  },
  {
    seq: 4,
    modelId: 'No.99876',
    modelName: '服务器监控与异常检测模型',
    changeTime: '2026-10-13 11:00:00',
    success: '是',
    author: '郑宇',
    currentVer: 'v1.5',
    prevVer: 'v1.4',
    description: '调整 Isolation Forest 树深度，增加 CPU 丢包关联维度',
  },
  {
    seq: 5,
    modelId: 'sn-882109',
    modelName: '出口带宽与网络容量预测模型',
    changeTime: '2026-10-12 10:15:00',
    success: '否',
    author: '王振',
    currentVer: 'v2.4',
    prevVer: 'v2.3',
    description: '超参拟合未达收敛标准，已自动触发版本保护隔离',
  },
  {
    seq: 6,
    modelId: 'SN-46567',
    modelName: '虚拟机算力与丢包故障预测模型',
    changeTime: '2026-10-11 14:30:00',
    success: '是',
    author: '赵琳',
    currentVer: 'v1.2',
    prevVer: 'v1.1',
    description: '针对呼池-虚拟015更新特征工程包',
  },
  {
    seq: 7,
    modelId: 'SN-8379952',
    modelName: '计费账务核心数据库模型',
    changeTime: '2026-10-10 09:15:00',
    success: '是',
    author: '张伟',
    currentVer: 'v2.0',
    prevVer: 'v1.8',
    description: '热加载 XGBoost 规则库并重训基线包络线',
  },
  {
    seq: 8,
    modelId: 'SN-775589',
    modelName: 'AI推理节点GPU显存预测模型',
    changeTime: '2026-10-09 17:00:00',
    success: '是',
    author: '刘洋',
    currentVer: 'v1.8',
    prevVer: 'v1.7',
    description: '优化显存碎片预测概率分布',
  },
];

/** 劣化模型监控初始列表 */
export const INITIAL_DEGRADED_MODELS: MlopsModelItem[] = [
  {
    modelId: 'sn-190001',
    problemType: '分类问题',
    dataName: '用户行为日志',
    dataType: '结构化数据',
    algorithmName: '随机森林',
    score: '0.85',
    status: '已劣化',
    version: 'v1.2',
    projectName: '用户行为分析',
    projectId: 'ME_02525',
  },
  {
    modelId: 'SN_654482',
    problemType: '回归预测',
    dataName: '销售额历史数据',
    dataType: '时序数据',
    algorithmName: 'XGBoost',
    score: '0.78',
    status: '已劣化',
    version: 'v2.0',
    projectName: '销售预测模型',
    projectId: 'ME_02526',
  },
  {
    modelId: 'No.99876',
    problemType: '异常检测',
    dataName: '服务器监控日志',
    dataType: '时序数据',
    algorithmName: 'Isolation Forest',
    score: '0.90',
    status: '已劣化',
    version: 'v1.5',
    projectName: '服务器异常检测',
    projectId: 'ME_02527',
  },
];

export interface MlopsModelSearch {
  modelId: string;
  projectId: string;
  problemType: string;
  dataType: string;
}

const matchesSearch = (value: string, search: string): boolean =>
  !search.trim() || value.toLowerCase().includes(search.trim().toLowerCase());

/** 模型版本管理与劣化模型监控共用的四条件筛选（任一条件为空时不限制该维度） */
export const filterMlopsModels = (
  list: MlopsModelItem[],
  search: MlopsModelSearch,
): MlopsModelItem[] =>
  list.filter(
    (item) =>
      matchesSearch(item.modelId, search.modelId) &&
      matchesSearch(item.projectId, search.projectId) &&
      matchesSearch(item.problemType, search.problemType) &&
      matchesSearch(item.dataType, search.dataType),
  );

/** 模型版本变更历史按模型ID与变更人两条件筛选 */
export const filterMlopsHistory = (
  list: MlopsHistoryItem[],
  modelIdSearch: string,
  authorSearch: string,
): MlopsHistoryItem[] =>
  list.filter(
    (item) =>
      matchesSearch(item.modelId, modelIdSearch) &&
      matchesSearch(item.author, authorSearch),
  );
