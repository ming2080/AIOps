import React, { useState, useMemo } from 'react';
import {
  Search,
  RotateCcw,
  ChevronDown,
  Server,
  Network,
  Sliders,
  X,
  CheckCircle2,
  Settings,
  Eye,
  FileText,
} from 'lucide-react';
import { ModelBoardView } from './ModelBoardView';
import {
  ALARM_CONFIG_DATASET,
  DYNAMIC_ALARM_CATEGORIES,
  DYNAMIC_ALARM_CENTERS,
  DYNAMIC_ALARM_DEFAULTS,
  DYNAMIC_ALARM_LEVEL_OPTIONS,
  DYNAMIC_ALARM_METRICS,
  DYNAMIC_ALARM_PAGE_SIZE,
  DYNAMIC_ALARM_PODS,
  DYNAMIC_ALARM_POOLS,
  DYNAMIC_ALARM_SEARCH_OPTIONS,
  DYNAMIC_ALARM_VENDORS,
  filterDynamicAlarmConfigs,
  summarizeDynamicAlarmConfigs,
} from '../data/dynamicAlarmConfig';
import type {
  DynamicAlarmConfigItem,
  DynamicAlarmLevel,
  DynamicAlarmSearchType,
} from '../types/aiops';
import { AlarmConfigSummaryBar } from './AlarmConfigSummaryBar';

