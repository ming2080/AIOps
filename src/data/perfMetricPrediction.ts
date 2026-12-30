import type {
  PerfCategoryKey,
  PerfFilterCriteria,
  PerfFilterField,
  PerfFilterOption,
  PerfPageConfig,
  PerfRecord,
  PerfSummary,
} from '../types/aiops';

export type { PerfCategoryKey, PerfRecord };

/** 性能指标预测：左侧监控分类（顺序即菜单顺序，计数由记录推导） */
export const PERF_CATEGORIES: { id: PerfCategoryKey; label: string }[] = [
  { id: 'cloud_host', label: '云主机监控' },
  { id: 'network_dev', label: '网络设备监控' },
  { id: 'security_dev', label: '安全设备监控' },
  { id: 'sdn_dev', label: 'SDN监控' },
  { id: 'storage_dev', label: '存储监控' },
  { id: 'vcenter_dev', label: 'Vcenter监控' },
];

// 多维度分类真实数据集合
export const ALL_PERF_RECORDS: PerfRecord[] = [
  // 1. 云主机监控
  {
    sn: 'SN-46567',
    regionCategory: '省级IT云',
    regionCenter: '华北二',
    resourcePool: '呼池',
    pod: '呼池-虚拟015',
    mgmtIp: '220.10.51.15',
    bizIp: '10.240.51.15',
    model: 'RH2288 V5',
    name: 'Server-Host-46567',
    vendor: '华为',
    bizSystem: 'CRM',
    osType: 'Linux',
    osVer: '63.5.28',
    monitoredMetricsCount: 14,
    enabledModelsCount: 6,
    categoryKey: 'cloud_host',
  },
  {
    sn: 'SN-8379952',
    regionCategory: '省级IT云',
    regionCenter: '华北二',
    resourcePool: '呼池',
    pod: '呼池-虚拟023',
    mgmtIp: '220.10.52.23',
    bizIp: '10.240.52.23',
    model: 'R740',
    name: 'Server-Billing-02',
    vendor: 'Dell',
    bizSystem: '计费账务',
    osType: 'Linux',
    osVer: '7.9.2009',
    monitoredMetricsCount: 12,
    enabledModelsCount: 5,
    categoryKey: 'cloud_host',
  },
  {
    sn: 'SN-775589',
    regionCategory: '一级资源池',
    regionCenter: '华东一',
    resourcePool: '北京资源池',
    pod: '东莞-ironic资源池',
    mgmtIp: '192.168.10.42',
    bizIp: '10.128.10.42',
    model: 'NF5280M6',
    name: 'Edge-GPU-01',
    vendor: '浪潮',
    bizSystem: 'AI推理调度',
    osType: 'Linux',
    osVer: 'Ubuntu 22.04',
    monitoredMetricsCount: 18,
    enabledModelsCount: 8,
    categoryKey: 'cloud_host',
  },
  {
    sn: 'SN-991204',
    regionCategory: '池外',
    regionCenter: '华中',
    resourcePool: '安徽资源池',
    pod: '东莞-kvm资源池',
    mgmtIp: '172.16.80.12',
    bizIp: '10.16.80.12',
    model: 'PowerEdge R650',
    name: 'App-Portal-04',
    vendor: 'BMC',
    bizSystem: '统一门户',
    osType: 'Linux',
    osVer: 'CentOS 8.4',
    monitoredMetricsCount: 10,
    enabledModelsCount: 4,
    categoryKey: 'cloud_host',
  },

  // 2. 网络设备监控
  {
    sn: 'NET-SW-9001',
    regionCategory: '一级资源池',
    regionCenter: '东北',
    resourcePool: '东莞资源池',
    pod: '二期一阶段POD7',
    mgmtIp: '10.200.1.1',
    bizIp: '10.200.1.254',
    model: 'CloudEngine 12800',
    name: 'Core-Switch-01',
    vendor: '华为',
    bizSystem: '核心数据网',
    osType: 'VRP',
    osVer: 'V800R012',
    monitoredMetricsCount: 24,
    enabledModelsCount: 10,
    categoryKey: 'network_dev',
  },
  {
    sn: 'NET-RT-6012',
    regionCategory: '省级IT云',
    regionCenter: '华北',
    resourcePool: '重庆资源池',
    pod: '东莞-二期-ironic-POD1资源池',
    mgmtIp: '10.200.2.1',
    bizIp: '10.200.2.254',
    model: 'S12700',
    name: 'Agg-Router-02',
    vendor: '3COM',
    bizSystem: '骨干传输网',
    osType: 'Comware',
    osVer: 'V7.1.070',
    monitoredMetricsCount: 20,
    enabledModelsCount: 7,
    categoryKey: 'network_dev',
  },

  // 3. 安全设备监控
  {
    sn: 'SEC-FW-8088',
    regionCategory: '省级IT云',
    regionCenter: '华北一',
    resourcePool: '广东资源池',
    pod: '东莞-vmware',
    mgmtIp: '192.168.100.1',
    bizIp: '10.100.0.1',
    model: 'USG6600E',
    name: 'Boundary-FW-01',
    vendor: 'BEA',
    bizSystem: '安全审计平台',
    osType: 'EudemonOS',
    osVer: 'V600R007',
    monitoredMetricsCount: 16,
    enabledModelsCount: 6,
    categoryKey: 'security_dev',
  },
  {
    sn: 'SEC-WAF-3021',
    regionCategory: '池外',
    regionCenter: '华中',
    resourcePool: '甘肃资源池',
    pod: '东莞-ironic资源池',
    mgmtIp: '192.168.100.25',
    bizIp: '10.100.0.25',
    model: 'WAF-5000',
    name: 'Web-WAF-Node-02',
    vendor: 'A10',
    bizSystem: 'Web应用防火墙',
    osType: 'ACOS',
    osVer: '4.1.4-P5',
    monitoredMetricsCount: 15,
    enabledModelsCount: 5,
    categoryKey: 'security_dev',
  },

  // 4. SDN监控
  {
    sn: 'SDN-CTL-1001',
    regionCategory: '一级资源池',
    regionCenter: '华北一',
    resourcePool: '东莞资源池',
    pod: '东莞-kvm资源池',
    mgmtIp: '10.240.2.20',
    bizIp: '10.240.2.120',
    model: 'Agile Controller-DCN',
    name: 'SDN-Cluster-Master',
    vendor: '华为',
    bizSystem: '软件定义网络',
    osType: 'Linux',
    osVer: 'EulerOS 2.0',
    monitoredMetricsCount: 22,
    enabledModelsCount: 9,
    categoryKey: 'sdn_dev',
  },
  {
    sn: 'SDN-GW-0042',
    regionCategory: '省级IT云',
    regionCenter: '东北',
    resourcePool: '安徽资源池',
    pod: '二期一阶段POD7',
    mgmtIp: '10.240.2.21',
    bizIp: '10.240.2.121',
    model: 'vGateway-V3',
    name: 'SDN-Border-Gateway',
    vendor: '3COM',
    bizSystem: '云网络网关',
    osType: 'Linux',
    osVer: '63.5.28',
    monitoredMetricsCount: 19,
    enabledModelsCount: 7,
    categoryKey: 'sdn_dev',
  },

  // 5. 存储监控
  {
    sn: 'STOR-SAN-8800',
    regionCategory: '一级资源池',
    regionCenter: '华北',
    resourcePool: '北京资源池',
    pod: '东莞-二期-ironic-POD1资源池',
    mgmtIp: '10.10.30.15',
    bizIp: '10.10.30.115',
    model: 'OceanStor 18800 V5',
    name: 'SAN-Storage-Array-01',
    vendor: '华为',
    bizSystem: '核心分布式数据库存储',
    osType: 'OceanStor OS',
    osVer: 'V500R007',
    monitoredMetricsCount: 26,
    enabledModelsCount: 11,
    categoryKey: 'storage_dev',
  },
  {
    sn: 'STOR-NAS-5500',
    regionCategory: '池外',
    regionCenter: '华中',
    resourcePool: '重庆资源池',
    pod: '东莞-vmware',
    mgmtIp: '10.10.30.16',
    bizIp: '10.10.30.116',
    model: 'FAS8300',
    name: 'NAS-FileShare-Node',
    vendor: 'BMC',
    bizSystem: '归档与共享文件存储',
    osType: 'ONTAP',
    osVer: '9.8P4',
    monitoredMetricsCount: 14,
    enabledModelsCount: 5,
    categoryKey: 'storage_dev',
  },

  // 6. Vcenter监控
  {
    sn: 'VCENTER-VC-01',
    regionCategory: '省级IT云',
    regionCenter: '华北二',
    resourcePool: '广东资源池',
    pod: '东莞-vmware',
    mgmtIp: '10.50.1.100',
    bizIp: '10.50.1.200',
    model: 'vCenter Server Appliance',
    name: 'vCenter-Cluster-Center',
    vendor: 'BEA',
    bizSystem: '虚拟化管理集群',
    osType: 'Photon OS',
    osVer: '7.0U3',
    monitoredMetricsCount: 30,
    enabledModelsCount: 12,
    categoryKey: 'vcenter_dev',
  },
  {
    sn: 'VCENTER-ESXI-08',
    regionCategory: '一级资源池',
    regionCenter: '东北',
    resourcePool: '甘肃资源池',
    pod: '东莞-kvm资源池',
    mgmtIp: '10.50.1.108',
    bizIp: '10.50.1.208',
    model: 'ESXi Host Pro',
    name: 'ESXi-Hypervisor-Node08',
    vendor: 'A10',
    bizSystem: 'VMware计算宿主机',
    osType: 'VMkernel',
    osVer: '7.0.3-20328353',
    monitoredMetricsCount: 25,
    enabledModelsCount: 9,
    categoryKey: 'vcenter_dev',
  },
];

