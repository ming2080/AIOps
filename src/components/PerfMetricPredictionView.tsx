import React, { useState, useMemo } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  ALL_PERF_RECORDS,
  PERF_CATEGORIES,
  PERF_PAGE_CONFIG,
  countPerfRecordsByCategory,
  filterPerfRecords,
  perfFilterOptionsWithCounts,
  perfRecordsByCategory,
  summarizePerfRecords,
} from '../data/perfMetricPrediction';
import type { PerfCategoryKey, PerfExactType, PerfFilterField } from '../types/aiops';
import { PerfFilterOptionRow } from './PerfFilterOptionRow';
import { PerfSummaryBar } from './PerfSummaryBar';

interface PerfMetricPredictionViewProps {
  onNavigate: (subView: string) => void;
}

export const PerfMetricPredictionView: React.FC<PerfMetricPredictionViewProps> = ({ onNavigate }) => {
  // 1. Left Sidebar Active Category
  const [selectedCategory, setSelectedCategory] = useState<PerfCategoryKey>(
    PERF_PAGE_CONFIG.defaultCategory,
  );

  const [isIaaSExpanded, setIsIaaSExpanded] = useState(true);

  // 2. Filter Bar States：五维筛选按字段统一维护，切换分类时一并重置
  const emptyDimensionFilters = (): Record<PerfFilterField, string> =>
    Object.fromEntries(
      PERF_PAGE_CONFIG.filterRows.map(({ field }) => [field, PERF_PAGE_CONFIG.allLabel]),
    ) as Record<PerfFilterField, string>;
  const [dimensionFilters, setDimensionFilters] =
    useState<Record<PerfFilterField, string>>(emptyDimensionFilters);
  const [period, setPeriod] = useState(PERF_PAGE_CONFIG.allLabel);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [exactType, setExactType] = useState<PerfExactType>('全部');
  const [exactQuery, setExactQuery] = useState('');

  // Toast Notification State
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), PERF_PAGE_CONFIG.toastDurationMs);
  };

  // 3. Computed Filtered Records：五维筛选与精确查询走数据模块共用过滤函数
  const filteredRecords = useMemo(
    () =>
      filterPerfRecords(ALL_PERF_RECORDS, {
        categoryKey: selectedCategory,
        ...dimensionFilters,
        exactType,
        exactQuery,
      }),
    [selectedCategory, dimensionFilters, exactType, exactQuery],
  );

  // 筛选选项只取当前分类内实际取值并带计数，切换分类后不再出现无记录的选项
  const categoryRecords = perfRecordsByCategory(selectedCategory);
  const summary = summarizePerfRecords(filteredRecords);
  const selectedCategoryLabel = PERF_CATEGORIES.find((c) => c.id === selectedCategory)?.label ?? '';

  const handleReset = () => {
    setDimensionFilters(emptyDimensionFilters());
    setPeriod(PERF_PAGE_CONFIG.allLabel);
    setStartTime('');
    setEndTime('');
    setExactType('全部');
    setExactQuery('');
    showToast('已重置所有筛选条件');
  };

  const handleSearch = () => {
    showToast(`筛选完成，共匹配到 ${filteredRecords.length} 条对象指标模型数据`);
  };

  return (
    <div className="w-full bg-[#0b0f19] text-slate-200 min-h-[calc(100vh-120px)] flex flex-col gap-4 animate-fadeIn pb-12">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 right-8 z-50 bg-sky-500/90 border border-sky-400 text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-bold animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Outer 2-Column Split Layout: Left Menu Sidebar + Right Main Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* ========================================================
            LEFT SIDEBAR MENU: IaaS平台异常发现
           ======================================================== */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3 backdrop-blur-md shadow-xl">
          {/* Category Dropdown Accordion Header */}
          <div
            onClick={() => setIsIaaSExpanded(!isIaaSExpanded)}
            className="flex items-center justify-between text-xs font-bold text-white cursor-pointer select-none pb-2 border-b border-slate-800/80 hover:text-sky-400 transition-colors"
          >
            <div className="flex items-center gap-1.5">
              <span className={`text-[10px] transform transition-transform ${isIaaSExpanded ? 'rotate-180' : ''}`}>
                ▼
              </span>
              <span>{PERF_PAGE_CONFIG.sidebarTitle}</span>
            </div>
          </div>

          {/* Collapsible Menu Options */}
          {isIaaSExpanded && (
            <div className="space-y-1 pl-2 text-xs">
              {PERF_CATEGORIES.map((item) => {
                const isActive = selectedCategory === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedCategory(item.id);
                      // 选项作用域随分类变化，旧维度取值在新分类下可能无记录，一并重置
                      setDimensionFilters(emptyDimensionFilters());
                      showToast(`已切换至标签：【${item.label}】`);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-all text-xs font-medium ${
                      isActive
                        ? 'bg-sky-500 text-white font-bold shadow-md shadow-sky-500/20 ring-1 ring-sky-400/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] opacity-80">{countPerfRecordsByCategory(item.id)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ========================================================
            RIGHT MAIN PANEL: 筛选对象指标模型
           ======================================================== */}
        <div className="lg:col-span-10 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl backdrop-blur-md">
          {/* Section Header: ▶ 筛选对象指标模型 */}
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span className="text-sky-400 text-sm">▶</span>
              <span>{PERF_PAGE_CONFIG.panelTitle}</span>
            </h2>
          </div>

          {/* Filter Card Container (Matches Screenshot Layout) */}
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 text-xs font-sans">
            {/* 五维筛选行：字段与标签由页面配置驱动，选项带当前分类内计数 */}
            {PERF_PAGE_CONFIG.filterRows.map(({ field, label }) => (
              <PerfFilterOptionRow
                key={field}
                label={label}
                options={perfFilterOptionsWithCounts(field, categoryRecords)}
                value={dimensionFilters[field]}
                onChange={(value) =>
                  setDimensionFilters((prev) => ({ ...prev, [field]: value }))
                }
              />
            ))}

            {/* Row 6: 报告统计周期 */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/80">
              <span className="w-24 text-slate-400 font-medium text-right shrink-0">报告统计周期：</span>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs focus:outline-none focus:border-sky-500"
                >
                  <option value={PERF_PAGE_CONFIG.allLabel}>
                    {PERF_PAGE_CONFIG.periodPlaceholder}
                  </option>
                  {PERF_PAGE_CONFIG.periodOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  placeholder={PERF_PAGE_CONFIG.startTimePlaceholder}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs w-40 focus:outline-none focus:border-sky-500 font-mono"
                />
                <span className="text-slate-500">——</span>
                <input
                  type="text"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  placeholder={PERF_PAGE_CONFIG.endTimePlaceholder}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs w-40 focus:outline-none focus:border-sky-500 font-mono"
                />

                <span className="text-slate-500 text-[11px] ml-2">{PERF_PAGE_CONFIG.periodHint}</span>
              </div>
            </div>

            {/* Row 7: 精确查询 & 操作按钮 */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="w-24 text-slate-400 font-medium text-right shrink-0">精确查询：</span>
                <select
                  value={exactType}
                  onChange={(e) => setExactType(e.target.value as PerfExactType)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs focus:outline-none focus:border-sky-500"
                >
                  <option value="全部">{PERF_PAGE_CONFIG.exactTypePlaceholder}</option>
                  {PERF_PAGE_CONFIG.exactTypeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  value={exactQuery}
                  onChange={(e) => setExactQuery(e.target.value)}
                  placeholder={PERF_PAGE_CONFIG.exactQueryPlaceholder}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs w-56 focus:outline-none focus:border-sky-500 font-mono"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleSearch}
                  className="px-6 py-1.5 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-lg shadow-md transition-colors text-xs"
                >
                  查询
                </button>
                <button
                  onClick={handleReset}
                  className="px-6 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg transition-colors text-xs"
                >
                  重置
                </button>
              </div>
            </div>
          </div>

          {/* Table Container (Matches Screenshot Table Structure) */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono px-1">
              <span>
                当前标签：【<span className="text-sky-400 font-bold">{selectedCategoryLabel}</span>】
              </span>
              <PerfSummaryBar summary={summary} categoryTotal={categoryRecords.length} />
            </div>

            <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-950 text-xs">
              <table className="w-full text-left border-collapse font-mono">
                <thead>
                  <tr className="bg-slate-800/80 text-slate-300 border-b border-slate-700 text-[11px]">
                    <th className="py-3 px-3">序列号</th>
                    <th className="py-3 px-3">区域分类</th>
                    <th className="py-3 px-3">区域中心</th>
                    <th className="py-3 px-3">资源池</th>
                    <th className="py-3 px-3">POD</th>
                    <th className="py-3 px-3">管理IP地址</th>
                    <th className="py-3 px-3">业务IP地址</th>
                    <th className="py-3 px-3">设备型号</th>
                    <th className="py-3 px-3">设备名称</th>
                    <th className="py-3 px-3">设备厂家</th>
                    <th className="py-3 px-3">业务系统</th>
                    <th className="py-3 px-3">操作系统类型</th>
                    <th className="py-3 px-3">操作系统版本</th>
                    <th className="py-3 px-3 text-center">已监控异常检测指标数</th>
                    <th className="py-3 px-3 text-center">已启用异常检测模型数</th>
                    <th className="py-3 px-3 text-center">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {filteredRecords.length > 0 ? (
                    filteredRecords.map((row) => (
                      <tr key={row.sn} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-3 text-cyan-300 font-bold">{row.sn}</td>
                        <td className="py-3 px-3 font-sans">{row.regionCategory}</td>
                        <td className="py-3 px-3 font-sans">{row.regionCenter}</td>
                        <td className="py-3 px-3 font-sans">{row.resourcePool}</td>
                        <td className="py-3 px-3 font-sans">{row.pod}</td>
                        <td className="py-3 px-3 text-cyan-400">{row.mgmtIp}</td>
                        <td className="py-3 px-3 text-slate-400">{row.bizIp}</td>
                        <td className="py-3 px-3">{row.model}</td>
                        <td className="py-3 px-3 font-sans text-white font-bold">{row.name}</td>
                        <td className="py-3 px-3 font-sans">{row.vendor}</td>
                        <td className="py-3 px-3 font-sans text-sky-300">{row.bizSystem}</td>
                        <td className="py-3 px-3">{row.osType}</td>
                        <td className="py-3 px-3 text-slate-400">{row.osVer}</td>
                        <td className="py-3 px-3 text-center font-bold text-cyan-300">{row.monitoredMetricsCount}</td>
                        <td className="py-3 px-3 text-center font-bold text-emerald-400">{row.enabledModelsCount}</td>
                        <td className="py-3 px-3 text-center font-sans whitespace-nowrap">
                          {/* CRITICAL USER REQUIREMENT: 操作列下的两个按钮修改为【AI预测报告】和【指标整体预测报告】 */}
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => {
                                onNavigate('ai_fault_report');
                                showToast(`已调阅 [${row.name}] 的 AI预测报告`);
                              }}
                              className="text-sky-400 hover:text-sky-300 hover:underline font-medium"
                            >
                              AI预测报告
                            </button>
                            <span className="text-slate-600">|</span>
                            <button
                              onClick={() => {
                                onNavigate('overall_metric_pred_report');
                                showToast(`已调阅 [${row.name}] 的 指标整体预测报告`);
                              }}
                              className="text-cyan-400 hover:text-cyan-300 hover:underline font-medium"
                            >
                              指标整体预测报告
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={16} className="py-8 text-center text-slate-500 font-sans">
                        {PERF_PAGE_CONFIG.emptyText}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