export const DynamicAlarmConfigView: React.FC = () => {
  // Left object category tree state
  const [objectCategory, setObjectCategory] = useState<'host' | 'network'>('host');

  // Multi-select or single-select filter tags
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(DYNAMIC_ALARM_DEFAULTS.metrics);
  const [selectedCategory, setSelectedCategory] = useState<string>(DYNAMIC_ALARM_DEFAULTS.category);
  const [selectedCenter, setSelectedCenter] = useState<string>(DYNAMIC_ALARM_DEFAULTS.center);
  const [selectedPool, setSelectedPool] = useState<string>(DYNAMIC_ALARM_DEFAULTS.pool);
  const [selectedPod, setSelectedPod] = useState<string>(DYNAMIC_ALARM_DEFAULTS.pod);
  const [selectedVendor, setSelectedVendor] = useState<string>(DYNAMIC_ALARM_DEFAULTS.vendor);

  // Search input states
  const [searchType, setSearchType] = useState<DynamicAlarmSearchType>(DYNAMIC_ALARM_DEFAULTS.searchType);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected table rows
  const [selectedRowIds, setSelectedRowIds] = useState<number[]>(DYNAMIC_ALARM_DEFAULTS.selectedRowIds);

  // Modal dialog states
  const [isConfigModalOpen, setIsConfigModalOpen] = useState<boolean>(false);
  const [configTargetItems, setConfigTargetItems] = useState<DynamicAlarmConfigItem[]>([]);

  // Config Modal form values
  const [formAlarmLevel, setFormAlarmLevel] = useState<DynamicAlarmLevel>(DYNAMIC_ALARM_DEFAULTS.form.alarmLevel);
  const [formUpperThresh, setFormUpperThresh] = useState<number>(DYNAMIC_ALARM_DEFAULTS.form.cpuUpperThreshold);
  const [formLowerThresh, setFormLowerThresh] = useState<number>(DYNAMIC_ALARM_DEFAULTS.form.cpuLowerThreshold);
  const [formIowaitThresh, setFormIowaitThresh] = useState<number>(DYNAMIC_ALARM_DEFAULTS.form.iowaitThreshold);
  const [formIsEnabled, setFormIsEnabled] = useState<boolean>(DYNAMIC_ALARM_DEFAULTS.form.isEnabled);

  // Model Board Modal state
  const [boardTargetItem, setBoardTargetItem] = useState<DynamicAlarmConfigItem | null>(null);

  // AI Diagnostic Modal state
  const [reportTargetItem, setReportTargetItem] = useState<DynamicAlarmConfigItem | null>(null);

  // Tag options（选项配置抽至动态告警配置数据模块）
  const metricsList = DYNAMIC_ALARM_METRICS;
  const categoriesList = DYNAMIC_ALARM_CATEGORIES;
  const centersList = DYNAMIC_ALARM_CENTERS;
  const poolsList = DYNAMIC_ALARM_POOLS;
  const podsList = DYNAMIC_ALARM_PODS;
  const vendorsList = DYNAMIC_ALARM_VENDORS;

  // Filtered table rows：精确查询按所选方式真实过滤，汇总随筛选结果联动
  const filteredData = useMemo(
    () => filterDynamicAlarmConfigs(ALARM_CONFIG_DATASET, searchType, searchQuery),
    [searchQuery, searchType],
  );
  const summary = useMemo(() => summarizeDynamicAlarmConfigs(filteredData), [filteredData]);
  const selectedSummary = useMemo(
    () => summarizeDynamicAlarmConfigs(ALARM_CONFIG_DATASET.filter((d) => selectedRowIds.includes(d.id))),
    [selectedRowIds],
  );

  // 分页脚注由筛选后列表长度推导
  const configTotalPages = Math.max(1, Math.ceil(filteredData.length / DYNAMIC_ALARM_PAGE_SIZE));
  const configVisiblePages = Array.from({ length: Math.min(5, configTotalPages) }, (_, i) => i + 1);

  // Handle select all on current page
  const handleSelectAll = () => {
    if (selectedRowIds.length === filteredData.length) {
      setSelectedRowIds([]);
    } else {
      setSelectedRowIds(filteredData.map((d) => d.id));
    }
  };

  const handleRowCheckboxToggle = (id: number) => {
    if (selectedRowIds.includes(id)) {
      setSelectedRowIds(selectedRowIds.filter((rId) => rId !== id));
    } else {
      setSelectedRowIds([...selectedRowIds, id]);
    }
  };

  const openBatchConfig = () => {
    const targets = ALARM_CONFIG_DATASET.filter((d) => selectedRowIds.includes(d.id));
    if (targets.length === 0) return;
    setConfigTargetItems(targets);
    setFormAlarmLevel(targets[0].alarmLevel);
    setFormUpperThresh(targets[0].cpuUpperThreshold);
    setFormLowerThresh(targets[0].cpuLowerThreshold);
    setFormIowaitThresh(targets[0].iowaitThreshold);
    setFormIsEnabled(targets[0].isEnabled);
    setIsConfigModalOpen(true);
  };

  const openSingleConfig = (item: DynamicAlarmConfigItem) => {
    setConfigTargetItems([item]);
    setFormAlarmLevel(item.alarmLevel);
    setFormUpperThresh(item.cpuUpperThreshold);
    setFormLowerThresh(item.cpuLowerThreshold);
    setFormIowaitThresh(item.iowaitThreshold);
    setFormIsEnabled(item.isEnabled);
    setIsConfigModalOpen(true);
  };

  const handleSaveConfig = () => {
    configTargetItems.forEach((target) => {
      target.alarmLevel = formAlarmLevel;
      target.cpuUpperThreshold = formUpperThresh;
      target.cpuLowerThreshold = formLowerThresh;
      target.iowaitThreshold = formIowaitThresh;
      target.isEnabled = formIsEnabled;
    });
    setIsConfigModalOpen(false);
  };

  return (
    <div className="flex gap-4 w-full bg-[#0b0f19] text-slate-200 min-h-[calc(100vh-100px)] p-2">
      {/* ==================== LEFT SIDEBAR: 配置对象分类 ==================== */}
      <div className="w-52 shrink-0 bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col gap-3 text-xs">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-800 font-bold text-slate-300">
          <ChevronDown className="w-3.5 h-3.5 text-cyan-400" />
          <span>配置对象分类</span>
        </div>

        <div className="flex flex-col gap-1 pl-2">
          <button
            onClick={() => setObjectCategory('host')}
            className={`flex items-center gap-2 py-2 px-3 rounded-lg font-medium transition-all text-left ${
              objectCategory === 'host'
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Server className="w-3.5 h-3.5" />
            <span>主机设备</span>
          </button>

          <button
            onClick={() => setObjectCategory('network')}
            className={`flex items-center gap-2 py-2 px-3 rounded-lg font-medium transition-all text-left ${
              objectCategory === 'network'
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>网络设备</span>
          </button>
        </div>
      </div>

      {/* ==================== RIGHT MAIN CONTAINER ==================== */}
      <div className="flex-1 flex flex-col gap-4 overflow-hidden">
        {/* SECTION 1: 筛选对象指标模型 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 flex flex-col gap-4 text-xs">
          <div className="flex items-center gap-2 font-bold text-slate-200 text-sm">
            <span className="text-cyan-400 font-bold">▶</span>
            <span>筛选对象指标模型</span>
          </div>

          {/* Filter Tags Rows */}
          <div className="flex flex-col gap-3 pl-2">
            {/* 1. 监控指标 */}
            <div className="flex items-start gap-4">
              <span className="w-20 shrink-0 text-slate-400 py-1 font-medium">监控指标：</span>
              <div className="flex-1 flex flex-wrap gap-2">
                {metricsList.map((m) => {
                  const active = selectedMetrics.includes(m);
                  return (
                    <button
                      key={m}
                      onClick={() => {
                        if (active) {
                          if (selectedMetrics.length > 1) {
                            setSelectedMetrics(selectedMetrics.filter((item) => item !== m));
                          }
                        } else {
                          setSelectedMetrics([...selectedMetrics, m]);
                        }
                      }}
                      className={`px-2.5 py-1 rounded transition-colors ${
                        active
                          ? 'bg-sky-500/20 text-sky-300 font-medium border border-sky-500/40'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500 self-center cursor-pointer hover:text-slate-300" />
            </div>

            {/* 2. 区域分类 */}
            <div className="flex items-center gap-4">
              <span className="w-20 shrink-0 text-slate-400 font-medium">区域分类：</span>
              <div className="flex-1 flex flex-wrap gap-2">
                {categoriesList.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedCategory(c)}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      selectedCategory === c
                        ? 'bg-sky-500/20 text-sky-300 font-medium border border-sky-500/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. 区域中心 */}
            <div className="flex items-center gap-4">
              <span className="w-20 shrink-0 text-slate-400 font-medium">区域中心：</span>
              <div className="flex-1 flex flex-wrap gap-2">
                {centersList.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedCenter(c)}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      selectedCenter === c
                        ? 'bg-sky-500/20 text-sky-300 font-medium border border-sky-500/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. 资源池 */}
            <div className="flex items-start gap-4">
              <span className="w-20 shrink-0 text-slate-400 py-1 font-medium">资源池：</span>
              <div className="flex-1 flex flex-wrap gap-2">
                {poolsList.map((p) => (
                  <button
                    key={p}
                    onClick={() => setSelectedPool(p)}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      selectedPool === p
                        ? 'bg-sky-500/20 text-sky-300 font-medium border border-sky-500/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500 self-center cursor-pointer hover:text-slate-300" />
            </div>

            {/* 5. POD */}
            <div className="flex items-start gap-4">
              <span className="w-20 shrink-0 text-slate-400 py-1 font-medium">POD：</span>
              <div className="flex-1 flex flex-wrap gap-2">
                {podsList.map((pod) => (
                  <button
                    key={pod}
                    onClick={() => setSelectedPod(pod)}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      selectedPod === pod
                        ? 'bg-sky-500/20 text-sky-300 font-medium border border-sky-500/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {pod}
                  </button>
                ))}
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500 self-center cursor-pointer hover:text-slate-300" />
            </div>

            {/* 6. 设备厂家 */}
            <div className="flex items-start gap-4">
              <span className="w-20 shrink-0 text-slate-400 py-1 font-medium">设备厂家：</span>
              <div className="flex-1 flex flex-wrap gap-2">
                {vendorsList.map((v) => (
                  <button
                    key={v}
                    onClick={() => setSelectedVendor(v)}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      selectedVendor === v
                        ? 'bg-sky-500/20 text-sky-300 font-medium border border-sky-500/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500 self-center cursor-pointer hover:text-slate-300" />
            </div>
          </div>

          {/* Search Row */}
          <div className="flex items-center gap-3 pt-3 border-t border-slate-800/80">
            <span className="text-slate-400 font-medium">精确查询：</span>
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value as DynamicAlarmSearchType)}
              className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded px-3 py-1.5 focus:outline-none focus:border-cyan-500"
            >
              {DYNAMIC_ALARM_SEARCH_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="请输入查询内容"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-52 bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded px-3 py-1.5 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />

            <button className="bg-sky-500 hover:bg-sky-400 text-white font-medium px-4 py-1.5 rounded transition-colors flex items-center gap-1">
              <Search className="w-3.5 h-3.5" />
              <span>查询</span>
            </button>

            <button
              onClick={() => setSearchQuery('')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium px-4 py-1.5 rounded transition-colors flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重置</span>
            </button>
          </div>
        </div>

        {/* SECTION 2: 配置指标模型告警规则 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 flex flex-col gap-4 text-xs flex-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-slate-200 text-sm">
              <span className="text-cyan-400 font-bold">▶</span>
              <span>配置指标模型告警规则</span>
            </div>

            <button
              onClick={openBatchConfig}
              disabled={selectedRowIds.length === 0}
              className="bg-sky-500 hover:bg-sky-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium px-4 py-1.5 rounded transition-colors flex items-center gap-1"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>告警配置</span>
            </button>
          </div>

          <AlarmConfigSummaryBar
            items={[
              {
                label: '筛选后配置对象',
                value: `${summary.total} 个`,
                hint: `厂家 ${summary.vendorCount} 家 · POD ${summary.podCount} 个`,
              },
              {
                label: '已启用',
                value: `${summary.enabled} 个`,
                hint: `启用率 ${summary.enabledRate}% · 未启用 ${summary.disabled} 个`,
              },
              {
                label: '监控指标合计',
                value: `${summary.monitoredMetricTotal} 项`,
                hint: `重大 ${summary.byLevel['重大告警']} · 高级 ${summary.byLevel['高级告警']} · 警告 ${summary.byLevel['警告告警']} · 提示 ${summary.byLevel['提示告警']}`,
              },
              {
                label: '阈值均值',
                value: `CPU上限 ${summary.avgCpuUpperThreshold}%`,
                hint: `iowait ${summary.avgIowaitThreshold}%`,
              },
            ]}
          />

          {/* Selection Bar */}
          <div className="bg-sky-500/10 border border-sky-500/20 rounded-lg px-4 py-2 flex items-center gap-3 text-sky-300">
            <span>已选择 <strong className="text-sky-200 font-bold">{selectedRowIds.length}</strong> 项</span>
            <span className="text-sky-400/80">
              已选监控指标 {selectedSummary.monitoredMetricTotal} 项 · 已启用 {selectedSummary.enabled} 个 · 厂家 {selectedSummary.vendorCount} 家
            </span>
            <button
              onClick={() => setSelectedRowIds([])}
              className="text-sky-400 hover:text-sky-200 transition-colors underline text-xs"
            >
              清空
            </button>
          </div>

          {/* Table Container with Horizontal and Vertical Scrolling */}
          <div className="overflow-x-auto border border-slate-800 rounded-lg bg-slate-950/60 flex-1">
            <table className="w-full text-left border-collapse min-w-[1300px]">
              <thead>
                <tr className="bg-slate-800/80 text-slate-300 border-b border-slate-700/80 font-medium">
                  <th className="py-3 px-3 text-center w-10">
                    <input
                      type="checkbox"
                      checked={selectedRowIds.length === filteredData.length && filteredData.length > 0}
                      onChange={handleSelectAll}
                      className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-0 cursor-pointer"
                    />
                  </th>
                  <th className="py-3 px-3 whitespace-nowrap">序列号</th>
                  <th className="py-3 px-3 whitespace-nowrap">区域分类</th>
                  <th className="py-3 px-3 whitespace-nowrap">区域中心</th>
                  <th className="py-3 px-3 whitespace-nowrap">资源池</th>
                  <th className="py-3 px-3 whitespace-nowrap">POD</th>
                  <th className="py-3 px-3 whitespace-nowrap">IP地址</th>
                  <th className="py-3 px-3 whitespace-nowrap">设备类型</th>
                  <th className="py-3 px-3 whitespace-nowrap">设备名称</th>
                  <th className="py-3 px-3 whitespace-nowrap">设备厂家</th>
                  <th className="py-3 px-3 whitespace-nowrap">业务系统</th>
                  <th className="py-3 px-3 whitespace-nowrap">操作系统</th>
                  <th className="py-3 px-3 whitespace-nowrap text-center">已监控异常检测指标数</th>
                  <th className="py-3 px-3 whitespace-nowrap text-center">异常检测告警级别</th>
                  <th className="py-3 px-3 whitespace-nowrap text-center sticky right-0 bg-slate-800/90 shadow-l">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {filteredData.map((row) => {
                  const isChecked = selectedRowIds.includes(row.id);
                  return (
                    <tr
                      key={row.id}
                      className={`hover:bg-slate-800/40 transition-colors ${
                        isChecked ? 'bg-sky-500/5' : ''
                      }`}
                    >
                      <td className="py-3 px-3 text-center">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleRowCheckboxToggle(row.id)}
                          className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-0 cursor-pointer"
                        />
                      </td>
                      <td className="py-3 px-3 font-mono text-cyan-300 whitespace-nowrap font-medium">
                        {row.sn}
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">{row.regionCategory}</td>
                      <td className="py-3 px-3 whitespace-nowrap">{row.regionCenter}</td>
                      <td className="py-3 px-3 whitespace-nowrap">{row.resourcePool}</td>
                      <td className="py-3 px-3 whitespace-nowrap">{row.pod}</td>
                      <td className="py-3 px-3 font-mono text-slate-300 whitespace-nowrap">{row.mgmtIp}</td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                          {row.deviceType}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-200 whitespace-nowrap">{row.deviceName}</td>
                      <td className="py-3 px-3 font-medium text-slate-300 whitespace-nowrap">{row.vendor}</td>
                      <td className="py-3 px-3 text-slate-300 whitespace-nowrap">{row.bizSystem}</td>
                      <td className="py-3 px-3 font-mono text-slate-400 whitespace-nowrap">{row.osSystem}</td>
                      <td className="py-3 px-3 text-center font-mono font-bold text-sky-400">
                        {row.monitoredMetricCount}
                      </td>
                      <td className="py-3 px-3 text-center whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-medium border ${
                            row.alarmLevel === '重大告警'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                              : row.alarmLevel === '高级告警'
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                              : row.alarmLevel === '警告告警'
                              ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
                              : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                          }`}
                        >
                          {row.alarmLevel}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center whitespace-nowrap sticky right-0 bg-slate-900/90 shadow-l">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={() => setBoardTargetItem(row)}
                            className="text-cyan-400 hover:text-cyan-300 hover:underline font-medium flex items-center gap-0.5"
                          >
                            <span>指标看板</span>
                          </button>
                          <button
                            onClick={() => setReportTargetItem(row)}
                            className="text-cyan-400 hover:text-cyan-300 hover:underline font-medium flex items-center gap-0.5"
                          >
                            <span>AI异常检测报告</span>
                          </button>
                          <button
                            onClick={() => openSingleConfig(row)}
                            className="text-cyan-400 hover:text-cyan-300 hover:underline font-medium flex items-center gap-0.5"
                          >
                            <span>当前告警配置</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Bottom Row: Select All & Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              onClick={handleSelectAll}
              className="bg-sky-500 hover:bg-sky-400 text-white font-medium px-4 py-1.5 rounded transition-colors text-xs"
            >
              本页全选
            </button>

            <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
              <span>共 {filteredData.length} 条记录 第 1/{configTotalPages} 页</span>
              <div className="flex items-center gap-1">
                <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700">
                  &lt;
                </button>
                {configVisiblePages.map((page) => (
                  <button
                    key={page}
                    className={`w-7 h-7 flex items-center justify-center rounded ${
                      page === 1
                        ? 'bg-sky-500 text-white font-bold'
                        : 'border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700">
                  &gt;
                </button>
              </div>

              <select className="bg-slate-950 border border-slate-700 text-slate-300 text-xs rounded px-2 py-1">
                <option>10条/页</option>
                <option>20条/页</option>
                <option>50条/页</option>
              </select>

              <div className="flex items-center gap-1">
                <span>跳至</span>
                <input
                  type="text"
                  defaultValue="1"
                  className="w-10 text-center bg-slate-950 border border-slate-700 text-slate-200 rounded py-1"
                />
                <span>页</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MODAL: 动态阈值告警配置 ==================== */}
      {isConfigModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl p-6 shadow-2xl flex flex-col gap-5 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-cyan-400" />
                <span>动态阈值告警规则配置</span>
                <span className="text-xs text-cyan-400 font-mono">
                  (已选 {configTargetItems.length} 台设备)
                </span>
              </h3>
              <button
                onClick={() => setIsConfigModalOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {/* Target items list summary */}
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                {configTargetItems.map((item) => (
                  <span
                    key={item.id}
                    className="bg-slate-800 text-cyan-300 font-mono px-2 py-0.5 rounded border border-slate-700 text-[11px]"
                  >
                    {item.sn} ({item.deviceName})
                  </span>
                ))}
              </div>

              {/* Dynamic Threshold Toggle */}
              <div className="flex items-center justify-between bg-slate-950/80 p-3 rounded-lg border border-slate-800">
                <div className="flex flex-col">
                  <span className="font-bold text-slate-200">启用AI动态阈值自适应监控</span>
                  <span className="text-[11px] text-slate-400">
                    由AI离群检侧模型自动生成上限与下限包络线，无需人工固定阈值
                  </span>
                </div>
                <button
                  onClick={() => setFormIsEnabled(!formIsEnabled)}
                  className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                    formIsEnabled ? 'bg-cyan-500' : 'bg-slate-700'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      formIsEnabled ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Alarm Severity Level */}
              <div className="flex flex-col gap-1.5">
                <label className="font-medium text-slate-300">触发告警级别：</label>
                <div className="grid grid-cols-4 gap-2">
                  {DYNAMIC_ALARM_LEVEL_OPTIONS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setFormAlarmLevel(lvl)}
                      className={`py-2 px-3 rounded-lg font-medium border text-center transition-all ${
                        formAlarmLevel === lvl
                          ? lvl === '重大告警'
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500'
                            : lvl === '高级告警'
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                            : lvl === '警告告警'
                            ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500'
                            : 'bg-cyan-500/20 text-cyan-300 border-cyan-500'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* CPU Upper Threshold Range */}
              <div className="flex flex-col gap-2 bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                <div className="flex justify-between items-center text-slate-300 font-medium">
                  <span>动态上限灵敏度偏置 (%):</span>
                  <span className="font-mono text-cyan-400 font-bold">+{formUpperThresh}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="99"
                  value={formUpperThresh}
                  onChange={(e) => setFormUpperThresh(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* CPU Lower Threshold Range */}
              <div className="flex flex-col gap-2 bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                <div className="flex justify-between items-center text-slate-300 font-medium">
                  <span>动态下限灵敏度偏置 (%):</span>
                  <span className="font-mono text-cyan-400 font-bold">-{formLowerThresh}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="40"
                  value={formLowerThresh}
                  onChange={(e) => setFormLowerThresh(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* IO Wait Threshold */}
              <div className="flex flex-col gap-2 bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                <div className="flex justify-between items-center text-slate-300 font-medium">
                  <span>iowait 容忍连续时长 (秒):</span>
                  <span className="font-mono text-cyan-400 font-bold">{formIowaitThresh}s</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="120"
                  value={formIowaitThresh}
                  onChange={(e) => setFormIowaitThresh(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                onClick={() => setIsConfigModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSaveConfig}
                className="px-5 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-medium transition-colors shadow-lg shadow-sky-500/20"
              >
                保存配置规则
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== FULL MODEL BOARD MODAL ==================== */}
      {boardTargetItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0b0f19] p-6 animate-fadeIn">
          <ModelBoardView
            sn={boardTargetItem.sn}
            mgmtIp={boardTargetItem.mgmtIp}
            bizIp="220.10.51.80"
            onBack={() => setBoardTargetItem(null)}
          />
        </div>
      )}

      {/* ==================== AI DIAGNOSTIC REPORT MODAL ==================== */}
      {reportTargetItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl p-6 shadow-2xl flex flex-col gap-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" />
                <span>AI 异常检测诊断报告 - {reportTargetItem.sn}</span>
              </h3>
              <button
                onClick={() => setReportTargetItem(null)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-slate-300">
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                <div>设备SN: <span className="text-cyan-400">{reportTargetItem.sn}</span> ({reportTargetItem.deviceName})</div>
                <div>管理IP: {reportTargetItem.mgmtIp}</div>
                <div>操作系统: {reportTargetItem.osSystem}</div>
                <div>诊断时间: 2026-10-16 09:35:12</div>
              </div>

              <div className="p-4 bg-cyan-950/20 border border-cyan-800/40 rounded-lg text-cyan-200 leading-relaxed space-y-2">
                <div className="font-bold flex items-center gap-2 text-cyan-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>AI 离群评估摘要</span>
                </div>
                <p>
                  智能诊断引擎分析近7天 (`2026-10-09` 至 `2026-10-16`) 的时序数据，检测到该设备 CPU 抖动频次超出自适应置信边界 22 次，主因系 iowait 周期性升高导致。
                </p>
                <p className="text-slate-400 text-[11px]">
                  推荐操作: 调整动态上限灵敏度偏置为 +85%，并为 [{reportTargetItem.bizSystem}] 分配独立的 I/O 调度队列。
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-800">
              <button
                onClick={() => setReportTargetItem(null)}
                className="px-4 py-2 rounded-lg bg-sky-500 text-white font-medium hover:bg-sky-400"
              >
                关闭报告
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