/** 某分类下的记录数，由记录列表推导 */
export const countPerfRecordsByCategory = (category: PerfCategoryKey): number =>
  ALL_PERF_RECORDS.filter((rec) => rec.categoryKey === category).length;

/** 性能指标预测页配置：默认值、统计周期/精确查询选项与文案集中维护 */
export const PERF_PAGE_CONFIG: PerfPageConfig = {
  defaultCategory: 'cloud_host',
  allLabel: '全部',
  sidebarTitle: 'IaaS平台异常发现',
  panelTitle: '筛选对象指标模型',
  periodOptions: ['近24小时', '近3天', '近7天', '近30天'],
  periodPlaceholder: '请选择统计周期',
  periodHint: '(如不选择统计周期，默认查询近3天结果数据)',
  exactTypeOptions: ['按序列号', '按管理IP', '按设备名称', '按业务系统'],
  exactTypePlaceholder: '请选择查询方式',
  startTimePlaceholder: '请输入起始时间',
  endTimePlaceholder: '请输入结束时间',
  exactQueryPlaceholder: '请输入查询内容',
  emptyText: '暂无匹配的对象指标模型记录，请重新调整筛选条件',
  toastDurationMs: 3000,
  filterRows: [
    { field: 'regionCategory', label: '区域分类' },
    { field: 'regionCenter', label: '区域中心' },
    { field: 'resourcePool', label: '资源池' },
    { field: 'pod', label: 'POD' },
    { field: 'vendor', label: '设备厂家' },
  ],
};

