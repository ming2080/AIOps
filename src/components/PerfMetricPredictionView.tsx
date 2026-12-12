import React, { useState, useMemo } from 'react';
import {
  Search,
  RotateCcw,
  Calendar,
  ChevronDown,
  Layers,
  Server,
  Network,
  ShieldAlert,
  Radio,
  HardDrive,
  Box,
  CheckCircle2,
  Filter,
} from 'lucide-react';
import {
  ALL_PERF_RECORDS,
  PERF_CATEGORIES,
  countPerfRecordsByCategory,
  perfFilterOptions,
  type PerfCategoryKey,
} from '../data/perfMetricPrediction';

interface PerfMetricPredictionViewProps {
  onNavigate: (subView: string) => void;
}

export const PerfMetricPredictionView: React.FC<PerfMetricPredictionViewProps> = ({ onNavigate }) => {
  // 1. Left Sidebar Active Category
  const [selectedCategory, setSelectedCategory] = useState<PerfCategoryKey>('cloud_host');

  const [isIaaSExpanded, setIsIaaSExpanded] = useState(true);

  // 2. Filter Bar States (Aligned with Screenshot)
  const [regionCategory, setRegionCategory] = useState('全部');
  const [regionCenter, setRegionCenter] = useState('全部');
  const [resourcePool, setResourcePool] = useState('全部');
  const [pod, setPod] = useState('全部');
  const [vendor, setVendor] = useState('全部');
  const [period, setPeriod] = useState('全部');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [exactType, setExactType] = useState('全部');
  const [exactQuery, setExactQuery] = useState('');

  // Toast Notification State
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // 3. Computed Filtered Records
  const filteredRecords = useMemo(() => {
    return ALL_PERF_RECORDS.filter((rec) => {
      // Filter by Left Sidebar Category
      if (rec.categoryKey !== selectedCategory) return false;

      // Filter by Region Category
      if (regionCategory !== '全部' && rec.regionCategory !== regionCategory) return false;

      // Filter by Region Center
      if (regionCenter !== '全部' && rec.regionCenter !== regionCenter) return false;

      // Filter by Resource Pool
      if (resourcePool !== '全部' && rec.resourcePool !== resourcePool) return false;

      // Filter by POD
      if (pod !== '全部' && rec.pod !== pod) return false;

      // Filter by Vendor
      if (vendor !== '全部' && rec.vendor !== vendor) return false;

      // Filter by Exact Query
      if (exactQuery.trim() !== '') {
        const q = exactQuery.trim().toLowerCase();
        if (exactType === '按序列号') return rec.sn.toLowerCase().includes(q);
        if (exactType === '按管理IP') return rec.mgmtIp.toLowerCase().includes(q);
        if (exactType === '按设备名称') return rec.name.toLowerCase().includes(q);
        if (exactType === '按业务系统') return rec.bizSystem.toLowerCase().includes(q);

        // '全部' search across fields
        return (
          rec.sn.toLowerCase().includes(q) ||
          rec.mgmtIp.toLowerCase().includes(q) ||
          rec.name.toLowerCase().includes(q) ||
          rec.bizSystem.toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [
    selectedCategory,
    regionCategory,
    regionCenter,
    resourcePool,
    pod,
    vendor,
    exactType,
    exactQuery,
  ]);

  // 筛选选项由记录数据去重推导，新增记录自动出现对应选项，不再手写清单
  const regionCategoryOptions = perfFilterOptions('regionCategory');
  const regionCenterOptions = perfFilterOptions('regionCenter');
  const resourcePoolOptions = perfFilterOptions('resourcePool');
  const podOptions = perfFilterOptions('pod');
  const vendorOptions = perfFilterOptions('vendor');
  // 当前筛选结果的指标/模型合计由列表求和推导
  const filteredMetricsTotal = filteredRecords.reduce((sum, rec) => sum + rec.monitoredMetricsCount, 0);
  const filteredModelsTotal = filteredRecords.reduce((sum, rec) => sum + rec.enabledModelsCount, 0);
  const selectedCategoryLabel = PERF_CATEGORIES.find((c) => c.id === selectedCategory)?.label ?? '';

  const handleReset = () => {
    setRegionCategory('全部');
    setRegionCenter('全部');
    setResourcePool('全部');
    setPod('全部');
    setVendor('全部');
    setPeriod('全部');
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
              <span>IaaS平台异常发现</span>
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
              <span>筛选对象指标模型</span>
            </h2>
          </div>

          {/* Filter Card Container (Matches Screenshot Layout) */}
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 text-xs font-sans">
            {/* Row 1: 区域分类 */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-24 text-slate-400 font-medium text-right shrink-0">区域分类：</span>
              <div className="flex flex-wrap items-center gap-2">
                {regionCategoryOptions.map((val) => (
                  <button
                    key={val}
                    onClick={() => setRegionCategory(val)}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      regionCategory === val
                        ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/50'
                        : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Row 2: 区域中心 */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-24 text-slate-400 font-medium text-right shrink-0">区域中心：</span>
              <div className="flex flex-wrap items-center gap-2">
                {regionCenterOptions.map((val) => (
                  <button
                    key={val}
                    onClick={() => setRegionCenter(val)}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      regionCenter === val
                        ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/50'
                        : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Row 3: 资源池 */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-24 text-slate-400 font-medium text-right shrink-0">资源池：</span>
              <div className="flex flex-wrap items-center gap-2">
                {resourcePoolOptions.map((val) => (
                  <button
                    key={val}
                    onClick={() => setResourcePool(val)}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      resourcePool === val
                        ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/50'
                        : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Row 4: POD */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-24 text-slate-400 font-medium text-right shrink-0">POD：</span>
              <div className="flex flex-wrap items-center gap-2">
                {podOptions.map((val) => (
                  <button
                    key={val}
                    onClick={() => setPod(val)}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      pod === val
                        ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/50'
                        : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Row 5: 设备厂家 */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-24 text-slate-400 font-medium text-right shrink-0">设备厂家：</span>
              <div className="flex flex-wrap items-center gap-2">
                {vendorOptions.map((val) => (
                  <button
                    key={val}
                    onClick={() => setVendor(val)}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      vendor === val
                        ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/50'
                        : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Row 6: 报告统计周期 */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/80">
              <span className="w-24 text-slate-400 font-medium text-right shrink-0">报告统计周期：</span>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs focus:outline-none focus:border-sky-500"
                >
                  <option value="全部">请选择统计周期</option>
                  <option value="近24小时">近24小时</option>
                  <option value="近3天">近3天</option>
                  <option value="近7天">近7天</option>
                  <option value="近30天">近30天</option>
                </select>

                <input
                  type="text"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  placeholder="请输入起始时间"
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs w-40 focus:outline-none focus:border-sky-500 font-mono"
                />
                <span className="text-slate-500">——</span>
                <input
                  type="text"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  placeholder="请输入结束时间"
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs w-40 focus:outline-none focus:border-sky-500 font-mono"
                />

                <span className="text-slate-500 text-[11px] ml-2">(如不选择统计周期，默认查询近3天结果数据)</span>
              </div>
            </div>

            {/* Row 7: 精确查询 & 操作按钮 */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="w-24 text-slate-400 font-medium text-right shrink-0">精确查询：</span>
                <select
                  value={exactType}
                  onChange={(e) => setExactType(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs focus:outline-none focus:border-sky-500"
                >
                  <option value="全部">请选择查询方式</option>
                  <option value="按序列号">按序列号</option>
                  <option value="按管理IP">按管理IP</option>
                  <option value="按设备名称">按设备名称</option>
                  <option value="按业务系统">按业务系统</option>
                </select>

                <input
                  type="text"
                  value={exactQuery}
                  onChange={(e) => setExactQuery(e.target.value)}
                  placeholder="请输入查询内容"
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
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono px-1">
              <span>
                当前标签：【
                <span className="text-sky-400 font-bold">
                  {selectedCategoryLabel}
                </span>
                】 匹配记录数：<strong className="text-white font-mono">{filteredRecords.length}</strong> 条 · 已监控指标合计{' '}
                <strong className="text-cyan-300 font-mono">{filteredMetricsTotal}</strong> · 已启用模型合计{' '}
                <strong className="text-emerald-400 font-mono">{filteredModelsTotal}</strong>
              </span>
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
                        暂无匹配的对象指标模型记录，请重新调整筛选条件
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
