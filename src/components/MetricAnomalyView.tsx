import React, { useState, useMemo } from 'react';
import {
  Search,
  RotateCcw,
  ChevronDown,
  Activity,
  CheckCircle2,
} from 'lucide-react';
import { ModelBoardView } from './ModelBoardView';
import { MetricAnomalyReportModal } from './MetricAnomalyReportModal';
import { MetricAnomalyFilterRow } from './MetricAnomalyFilterRow';
import {
  METRIC_ANOMALY_DATASETS,
  METRIC_ANOMALY_PERIOD_OPTIONS,
  METRIC_ANOMALY_SEARCH_MODES,
  METRIC_ANOMALY_TABS,
  filterMetricAnomalyItems,
  metricAnomalyOptions,
  summarizeMetricAnomalyItems,
} from '../data/metricAnomaly';
import type {
  MetricAnomalyFilters,
  MetricAnomalyItem,
  MetricAnomalyModelType,
  MetricAnomalySearchMode,
} from '../types/aiops';

const REGION_CATEGORY_OPTIONS = metricAnomalyOptions('regionCategory');
const REGION_CENTER_OPTIONS = metricAnomalyOptions('regionCenter');
const RESOURCE_POOL_OPTIONS = metricAnomalyOptions('resourcePool');
const POD_OPTIONS = metricAnomalyOptions('pod');
const VENDOR_OPTIONS = metricAnomalyOptions('vendor');

interface MetricAnomalyViewProps {
  onOpenModelBoard?: () => void;
}