/** 某分类下的全部记录（筛选选项的作用域，切换分类后选项随之联动） */
export const perfRecordsByCategory = (category: PerfCategoryKey): PerfRecord[] =>
  ALL_PERF_RECORDS.filter((rec) => rec.categoryKey === category);

/** 筛选选项：'全部' + 作用域记录中该字段的去重值（按首次出现顺序） */
export const perfFilterOptions = (
  field: PerfFilterField,
  records: PerfRecord[] = ALL_PERF_RECORDS,
): string[] => [
  PERF_PAGE_CONFIG.allLabel,
  ...Array.from(new Set(records.map((rec) => rec[field]))),
];

/** 带计数的筛选选项：计数只统计当前分类作用域内的记录 */
export const perfFilterOptionsWithCounts = (
  field: PerfFilterField,
  records: PerfRecord[],
): PerfFilterOption[] =>
  perfFilterOptions(field, records).map((value) => ({
    value,
    count:
      value === PERF_PAGE_CONFIG.allLabel
        ? records.length
        : records.filter((rec) => rec[field] === value).length,
  }));

/** 五维筛选 + 精确查询的共用过滤：精确查询按方式匹配单字段，全部则跨四字段 */
export const filterPerfRecords = (
  records: PerfRecord[],
  criteria: PerfFilterCriteria,
): PerfRecord[] => {
  const q = criteria.exactQuery.trim().toLowerCase();
  return records.filter((rec) => {
    if (rec.categoryKey !== criteria.categoryKey) return false;
    for (const { field } of PERF_PAGE_CONFIG.filterRows) {
      if (criteria[field] !== PERF_PAGE_CONFIG.allLabel && rec[field] !== criteria[field]) {
        return false;
      }
    }
    if (!q) return true;
    const exactFields: Record<string, string> = {
      按序列号: rec.sn,
      按管理IP: rec.mgmtIp,
      按设备名称: rec.name,
      按业务系统: rec.bizSystem,
    };
    const target = exactFields[criteria.exactType];
    if (target !== undefined) return target.toLowerCase().includes(q);
    return Object.values(exactFields).some((value) => value.toLowerCase().includes(q));
  });
};

/** 筛选后汇总：合计、均值、模型覆盖率、去重数与最多厂家全部由传入列表推导 */
export const summarizePerfRecords = (records: PerfRecord[]): PerfSummary => {
  const metricsTotal = records.reduce((sum, rec) => sum + rec.monitoredMetricsCount, 0);
  const modelsTotal = records.reduce((sum, rec) => sum + rec.enabledModelsCount, 0);
  const vendorCounts = new Map<string, number>();
  for (const rec of records) vendorCounts.set(rec.vendor, (vendorCounts.get(rec.vendor) ?? 0) + 1);
  const topVendorEntry = [...vendorCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const maxMetricsRecord = records.reduce<PerfRecord | null>(
    (best, rec) => (!best || rec.monitoredMetricsCount > best.monitoredMetricsCount ? rec : best),
    null,
  );
  return {
    total: records.length,
    metricsTotal,
    modelsTotal,
    avgMetrics: records.length ? metricsTotal / records.length : null,
    avgModels: records.length ? modelsTotal / records.length : null,
    modelCoverage: metricsTotal ? (modelsTotal / metricsTotal) * 100 : null,
    vendorCount: vendorCounts.size,
    podCount: new Set(records.map((rec) => rec.pod)).size,
    bizSystemCount: new Set(records.map((rec) => rec.bizSystem)).size,
    topVendor: topVendorEntry?.[0] ?? null,
    topVendorCount: topVendorEntry?.[1] ?? 0,
    maxMetricsName: maxMetricsRecord?.name ?? null,
    maxMetricsCount: maxMetricsRecord?.monitoredMetricsCount ?? 0,
  };
};
