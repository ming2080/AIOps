import type {
  MetricAnomalyFilters,
  MetricAnomalyItem,
  MetricAnomalyModelType,
  MetricAnomalyPeriodOption,
  MetricAnomalyReportConfig,
  MetricAnomalySearchMode,
  MetricAnomalySearchModeOption,
  MetricAnomalySummary,
  MetricAnomalyTab,
} from '../types/aiops';

// Dataset 1: 单指标异常检测模型
export const SINGLE_METRIC_DATASET: MetricAnomalyItem[] = [
  { sn: 'SN-46567', regionCategory: '省级IT云', regionCenter: '华北二', resourcePool: '呼池', pod: '呼池-虚拟015', mgmtIp: '220.10.51.14', bizIp: '220.10.51.15', deviceModel: '--', deviceName: 'PC-001', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-8379952', regionCategory: '一级资源池', regionCenter: '华东一', resourcePool: '东莞资源池', pod: '东莞-kvm资源池', mgmtIp: '10.240.1.18', bizIp: '10.240.1.19', deviceModel: 'RH2288H', deviceName: 'SRV-Node-02', vendor: 'HUAWEI', bizSystem: 'IT云运维系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-775589', regionCategory: '省级IT云', regionCenter: '华南一', resourcePool: '广东资源池', pod: '东莞-二期-ironic-POD1资源池', mgmtIp: '10.240.2.10', bizIp: '10.240.2.11', deviceModel: 'CE12800', deviceName: 'Core-SW-02', vendor: '3COM', bizSystem: '核心交换系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-901234', regionCategory: '一级资源池', regionCenter: '东北', resourcePool: '北京资源池', pod: '二期一阶段POD7', mgmtIp: '10.240.3.45', bizIp: '10.240.3.46', deviceModel: 'SR6608', deviceName: 'GW-Router-01', vendor: 'A10', bizSystem: '网关路由系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-338210', regionCategory: '池外', regionCenter: '华中', resourcePool: '重庆资源池', pod: '东莞-vmware', mgmtIp: '10.240.4.88', bizIp: '10.240.4.89', deviceModel: 'R740', deviceName: 'App-Host-11', vendor: 'BEA', bizSystem: '应用托管系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-612988', regionCategory: '省级IT云', regionCenter: '华北一', resourcePool: '安徽资源池', pod: '东莞-ironic资源池', mgmtIp: '10.240.5.30', bizIp: '10.240.5.31', deviceModel: 'OceanStor', deviceName: 'SAN-Storage-03', vendor: 'DELL', bizSystem: 'SAN存储管理', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-882190', regionCategory: '省级IT云', regionCenter: '华北', resourcePool: '北京资源池', pod: '二期一阶段POD7', mgmtIp: '10.240.12.11', bizIp: '10.240.12.12', deviceModel: 'ProLiant', deviceName: 'Web-Front-05', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-102934', regionCategory: '一级资源池', regionCenter: '华中', resourcePool: '甘肃资源池', pod: '呼池-虚拟015', mgmtIp: '10.240.13.20', bizIp: '10.240.13.21', deviceModel: 'RH2288H', deviceName: 'DB-Primary-08', vendor: 'HUAWEI', bizSystem: '主数据库系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-440129', regionCategory: '池外', regionCenter: '东北', resourcePool: '呼池', pod: '呼池-虚拟015', mgmtIp: '10.240.14.33', bizIp: '10.240.14.34', deviceModel: 'N9K', deviceName: 'Edge-Gate-02', vendor: '3COM', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-559012', regionCategory: '省级IT云', regionCenter: '华南一', resourcePool: '广东资源池', pod: '东莞-二期-ironic-POD1资源池', mgmtIp: '10.240.15.40', bizIp: '10.240.15.41', deviceModel: 'A10-ADC', deviceName: 'LB-VIP-04', vendor: 'A10', bizSystem: '负载均衡系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-771209', regionCategory: '一级资源池', regionCenter: '华北一', resourcePool: '东莞资源池', pod: '东莞-kvm资源池', mgmtIp: '10.240.16.55', bizIp: '10.240.16.56', deviceModel: 'R740xd', deviceName: 'K8s-Worker-09', vendor: 'DELL', bizSystem: '容器调度系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-908123', regionCategory: '省级IT云', regionCenter: '华东一', resourcePool: '安徽资源池', pod: '东莞-vmware', mgmtIp: '10.240.17.60', bizIp: '10.240.17.61', deviceModel: 'RH2288H', deviceName: 'Auth-Server-01', vendor: 'BEA', bizSystem: '统一认证系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-110293', regionCategory: '省级IT云', regionCenter: '华北二', resourcePool: '呼池', pod: '呼池-虚拟015', mgmtIp: '10.240.30.11', bizIp: '10.240.30.12', deviceModel: 'R740', deviceName: 'Huchia-KVM-Node01', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-110294', regionCategory: '省级IT云', regionCenter: '华北二', resourcePool: '呼池', pod: '呼池-虚拟015', mgmtIp: '10.240.30.13', bizIp: '10.240.30.14', deviceModel: 'RH2288H', deviceName: 'Huchia-KVM-Node02', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-110295', regionCategory: '一级资源池', regionCenter: '华中', resourcePool: '重庆资源池', pod: '东莞-vmware', mgmtIp: '10.240.30.15', bizIp: '10.240.30.16', deviceModel: 'CE12800', deviceName: 'Chongqing-Switch-01', vendor: 'HUAWEI', bizSystem: '网管系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
  { sn: 'SN-110296', regionCategory: '池外', regionCenter: '华东一', resourcePool: '安徽资源池', pod: '东莞-ironic资源池', mgmtIp: '10.240.30.17', bizIp: '10.240.30.18', deviceModel: 'OceanStor', deviceName: 'Anhui-Storage-01', vendor: 'DELL', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'single' },
];

// Dataset 2: 动态阈值模型 (Matches user screenshot: 重庆资源池 / 东莞-vmware / BMC / 省级IT云 / 华北)
export const DYNAMIC_THRESHOLD_DATASET: MetricAnomalyItem[] = [
  { sn: 'SN-CQ-88201', regionCategory: '省级IT云', regionCenter: '华北', resourcePool: '重庆资源池', pod: '东莞-vmware', mgmtIp: '10.240.6.11', bizIp: '10.240.6.12', deviceModel: 'RH2288H', deviceName: 'Chongqing-KVM-Node01', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-CQ-88202', regionCategory: '省级IT云', regionCenter: '华北', resourcePool: '重庆资源池', pod: '东莞-vmware', mgmtIp: '10.240.6.13', bizIp: '10.240.6.14', deviceModel: 'RH2288H', deviceName: 'Chongqing-KVM-Node02', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-CQ-88203', regionCategory: '省级IT云', regionCenter: '华北', resourcePool: '重庆资源池', pod: '东莞-vmware', mgmtIp: '10.240.6.15', bizIp: '10.240.6.16', deviceModel: 'R740', deviceName: 'Chongqing-DB-Cluster01', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-CQ-88204', regionCategory: '省级IT云', regionCenter: '华北', resourcePool: '重庆资源池', pod: '东莞-vmware', mgmtIp: '10.240.6.17', bizIp: '10.240.6.18', deviceModel: 'SR6608', deviceName: 'Chongqing-GW-Router02', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-DG-10922', regionCategory: '一级资源池', regionCenter: '华北一', resourcePool: '东莞资源池', pod: '东莞-kvm资源池', mgmtIp: '10.240.7.20', bizIp: '10.240.7.21', deviceModel: 'CE12800', deviceName: 'Dongguan-Core-SW01', vendor: 'HUAWEI', bizSystem: '核心交换系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-BJ-30219', regionCategory: '省级IT云', regionCenter: '东北', resourcePool: '北京资源池', pod: '二期一阶段POD7', mgmtIp: '10.240.8.50', bizIp: '10.240.8.51', deviceModel: 'R740', deviceName: 'Beijing-Compute-Node', vendor: 'DELL', bizSystem: '云计算节点', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-AH-55102', regionCategory: '池外', regionCenter: '华中', resourcePool: '安徽资源池', pod: '东莞-ironic资源池', mgmtIp: '10.240.9.33', bizIp: '10.240.9.34', deviceModel: 'SR6608', deviceName: 'Anhui-GW-Router', vendor: 'A10', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-GD-99120', regionCategory: '一级资源池', regionCenter: '华南一', resourcePool: '广东资源池', pod: '东莞-二期-ironic-POD1资源池', mgmtIp: '10.240.10.88', bizIp: '10.240.10.89', deviceModel: 'OceanStor', deviceName: 'Guangdong-SAN-Storage', vendor: '3COM', bizSystem: '存储服务', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-GS-22101', regionCategory: '省级IT云', regionCenter: '华中', resourcePool: '甘肃资源池', pod: '呼池-虚拟015', mgmtIp: '10.240.18.10', bizIp: '10.240.18.11', deviceModel: 'ProLiant', deviceName: 'Gansu-Edge-Host01', vendor: 'BEA', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-CQ-88205', regionCategory: '省级IT云', regionCenter: '华北', resourcePool: '重庆资源池', pod: '东莞-vmware', mgmtIp: '10.240.6.19', bizIp: '10.240.6.20', deviceModel: 'RH2288H', deviceName: 'Chongqing-Web-Proxy03', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-BJ-30220', regionCategory: '一级资源池', regionCenter: '东北', resourcePool: '北京资源池', pod: '二期一阶段POD7', mgmtIp: '10.240.19.40', bizIp: '10.240.19.41', deviceModel: 'RH2288H-GPU', deviceName: 'Beijing-GPU-Cluster01', vendor: 'HUAWEI', bizSystem: 'AI计算平台', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-DG-10923', regionCategory: '一级资源池', regionCenter: '华北一', resourcePool: '东莞资源池', pod: '东莞-kvm资源池', mgmtIp: '10.240.20.50', bizIp: '10.240.20.51', deviceModel: 'CE12800', deviceName: 'Dongguan-Spine-SW02', vendor: '3COM', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-GD-99121', regionCategory: '省级IT云', regionCenter: '华南一', resourcePool: '广东资源池', pod: '东莞-二期-ironic-POD1资源池', mgmtIp: '10.240.21.80', bizIp: '10.240.21.81', deviceModel: 'R740', deviceName: 'Guangdong-Compute-Node04', vendor: 'DELL', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-AH-55103', regionCategory: '池外', regionCenter: '华中', resourcePool: '安徽资源池', pod: '东莞-ironic资源池', mgmtIp: '10.240.22.90', bizIp: '10.240.22.91', deviceModel: 'OceanStor', deviceName: 'Anhui-DB-Backup02', vendor: 'A10', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-CQ-88206', regionCategory: '省级IT云', regionCenter: '华北', resourcePool: '重庆资源池', pod: '东莞-vmware', mgmtIp: '10.240.6.21', bizIp: '10.240.6.22', deviceModel: 'RH2288H', deviceName: 'Chongqing-AppServer-05', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
  { sn: 'SN-CQ-88207', regionCategory: '省级IT云', regionCenter: '华北', resourcePool: '重庆资源池', pod: '东莞-vmware', mgmtIp: '10.240.6.23', bizIp: '10.240.6.24', deviceModel: 'R740', deviceName: 'Chongqing-Redis-Master', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'dynamic' },
];

// Dataset 3: 多指标异常检测模型
export const MULTI_METRIC_DATASET: MetricAnomalyItem[] = [
  { sn: 'SN-MULTI-001', regionCategory: '省级IT云', regionCenter: '华北一', resourcePool: '安徽资源池', pod: '东莞-vmware', mgmtIp: '10.240.11.10', bizIp: '10.240.11.11', deviceModel: 'ProLiant', deviceName: 'MultiVar-AppCluster-01', vendor: 'BEA', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-002', regionCategory: '一级资源池', regionCenter: '华北', resourcePool: '东莞资源池', pod: '东莞-kvm资源池', mgmtIp: '10.240.11.12', bizIp: '10.240.11.13', deviceModel: 'RH2288H', deviceName: 'MultiVar-DBCluster-02', vendor: 'HUAWEI', bizSystem: '核心数据库系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-003', regionCategory: '池外', regionCenter: '华中', resourcePool: '重庆资源池', pod: '东莞-vmware', mgmtIp: '10.240.11.14', bizIp: '10.240.11.15', deviceModel: 'R740', deviceName: 'MultiVar-K8sMaster-01', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-004', regionCategory: '省级IT云', regionCenter: '华南一', resourcePool: '广东资源池', pod: '东莞-二期-ironic-POD1资源池', mgmtIp: '10.240.11.16', bizIp: '10.240.11.17', deviceModel: 'CE12800', deviceName: 'MultiVar-BorderGateway', vendor: '3COM', bizSystem: '边界网关系统', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-005', regionCategory: '一级资源池', regionCenter: '东北', resourcePool: '北京资源池', pod: '二期一阶段POD7', mgmtIp: '10.240.11.18', bizIp: '10.240.11.19', deviceModel: 'SR6608', deviceName: 'MultiVar-EdgeNode-05', vendor: 'A10', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-006', regionCategory: '省级IT云', regionCenter: '华北二', resourcePool: '呼池', pod: '呼池-虚拟015', mgmtIp: '10.240.23.10', bizIp: '10.240.23.11', deviceModel: 'RH2288H', deviceName: 'MultiVar-HadoopMaster-01', vendor: 'DELL', bizSystem: '大数据平台', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-007', regionCategory: '池外', regionCenter: '华中', resourcePool: '甘肃资源池', pod: '呼池-虚拟015', mgmtIp: '10.240.24.20', bizIp: '10.240.24.21', deviceModel: 'OceanStor', deviceName: 'MultiVar-StorageArray-02', vendor: 'BEA', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-008', regionCategory: '一级资源池', regionCenter: '华东一', resourcePool: '广东资源池', pod: '东莞-二期-ironic-POD1资源池', mgmtIp: '10.240.25.30', bizIp: '10.240.25.31', deviceModel: 'CE12800', deviceName: 'MultiVar-SpineSwitch-04', vendor: 'HUAWEI', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-009', regionCategory: '省级IT云', regionCenter: '华北', resourcePool: '重庆资源池', pod: '东莞-vmware', mgmtIp: '10.240.26.40', bizIp: '10.240.26.41', deviceModel: 'R740', deviceName: 'MultiVar-KafkaWorker-08', vendor: 'BMC', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-010', regionCategory: '一级资源池', regionCenter: '东北', resourcePool: '北京资源池', pod: '二期一阶段POD7', mgmtIp: '10.240.27.50', bizIp: '10.240.27.51', deviceModel: 'A10-ADC', deviceName: 'MultiVar-LoadBalancer-02', vendor: 'A10', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-011', regionCategory: '池外', regionCenter: '华北一', resourcePool: '安徽资源池', pod: '东莞-ironic资源池', mgmtIp: '10.240.28.60', bizIp: '10.240.28.61', deviceModel: 'ProLiant', deviceName: 'MultiVar-RedisCluster-03', vendor: '3COM', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-012', regionCategory: '省级IT云', regionCenter: '华南一', resourcePool: '东莞资源池', pod: '东莞-ironic资源池', mgmtIp: '10.240.29.70', bizIp: '10.240.29.71', deviceModel: 'RH2288H', deviceName: 'MultiVar-ESComputeNode-06', vendor: 'DELL', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-013', regionCategory: '省级IT云', regionCenter: '华北一', resourcePool: '安徽资源池', pod: '东莞-vmware', mgmtIp: '10.240.31.10', bizIp: '10.240.31.11', deviceModel: 'ProLiant', deviceName: 'MultiVar-SearchService-01', vendor: 'BEA', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
  { sn: 'SN-MULTI-014', regionCategory: '省级IT云', regionCenter: '华北一', resourcePool: '安徽资源池', pod: '东莞-vmware', mgmtIp: '10.240.31.12', bizIp: '10.240.31.13', deviceModel: 'RH2288H', deviceName: 'MultiVar-InferenceEngine-02', vendor: 'HUAWEI', bizSystem: '', osType: 'Linux', osVersion: '78.6.0.0', modelType: 'multi' },
];

/** 三类模型数据集按页签索引，页签条数由各数据集长度推导 */
export const METRIC_ANOMALY_DATASETS: Record<MetricAnomalyModelType, MetricAnomalyItem[]> = {
  single: SINGLE_METRIC_DATASET,
  dynamic: DYNAMIC_THRESHOLD_DATASET,
  multi: MULTI_METRIC_DATASET,
};

/** 模型页签：文案、算法说明与切换时的默认筛选共用一份配置 */
export const METRIC_ANOMALY_TABS: MetricAnomalyTab[] = [
  {
    id: 'single',
    label: '单指标异常检测模型',
    algorithmLabel: '单指标 (Prophet)',
    engineLabel: 'Prophet 单指标时序分解',
    defaultFilters: { regionCategory: '省级IT云', regionCenter: '华北二', resourcePool: '呼池', pod: 'ALL', vendor: 'ALL' },
  },
  {
    id: 'dynamic',
    label: '动态阈值模型',
    algorithmLabel: '动态阈值 (3Sigma+Envelope)',
    engineLabel: '3Sigma 动态包络预测',
    defaultFilters: { regionCategory: '省级IT云', regionCenter: '华北', resourcePool: '重庆资源池', pod: '东莞-vmware', vendor: 'BMC' },
  },
  {
    id: 'multi',
    label: '多指标异常检测模型',
    algorithmLabel: '多指标 (IsolationForest)',
    engineLabel: 'IsolationForest 多维联合特征',
    defaultFilters: { regionCategory: '省级IT云', regionCenter: '华北一', resourcePool: '安徽资源池', pod: 'ALL', vendor: 'ALL' },
  },
];

/** 报告统计周期：未选择时默认近 3 天，与页面提示一致 */
export const METRIC_ANOMALY_PERIOD_OPTIONS: MetricAnomalyPeriodOption[] = [
  { value: '', label: '请选择统计周期', days: 3 },
  { value: '3d', label: '近3天', days: 3 },
  { value: '7d', label: '近7天', days: 7 },
  { value: '30d', label: '近30天', days: 30 },
];

/** 精确查询方式：选定方式后只匹配对应字段，未选时三字段任一命中 */
export const METRIC_ANOMALY_SEARCH_MODES: MetricAnomalySearchModeOption[] = [
  { id: 'all', label: '请选择查询方式' },
  { id: 'sn', label: '按序列号' },
  { id: 'ip', label: '按设备IP' },
  { id: 'name', label: '按设备名称' },
];

/** AI 异常发现报告模板参数 */
export const METRIC_ANOMALY_REPORT_CONFIG: MetricAnomalyReportConfig = {
  checkTime: '2026-10-16 14:30:00',
  outlierNoisePercent: 0.08,
  checkPointsPerDay: 14400,
  outlierPoints: 0,
  confidencePercent: 99.2,
};

const ALL_METRIC_ITEMS: MetricAnomalyItem[] = [
  ...SINGLE_METRIC_DATASET,
  ...DYNAMIC_THRESHOLD_DATASET,
  ...MULTI_METRIC_DATASET,
];

/** 筛选维度选项由三类数据集并集的实际取值去重推导，不再手写 */
export function metricAnomalyOptions(
  key: 'regionCategory' | 'regionCenter' | 'resourcePool' | 'pod' | 'vendor',
): string[] {
  return Array.from(new Set(ALL_METRIC_ITEMS.map((item) => item[key])));
}

function matchesSearch(item: MetricAnomalyItem, mode: MetricAnomalySearchMode, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (mode === 'sn') return item.sn.toLowerCase().includes(q);
  if (mode === 'ip') return item.mgmtIp.includes(q) || item.bizIp.includes(q);
  if (mode === 'name') return item.deviceName.toLowerCase().includes(q);
  return (
    item.sn.toLowerCase().includes(q) ||
    item.deviceName.toLowerCase().includes(q) ||
    item.mgmtIp.includes(q) ||
    item.bizIp.includes(q)
  );
}

/** 五维筛选与精确查询真实过滤，'ALL' 表示该维度不过滤 */
export function filterMetricAnomalyItems(
  items: MetricAnomalyItem[],
  filters: MetricAnomalyFilters,
  searchMode: MetricAnomalySearchMode,
  searchQuery: string,
): MetricAnomalyItem[] {
  return items.filter((item) => {
    if (filters.regionCategory !== 'ALL' && filters.regionCategory !== item.regionCategory) return false;
    if (filters.regionCenter !== 'ALL' && filters.regionCenter !== item.regionCenter) return false;
    if (filters.resourcePool !== 'ALL' && filters.resourcePool !== item.resourcePool) return false;
    if (filters.pod !== 'ALL' && filters.pod !== item.pod) return false;
    if (filters.vendor !== 'ALL' && filters.vendor !== item.vendor) return false;
    return matchesSearch(item, searchMode, searchQuery);
  });
}

/** 筛选结果汇总：厂商/资源池/POD 去重数、业务系统标注率与最多厂商全部由记录推导 */
export function summarizeMetricAnomalyItems(items: MetricAnomalyItem[]): MetricAnomalySummary {
  const vendorCounts = new Map<string, number>();
  items.forEach((item) => vendorCounts.set(item.vendor, (vendorCounts.get(item.vendor) ?? 0) + 1));
  const topVendor = Array.from(vendorCounts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)[0] ?? null;
  const bizSystemFilled = items.filter((item) => item.bizSystem?.trim()).length;
  return {
    total: items.length,
    vendorCount: vendorCounts.size,
    resourcePoolCount: new Set(items.map((item) => item.resourcePool)).size,
    podCount: new Set(items.map((item) => item.pod)).size,
    bizSystemFilled,
    bizSystemRate: items.length ? Math.round((bizSystemFilled / items.length) * 1000) / 10 : 0,
    topVendor,
  };
}

/** 当前统计周期选项，未匹配时回退到默认近 3 天 */
export function metricAnomalyPeriod(period: string): MetricAnomalyPeriodOption {
  return METRIC_ANOMALY_PERIOD_OPTIONS.find((option) => option.value === period) ?? METRIC_ANOMALY_PERIOD_OPTIONS[0];
}