export const MetricAnomalyView: React.FC<MetricAnomalyViewProps> = ({ onOpenModelBoard }) => {
  // Top model tabs ('single' | 'dynamic' | 'multi')
  const [modelTypeTab, setModelTypeTab] = useState<MetricAnomalyModelType>('single');

  // Dimension filter states (Allowing 'ALL' or specific option)，初始值与单指标页签默认筛选一致
  const initialFilters = METRIC_ANOMALY_TABS[0].defaultFilters;
  const [selectedRegionCategory, setSelectedRegionCategory] = useState<string>(initialFilters.regionCategory);
  const [selectedRegionCenter, setSelectedRegionCenter] = useState<string>(initialFilters.regionCenter);
  const [selectedResourcePool, setSelectedResourcePool] = useState<string>(initialFilters.resourcePool);
  const [selectedPod, setSelectedPod] = useState<string>(initialFilters.pod);
  const [selectedVendor, setSelectedVendor] = useState<string>(initialFilters.vendor);

  const [period, setPeriod] = useState('');
  const [searchMode, setSearchMode] = useState<MetricAnomalySearchMode>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal states
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [activeReportItem, setActiveReportItem] = useState<MetricAnomalyItem | null>(null);

  const [isKanbanModalOpen, setIsKanbanModalOpen] = useState(false);
  const [activeKanbanItem, setActiveKanbanItem] = useState<MetricAnomalyItem | null>(null);

  const [notificationToast, setNotificationToast] = useState<string | null>(null);

  const activeTab = METRIC_ANOMALY_TABS.find((tab) => tab.id === modelTypeTab) ?? METRIC_ANOMALY_TABS[0];
  const activeDataset = METRIC_ANOMALY_DATASETS[modelTypeTab];

  const filters: MetricAnomalyFilters = {
    regionCategory: selectedRegionCategory,
    regionCenter: selectedRegionCenter,
    resourcePool: selectedResourcePool,
    pod: selectedPod,
    vendor: selectedVendor,
  };

  // Reactive filtering logic：五维筛选与精确查询方式真实过滤
  const filteredDisplayItems = useMemo(
    () => filterMetricAnomalyItems(activeDataset, filters, searchMode, searchQuery),
    [activeDataset, selectedRegionCategory, selectedRegionCenter, selectedResourcePool, selectedPod, selectedVendor, searchMode, searchQuery],
  );

  const summary = useMemo(
    () => summarizeMetricAnomalyItems(filteredDisplayItems),
    [filteredDisplayItems],
  );

  // Handle Tab Switch：默认筛选随页签配置一并生效
  const handleModelTabSwitch = (tab: MetricAnomalyModelType) => {
    setModelTypeTab(tab);
    const defaults = METRIC_ANOMALY_TABS.find((item) => item.id === tab)?.defaultFilters;
    if (!defaults) return;
    setSelectedRegionCategory(defaults.regionCategory);
    setSelectedRegionCenter(defaults.regionCenter);
    setSelectedResourcePool(defaults.resourcePool);
    setSelectedPod(defaults.pod);
    setSelectedVendor(defaults.vendor);
  };

  // Handle Reset Filters
  const handleResetFilters = () => {
    setSelectedRegionCategory('ALL');
    setSelectedRegionCenter('ALL');
    setSelectedResourcePool('ALL');
    setSelectedPod('ALL');
    setSelectedVendor('ALL');
    setSearchQuery('');
    setSearchMode('all');
    setPeriod('');
    setNotificationToast('已重置所有筛选条件');
    setTimeout(() => setNotificationToast(null), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header Title */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          <span>指标异常发现</span>
        </h2>
        <div className="text-xs text-slate-400 font-mono">
          控制台数据实时对齐：<span className="text-cyan-400 font-bold">2026-10-16</span>
        </div>
      </div>

      {/* Main Layout: Left Sidebar + Right Filter and Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar Menu */}
        <div className="lg:col-span-2 bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-4">
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer">
              <ChevronDown className="w-3.5 h-3.5 text-cyan-400" />
              <span>IaaS平台异常发现</span>
            </div>
            <div className="pl-5 space-y-1">
              <button className="w-full text-left text-xs px-3 py-1.5 rounded-xl bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30 flex items-center justify-between">
                <span>服务器监控</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Section: Filter Grid + Table */}
        <div className="lg:col-span-10 space-y-6">
          {/* Top Model Type Nav Tabs */}
          <div className="flex items-center gap-6 border-b border-slate-800 text-xs font-semibold">
            {METRIC_ANOMALY_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleModelTabSwitch(tab.id)}
                className={`pb-3 transition-all relative ${
                  modelTypeTab === tab.id
                    ? 'text-sky-400 font-bold border-b-2 border-sky-400'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}（{METRIC_ANOMALY_DATASETS[tab.id].length}）
              </button>
            ))}
          </div>

          {/* Section Title & Filter Grid */}
          <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-l-4 border-cyan-400 pl-3">
              <h3 className="text-xs font-bold text-cyan-400">筛选对象指标模型</h3>
              <span className="text-[11px] text-slate-400 font-mono">
                当前分类算法: <strong className="text-white">{activeTab.algorithmLabel}</strong>
              </span>
            </div>

            {/* Filter Dimensions List */}
            <div className="space-y-3 text-xs">
              <MetricAnomalyFilterRow label="区域分类" options={REGION_CATEGORY_OPTIONS} value={selectedRegionCategory} onChange={setSelectedRegionCategory} />
              <MetricAnomalyFilterRow label="区域中心" options={REGION_CENTER_OPTIONS} value={selectedRegionCenter} onChange={setSelectedRegionCenter} />
              <MetricAnomalyFilterRow label="资源池" options={RESOURCE_POOL_OPTIONS} value={selectedResourcePool} onChange={setSelectedResourcePool} />
              <MetricAnomalyFilterRow label="POD" options={POD_OPTIONS} value={selectedPod} onChange={setSelectedPod} />
              <MetricAnomalyFilterRow label="设备厂家" options={VENDOR_OPTIONS} value={selectedVendor} onChange={setSelectedVendor} />

              {/* Row 6: 报告统计周期 */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <span className="text-slate-400 shrink-0 w-24 text-right">报告统计周期:</span>
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-slate-300 rounded-xl px-2.5 py-1.5"
                >
                  {METRIC_ANOMALY_PERIOD_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
                <div className="flex items-center gap-2 font-mono">
                  <input type="date" className="bg-slate-900 border border-slate-800 text-slate-300 rounded-xl px-2 py-1.5" />
                  <span className="text-slate-500">—</span>
                  <input type="date" className="bg-slate-900 border border-slate-800 text-slate-300 rounded-xl px-2 py-1.5" />
                </div>
                <span className="text-slate-500 text-[11px]">(如不选择统计周期，默认查询近3天结果数据)</span>
              </div>

              {/* Row 7: 精确查询 & Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <span className="text-slate-400 shrink-0 w-24 text-right">精确查询:</span>
                <select
                  value={searchMode}
                  onChange={(e) => setSearchMode(e.target.value as MetricAnomalySearchMode)}
                  className="bg-slate-900 border border-slate-800 text-slate-300 rounded-xl px-2.5 py-1.5"
                >
                  {METRIC_ANOMALY_SEARCH_MODES.map((option) => (
                    <option key={option.id} value={option.id}>{option.label}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="请输入查询内容"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-slate-200 rounded-xl px-3 py-1.5 w-48 focus:outline-none focus:border-cyan-500"
                />

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    onClick={() => {
                      setNotificationToast(`已按关键项筛选出 ${filteredDisplayItems.length} 条算法结果！`);
                      setTimeout(() => setNotificationToast(null), 3000);
                    }}
                    className="px-4 py-1.5 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-sky-500/20 flex items-center gap-1"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>查询</span>
                  </button>
                  <button
                    onClick={handleResetFilters}
                    className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium border border-slate-700/80 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>重置</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800/80 overflow-hidden shadow-xl space-y-2">
            <div className="p-3 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">
                查询结果列表（当前分类共 <strong className="text-slate-100 font-mono">{activeDataset.length}</strong> 条，筛选后 <strong className="text-cyan-400 font-mono">{filteredDisplayItems.length}</strong> 条）
              </span>
              <span className="text-slate-500 text-[11px]">
                实时离群计算引擎: {activeTab.engineLabel}
              </span>
            </div>

            <div className="px-3 pb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400">
              <span>筛选后厂商 <strong className="text-slate-100 font-mono">{summary.vendorCount}</strong> 家</span>
              <span>资源池 <strong className="text-slate-100 font-mono">{summary.resourcePoolCount}</strong> 个</span>
              <span>POD <strong className="text-slate-100 font-mono">{summary.podCount}</strong> 个</span>
              <span>业务系统已标注 <strong className="text-slate-100 font-mono">{summary.bizSystemFilled}/{summary.total}</strong>（{summary.bizSystemRate}%）</span>
              {summary.topVendor && (
                <span>设备最多厂商 <strong className="text-cyan-400">{summary.topVendor.name}</strong>（{summary.topVendor.count} 台）</span>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900/90 text-slate-400 font-medium border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-3 whitespace-nowrap">序列号</th>
                    <th className="py-3 px-3 whitespace-nowrap">区域分类</th>
                    <th className="py-3 px-3 whitespace-nowrap">区域中心</th>
                    <th className="py-3 px-3 whitespace-nowrap">资源池</th>
                    <th className="py-3 px-3 whitespace-nowrap">POD</th>
                    <th className="py-3 px-3 whitespace-nowrap">管理IP地址</th>
                    <th className="py-3 px-3 whitespace-nowrap">业务IP地址</th>
                    <th className="py-3 px-3 whitespace-nowrap">设备型号</th>
                    <th className="py-3 px-3 whitespace-nowrap">设备名称</th>
                    <th className="py-3 px-3 whitespace-nowrap">设备厂家</th>
                    <th className="py-3 px-3 whitespace-nowrap">业务系统</th>
                    <th className="py-3 px-3 whitespace-nowrap">操作系统类型</th>
                    <th className="py-3 px-3 whitespace-nowrap">操作系统版本</th>
                    <th className="py-3 px-3 text-right whitespace-nowrap">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {filteredDisplayItems.length > 0 ? (
                    filteredDisplayItems.map((item) => (
                      <tr key={item.sn} className="hover:bg-slate-900/60 transition-colors">
                        <td className="py-3 px-3 text-slate-200 font-semibold whitespace-nowrap">{item.sn}</td>
                        <td className="py-3 px-3 text-slate-300 font-sans whitespace-nowrap">{item.regionCategory}</td>
                        <td className="py-3 px-3 text-slate-300 font-sans whitespace-nowrap">{item.regionCenter}</td>
                        <td className="py-3 px-3 text-slate-400 font-sans whitespace-nowrap">{item.resourcePool}</td>
                        <td className="py-3 px-3 text-slate-300 font-sans whitespace-nowrap">{item.pod}</td>
                        <td className="py-3 px-3 text-cyan-400 whitespace-nowrap">{item.mgmtIp}</td>
                        <td className="py-3 px-3 text-cyan-400 whitespace-nowrap">{item.bizIp}</td>
                        <td className="py-3 px-3 text-slate-400 whitespace-nowrap">{item.deviceModel}</td>
                        <td className="py-3 px-3 text-slate-200 font-sans font-medium whitespace-nowrap">{item.deviceName}</td>
                        <td className="py-3 px-3 text-slate-300 font-sans whitespace-nowrap">{item.vendor}</td>
                        <td className="py-3 px-3 text-slate-300 font-sans whitespace-nowrap">{item.bizSystem || ''}</td>
                        <td className="py-3 px-3 text-slate-300 font-sans whitespace-nowrap">{item.osType || 'Linux'}</td>
                        <td className="py-3 px-3 text-slate-300 font-sans whitespace-nowrap">{item.osVersion || '78.6.0.0'}</td>
                        <td className="py-3 px-3 text-right space-x-3 whitespace-nowrap">
                          <button
                            onClick={() => {
                              setActiveKanbanItem(item);
                              setIsKanbanModalOpen(true);
                            }}
                            className="text-sky-400 hover:text-sky-300 font-medium"
                          >
                            模型看板
                          </button>
                          <button
                            onClick={() => {
                              setActiveReportItem(item);
                              setIsReportModalOpen(true);
                            }}
                            className="text-sky-400 hover:text-sky-300 font-medium"
                          >
                            AI异常发现报告
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={14} className="py-8 text-center text-slate-500 font-sans">
                        暂无符合筛选条件的数据节点，请尝试切换标签或点击【重置】。
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== FULL MODEL BOARD VIEW ===================== */}
      {isKanbanModalOpen && activeKanbanItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0b0f19] p-6 animate-fadeIn">
          <ModelBoardView
            sn={activeKanbanItem.sn}
            mgmtIp={activeKanbanItem.mgmtIp}
            bizIp={activeKanbanItem.bizIp}
            onBack={() => setIsKanbanModalOpen(false)}
          />
        </div>
      )}

      {isReportModalOpen && activeReportItem && (
        <MetricAnomalyReportModal
          item={activeReportItem}
          period={period}
          onClose={() => setIsReportModalOpen(false)}
        />
      )}

      {/* Floating Toast Notification */}
      {notificationToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-cyan-950 border border-cyan-500/50 text-cyan-200 px-4 py-3 rounded-2xl shadow-xl shadow-cyan-950/60 text-xs font-medium flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notificationToast}</span>
        </div>
      )}
    </div>
  );
};
