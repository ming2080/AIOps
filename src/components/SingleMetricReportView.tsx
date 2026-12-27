import React, { useState, useMemo } from 'react';
import {
  Search,
  RotateCcw,
  Activity,
  CheckCircle2,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { DAILY_ALERT_STATS, TOTAL_DAILY_ALERTS, DAILY_STATS_DAYS, LATEST_DAY_STATS } from '../data/dailyAlertStats';
import { calcAlertLevelRatePercent } from '../data/alertRate';
import type { SingleMetricAlertRecord } from '../types/aiops';
import {
  SINGLE_ALERT_PAGE_SIZE,
  SINGLE_CHART_LEGEND,
  SINGLE_CHART_TICKS,
  SINGLE_DATASETS,
  SINGLE_DEFAULT_TOOLTIP,
  SINGLE_METRIC_DEFAULTS,
  SINGLE_METRIC_OPTIONS,
  SINGLE_PAGE_SIZE_OPTIONS,
  SINGLE_PERIOD_OPTIONS,
  SINGLE_SUB_DEVICE_OPTIONS,
  filterSingleMetricAlerts,
  summarizeSingleMetricAlerts,
  type SingleLevelFilter,
} from '../data/singleMetricReport';
import { SingleMetricAlertFilterRow } from './SingleMetricAlertFilterRow';
import { SingleMetricSummaryBar } from './SingleMetricSummaryBar';
import { SingleMetricTargetModelPanel } from './SingleMetricTargetModelPanel';

export const SingleMetricReportView: React.FC = () => {
  // Top filter form states
  const [selectedMetric, setSelectedMetric] = useState<string>(SINGLE_METRIC_DEFAULTS.metric);
  const [selectedSubDevice, setSelectedSubDevice] = useState<string>(SINGLE_METRIC_DEFAULTS.subDevice);
  const [period, setPeriod] = useState<string>(SINGLE_METRIC_DEFAULTS.period);
  const [startDate, setStartDate] = useState<string>(SINGLE_METRIC_DEFAULTS.startDate);
  const [endDate, setEndDate] = useState<string>(SINGLE_METRIC_DEFAULTS.endDate);
  const [levelFilter, setLevelFilter] = useState<SingleLevelFilter>('ALL');
  const [keyword, setKeyword] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(SINGLE_ALERT_PAGE_SIZE);

  // Realtime simulation
  const [refreshSeed, setRefreshSeed] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Hover point tooltip for timeseries chart
  const [hoveredPoint, setHoveredPoint] = useState<{
    time: string;
    actualVal: string;
    isBreach: boolean;
    x: number;
    y: number;
  } | null>({ ...SINGLE_DEFAULT_TOOLTIP });

  const [selectedAlertForInspect, setSelectedAlertForInspect] = useState<SingleMetricAlertRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Active dataset
  const currentDataset = useMemo(() => {
    return SINGLE_DATASETS[selectedMetric] || SINGLE_DATASETS[SINGLE_METRIC_DEFAULTS.metric];
  }, [selectedMetric]);

  const filteredAlerts = useMemo(
    () => filterSingleMetricAlerts(currentDataset.alerts, levelFilter, keyword),
    [currentDataset, levelFilter, keyword],
  );
  const summary = useMemo(() => summarizeSingleMetricAlerts(filteredAlerts), [filteredAlerts]);
  const totalPages = Math.max(1, Math.ceil(filteredAlerts.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedAlerts = filteredAlerts.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleMetricChange = (metric: string) => {
    setSelectedMetric(metric);
    setLevelFilter('ALL');
    setKeyword('');
    setPage(1);
  };
  const handleLevelChange = (level: SingleLevelFilter) => {
    setLevelFilter(level);
    setPage(1);
  };
  const handleKeywordChange = (value: string) => {
    setKeyword(value);
    setPage(1);
  };

  const handleRefreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setRefreshSeed((prev) => prev + 1);
      setIsRefreshing(false);
      setToastMessage('已完成单指标异常检测报告数据全量重新更新！');
      setTimeout(() => setToastMessage(null), 3000);
    }, 600);
  };

  const handleSearch = () => {
    setToastMessage(`已查询【${selectedMetric} / ${selectedSubDevice}】单指标异常检测报告`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleReset = () => {
    setSelectedMetric(SINGLE_METRIC_DEFAULTS.metric);
    setSelectedSubDevice(SINGLE_METRIC_DEFAULTS.subDevice);
    setPeriod(SINGLE_METRIC_DEFAULTS.period);
    setStartDate(SINGLE_METRIC_DEFAULTS.startDate);
    setEndDate(SINGLE_METRIC_DEFAULTS.endDate);
    setLevelFilter('ALL');
    setKeyword('');
    setPage(1);
    setPageSize(SINGLE_ALERT_PAGE_SIZE);
    setToastMessage('已重置单指标筛选条件');
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header Title */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          <span>单指标异常检测报告</span>
        </h2>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRefreshData}
            disabled={isRefreshing}
            className="px-3 py-1 bg-cyan-950 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 hover:text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md shadow-cyan-950/40"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>重新更新数据</span>
          </button>
          <div className="text-xs text-slate-400 font-mono">
            控制台实时同步: <strong className="text-cyan-400 font-bold">{SINGLE_METRIC_DEFAULTS.syncTime}</strong>
          </div>
        </div>
      </div>

      {/* Top Form Filter Bar */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-300 font-medium">统计指标:</span>
          <select
            value={selectedMetric}
            onChange={(e) => handleMetricChange(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500"
          >
            {SINGLE_METRIC_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <select
            value={selectedSubDevice}
            onChange={(e) => setSelectedSubDevice(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500"
          >
            {SINGLE_SUB_DEVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-300 font-medium">统计周期:</span>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500"
          >
            {SINGLE_PERIOD_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 font-mono">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-300 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-cyan-500"
          />
          <span className="text-slate-500">—</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-300 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={handleSearch}
            className="px-4 py-1.5 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-sky-500/20 flex items-center gap-1"
          >
            <Search className="w-3.5 h-3.5" />
            <span>查询</span>
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium border border-slate-700/80 flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>重置</span>
          </button>
        </div>
      </div>

      {/* ===================== SECTION 1: ▶ 单指标异常检测报告 ===================== */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-l-4 border-cyan-400 pl-3">
          <h3 className="text-xs font-bold text-cyan-400">▶ 单指标异常检测报告</h3>
          <div className="flex items-center gap-2 text-slate-400 text-[11px] font-mono">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>基线解构算法: {currentDataset.algorithmName}</span>
          </div>
        </div>

        <div className="pt-2 text-xs font-bold text-white">检测统计</div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left summary counter */}
          <div className="lg:col-span-3 space-y-2 border-r border-slate-800/80 pr-6">
            <div className="text-sm font-bold text-slate-200">{selectedMetric}</div>
            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-slate-400 text-xs">告警总数:</span>
              <span className="text-3xl font-bold font-mono text-rose-500">
                {TOTAL_DAILY_ALERTS + refreshSeed * 2}
              </span>
            </div>
            {/* 重大/高级告警占比由当前指标告警列表推导，与多指标报表共用同一计算 */}
            <div className="flex items-baseline gap-3">
              <span className="text-slate-400 text-xs">重大告警占比:</span>
              <span className="text-sm font-bold font-mono text-rose-400">{calcAlertLevelRatePercent(currentDataset.alerts, '重大告警')} %</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-slate-400 text-xs">高级告警占比:</span>
              <span className="text-sm font-bold font-mono text-amber-400">{calcAlertLevelRatePercent(currentDataset.alerts, '高级告警')} %</span>
            </div>
          </div>

          {/* Right Area Chart: 每日告警统计（天数由实际数据推导） */}
          <div className="lg:col-span-9 space-y-2">
            <div className="text-[11px] text-sky-400 font-mono flex items-center justify-between">
              <span>近{DAILY_STATS_DAYS}日每日告警统计</span>
              <div className="flex items-center gap-4 text-[10px] text-slate-400">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> 告警数</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> 异常数</span>
              </div>
            </div>

            {/* SVG 每日告警面积图 */}
            <div className="relative h-28 w-full bg-slate-900/40 rounded-xl border border-slate-800/60 p-2 overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 800 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="gradSingleAlerts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="gradSingleAnomalies" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                <line x1="0" y1="20" x2="800" y2="20" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />
                <line x1="0" y1="50" x2="800" y2="50" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />
                <line x1="0" y1="80" x2="800" y2="80" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />

                <path
                  d="M 0,80 Q 50,20 100,50 T 200,60 T 300,30 T 400,70 T 500,40 T 600,60 T 700,30 T 800,80 L 800,100 L 0,100 Z"
                  fill="url(#gradSingleAlerts)"
                />
                <path
                  d="M 0,80 Q 50,20 100,50 T 200,60 T 300,30 T 400,70 T 500,40 T 600,60 T 700,30 T 800,80"
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="2"
                />

                <path
                  d="M 0,90 Q 50,70 100,40 T 200,20 T 300,50 T 400,30 T 500,50 T 600,20 T 700,50 T 800,70 L 800,100 L 0,100 Z"
                  fill="url(#gradSingleAnomalies)"
                />
                <path
                  d="M 0,90 Q 50,70 100,40 T 200,20 T 300,50 T 400,30 T 500,50 T 600,20 T 700,50 T 800,70"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2"
                />

                <circle cx="600" cy="20" r="3" fill="#fbbf24" />
                <circle cx="600" cy="60" r="3" fill="#f43f5e" />
              </svg>

              <div className="absolute top-2 right-44 text-[10px] bg-slate-950/80 border border-slate-800 px-2 py-0.5 rounded text-amber-300 font-mono">
                异常数: {LATEST_DAY_STATS.anomalies}
              </div>
              <div className="absolute bottom-6 right-44 text-[10px] bg-slate-950/80 border border-slate-800 px-2 py-0.5 rounded text-rose-300 font-mono">
                告警数: {LATEST_DAY_STATS.alerts}
              </div>
            </div>

            <div className="flex justify-between text-[10px] text-slate-500 font-mono pt-0.5">
              {DAILY_ALERT_STATS.map((d) => (
                <span key={d.date}>{d.date}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <SingleMetricTargetModelPanel subDevice={selectedSubDevice} />

      {/* ===================== SECTION 4: AI异常检测看板 (Single Metric Timeseries Chart & Tooltip) ===================== */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
          <div className="space-y-1">
            <div className="font-bold text-white text-sm">AI异常检测看板</div>
            <div className="flex flex-wrap items-center gap-4 text-slate-300 font-mono">
              <span>最新检测点时间: <strong className="text-slate-100">{currentDataset.lastCheckTime}</strong></span>
              <span>{selectedMetric}当前值: <strong className="text-cyan-400">{currentDataset.currentVal}</strong></span>
            </div>
            <div className="text-slate-300">
              AI结论: 最新检测点指标当前值{currentDataset.currentVal}，监控结果为 <span className="text-rose-500 font-bold">异常</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-300">
            {SINGLE_CHART_LEGEND.map((item) => (
              <span key={item.label} className="flex items-center gap-1.5">
                <span className={item.swatchClass} />
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* Timeseries Chart Container */}
        <div className="relative h-64 w-full bg-slate-900/50 rounded-2xl border border-slate-800 p-4">
          <svg className="w-full h-full" viewBox="0 0 900 200" preserveAspectRatio="none">
            {/* Y Grid lines */}
            {SINGLE_CHART_TICKS.map((val) => {
              const y = 180 - (val / 100) * 160;
              return (
                <g key={val}>
                  <line x1="40" y1={y} x2="880" y2={y} stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />
                  <text x="30" y={y + 4} fill="#64748b" fontSize="10" textAnchor="end" className="font-mono">
                    {val}%
                  </text>
                </g>
              );
            })}

            {/* Actual Metric Line (Cyan Spline) */}
            <path
              d="M 40,130 Q 150,120 250,125 Q 320,110 380,30 Q 420,50 480,120 T 650,140 T 800,110 L 880,60"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
            />

            {/* Red Alert Breach Points (Matching Screenshot 2) */}
            <circle cx="320" cy="90" r="4" fill="#f43f5e" className="cursor-pointer" />
            <circle cx="380" cy="30" r="5" fill="#f43f5e" className="animate-pulse cursor-pointer" />
            <circle cx="420" cy="50" r="4" fill="#f43f5e" className="cursor-pointer" />
            <circle cx="880" cy="60" r="4" fill="#f43f5e" className="cursor-pointer" />
          </svg>

          {/* Floating Tooltip Box matching Screenshot 2 */}
          {hoveredPoint && (
            <div
              style={{ left: `${hoveredPoint.x}px`, top: `${hoveredPoint.y}px` }}
              className="absolute z-20 bg-slate-950/95 border border-slate-700/80 rounded-xl p-3 shadow-2xl text-[11px] font-mono space-y-1 text-slate-200 pointer-events-none"
            >
              <div className="text-slate-400 font-bold border-b border-slate-800 pb-1">{hoveredPoint.time}</div>
              <div>实际值: <span className="text-cyan-300 font-bold">{hoveredPoint.actualVal}</span></div>
              <div>是否为告警点: <span className="text-rose-400 font-bold">是</span></div>
            </div>
          )}
        </div>

        {/* Range Slider Preview Below Chart */}
        <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500 font-mono">
          <span>{SINGLE_METRIC_DEFAULTS.chartStartTime}</span>
          <div className="h-2 w-full mx-4 bg-slate-800 rounded-full relative overflow-hidden">
            <div className="absolute inset-y-0 left-1/4 right-1/4 bg-cyan-500/30 border border-cyan-400/50 rounded-full" />
          </div>
          <span>{SINGLE_METRIC_DEFAULTS.chartEndTime}</span>
        </div>
      </div>

      {/* ===================== SECTION 5: 告警列表 (Alert Table - Screenshot 2 Rows 100% Match) ===================== */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4 text-xs">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <div className="font-bold text-white text-xs">告警列表</div>
          <div className="text-xs text-slate-400 font-mono">
            单指标告警记录: <strong className="text-cyan-400">{filteredAlerts.length}</strong> / {currentDataset.alerts.length} 条
          </div>
        </div>

        <SingleMetricAlertFilterRow
          alerts={currentDataset.alerts}
          level={levelFilter}
          keyword={keyword}
          onLevelChange={handleLevelChange}
          onKeywordChange={handleKeywordChange}
        />
        <SingleMetricSummaryBar summary={summary} datasetTotal={currentDataset.alerts.length} />

        {/* Table Container */}
        <div className="overflow-x-auto rounded-xl border border-slate-800/80">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-900/90 text-slate-400 font-medium border-b border-slate-800">
              <tr>
                <th className="py-3 px-3 whitespace-nowrap">序号</th>
                <th className="py-3 px-3 whitespace-nowrap">检测时间</th>
                <th className="py-3 px-3 whitespace-nowrap">告警时间</th>
                <th className="py-3 px-3 whitespace-nowrap">告警级别</th>
                <th className="py-3 px-3 whitespace-nowrap">告警标题</th>
                <th className="py-3 px-3 whitespace-nowrap">告警正文</th>
                <th className="py-3 px-3 whitespace-nowrap">实际值</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {pagedAlerts.map((row) => (
                <tr key={row.id} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-3 px-3 text-slate-400 font-bold whitespace-nowrap">{row.id}</td>
                  <td className="py-3 px-3 text-slate-200 whitespace-nowrap">{row.checkTime}</td>
                  <td className="py-3 px-3 text-slate-200 whitespace-nowrap">{row.alertTime}</td>
                  <td className="py-3 px-3 font-sans whitespace-nowrap">
                    {row.level === '重大告警' && (
                      <span className="bg-rose-500/20 text-rose-400 font-bold px-2 py-0.5 rounded border border-rose-500/30">
                        重大告警
                      </span>
                    )}
                    {row.level === '高级告警' && (
                      <span className="bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded border border-amber-500/30">
                        高级告警
                      </span>
                    )}
                    {row.level === '中级告警' && (
                      <span className="text-sky-400 font-medium">中级告警</span>
                    )}
                    {row.level === '一般告警' && (
                      <span className="text-slate-300 font-medium">一般告警</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-slate-200 font-sans font-medium whitespace-nowrap">{row.title}</td>
                  <td className="py-3 px-3 text-slate-300 font-sans whitespace-nowrap">{row.body}</td>
                  <td className="py-3 px-3 text-cyan-300 underline font-bold whitespace-nowrap cursor-pointer">
                    {row.actualVal}
                  </td>
                </tr>
              ))}
              {pagedAlerts.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 px-3 text-center text-slate-400 font-sans">
                    无符合筛选条件的告警记录
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Pagination Bar：页码与总页数由筛选后列表推导 */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 border-t border-slate-800/80 pt-3">
          <div>共{filteredAlerts.length}条记录 第{safePage}/{totalPages}页</div>
          <div className="flex items-center gap-1 font-mono">
            <button
              disabled={safePage <= 1}
              onClick={() => setPage(safePage - 1)}
              className="px-2 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white disabled:opacity-40"
            >
              &lt;
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNo) => (
              <button
                key={pageNo}
                onClick={() => setPage(pageNo)}
                className={
                  pageNo === safePage
                    ? 'px-2.5 py-1 bg-sky-500 text-white font-bold rounded'
                    : 'px-2.5 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white'
                }
              >
                {pageNo}
              </button>
            ))}
            <button
              disabled={safePage >= totalPages}
              onClick={() => setPage(safePage + 1)}
              className="px-2 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white disabled:opacity-40"
            >
              &gt;
            </button>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              className="bg-slate-900 border border-slate-800 text-slate-300 rounded px-2 py-1 ml-2"
            >
              {SINGLE_PAGE_SIZE_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}条/页</option>
              ))}
            </select>
            <span className="ml-2">跳至</span>
            <input
              type="number"
              min={1}
              max={totalPages}
              value={safePage}
              onChange={(e) => {
                const target = Number(e.target.value);
                if (target >= 1 && target <= totalPages) setPage(target);
              }}
              className="w-12 bg-slate-900 border border-slate-800 text-center text-white rounded py-0.5"
            />
            <span>页</span>
          </div>
        </div>
      </div>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-cyan-950 border border-cyan-500/50 text-cyan-200 px-4 py-3 rounded-2xl shadow-xl text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
