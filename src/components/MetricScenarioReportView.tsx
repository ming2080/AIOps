import React, { useState, useMemo } from 'react';
import {
  Search,
  RotateCcw,
  Activity,
  Layers,
  BarChart2,
  CheckCircle2,
  ChevronDown,
  Sliders,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { calcAlertRatePercent } from '../data/alertRate';
import {
  SCENARIO_CHART_LEGEND,
  SCENARIO_CHART_TICKS,
  SCENARIO_DATASETS,
  SCENARIO_DEFAULTS,
  SCENARIO_DEFAULT_TOOLTIP,
  SCENARIO_LEVEL_RANGES,
  SCENARIO_METRIC_OPTIONS,
  SCENARIO_MODEL_FIELDS,
  SCENARIO_PAGE_SIZE,
  SCENARIO_PAGE_SIZE_OPTIONS,
  SCENARIO_PERIOD_OPTIONS,
  SCENARIO_RESOURCE_POOL,
  SCENARIO_TARGET_FIELDS,
  filterScenarioAnomalies,
  scenarioTabNames,
  summarizeScenarioAnomalies,
  type ScenarioLevelFilter,
} from '../data/metricScenarioReport';
import { MetricScenarioFilterRow } from './MetricScenarioFilterRow';
import { MetricScenarioSummaryBar } from './MetricScenarioSummaryBar';


export const MetricScenarioReportView: React.FC = () => {
  // Search filter states
  const [selectedMetric, setSelectedMetric] = useState<string>(SCENARIO_DEFAULTS.metricOption);
  const [period, setPeriod] = useState<string>(SCENARIO_DEFAULTS.period);
  const [startDate, setStartDate] = useState<string>(SCENARIO_DEFAULTS.startDate);
  const [endDate, setEndDate] = useState<string>(SCENARIO_DEFAULTS.endDate);

  // Scenario Tab state
  const [activeScenarioTab, setActiveScenarioTab] = useState<string>(SCENARIO_DEFAULTS.activeTab);
  const [levelFilter, setLevelFilter] = useState<ScenarioLevelFilter>('ALL');
  const [keyword, setKeyword] = useState<string>('');

  // Realtime simulation state
  const [refreshSeed, setRefreshSeed] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Hover Tooltip state
  const [hoveredPoint, setHoveredPoint] = useState<{
    time: string;
    actualVal: string;
    baselineVal: string;
    upperVal: string;
    lowerVal: string;
    isBreach: boolean;
    x: number;
    y: number;
  } | null>(SCENARIO_DEFAULT_TOOLTIP);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Active dataset
  const currentDataset = useMemo(() => {
    return SCENARIO_DATASETS[activeScenarioTab] || SCENARIO_DATASETS[SCENARIO_DEFAULTS.activeTab];
  }, [activeScenarioTab]);

  const filteredAnomalies = useMemo(
    () => filterScenarioAnomalies(currentDataset.anomalies, levelFilter, keyword),
    [currentDataset, levelFilter, keyword],
  );
  const summary = useMemo(() => summarizeScenarioAnomalies(filteredAnomalies), [filteredAnomalies]);

  const handleRefreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setRefreshSeed((prev) => prev + 1);
      setIsRefreshing(false);
      setToastMessage('已完成主机负载异常检测报告场景数据全量重新更新！');
      setTimeout(() => setToastMessage(null), 3000);
    }, 600);
  };

  const handleSearch = () => {
    setToastMessage(`已查询【${selectedMetric}】在 ${period} 范围内的场景异常报告`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleReset = () => {
    setSelectedMetric(SCENARIO_DEFAULTS.metricOption);
    setPeriod(SCENARIO_DEFAULTS.period);
    setStartDate(SCENARIO_DEFAULTS.startDate);
    setEndDate(SCENARIO_DEFAULTS.endDate);
    setLevelFilter('ALL');
    setKeyword('');
    setToastMessage('已重置场景筛选条件');
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header Title */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          <span>主机负载异常检测报告</span>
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
            控制台实时同步: <strong className="text-cyan-400 font-bold">{SCENARIO_DEFAULTS.syncTime}</strong>
          </div>
        </div>
      </div>

      {/* Top Form Filter Bar */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-300 font-medium">统计指标:</span>
          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500"
          >
            {SCENARIO_METRIC_OPTIONS.map((option) => (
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
            {SCENARIO_PERIOD_OPTIONS.map((option) => (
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

      {/* ===================== SECTION 1: ▶ 指标异常检测报告 ===================== */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-l-4 border-cyan-400 pl-3">
          <h3 className="text-xs font-bold text-cyan-400">▶ 指标异常检测报告</h3>
          <BarChart2 className="w-4 h-4 text-slate-500 hover:text-cyan-400 cursor-pointer" />
        </div>

        <div className="pt-1 text-xs font-bold text-white">检测统计</div>

        {/* 3 Scenario Tabs Matching Screenshot 1 */}
        <div className="grid grid-cols-3 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80 text-xs text-center font-medium">
          {scenarioTabNames().map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveScenarioTab(tab); setLevelFilter('ALL'); setKeyword(''); }}
              className={`py-2.5 rounded-xl transition-all ${
                activeScenarioTab === tab
                  ? 'bg-slate-800 text-white font-bold shadow-md shadow-slate-950/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Horizontal Gray Stats Card Bar Matching Screenshot 1 */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-around text-xs gap-4 font-mono">
          <div>检测点总数: <strong className="text-cyan-300 text-sm">{currentDataset.totalPoints + refreshSeed * 2}</strong></div>
          <div>告警数: <strong className="text-rose-500 text-sm font-bold">{currentDataset.alertCount}</strong></div>
          <div>告警占比: <strong className="text-rose-400 font-bold">{calcAlertRatePercent(currentDataset.alertCount, currentDataset.totalPoints)}%</strong></div>
          <div>超上限数: <strong className="text-amber-300 font-bold">{currentDataset.upperBreachCount}</strong></div>
          <div>超下限数: <strong className="text-amber-300 font-bold">{currentDataset.lowerBreachCount}</strong></div>
        </div>
      </div>

      {/* ===================== SECTION 2: 检测对象 (Target Metadata) ===================== */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3 text-xs">
        <div className="font-bold text-white text-xs border-b border-slate-800/80 pb-2">检测对象</div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-y-3 gap-x-4 text-slate-300">
          {SCENARIO_TARGET_FIELDS.map((field) => (
            <div key={field.label}><span className="text-slate-400">{field.label}:</span> <span className={`font-mono ${field.valueClass ?? 'text-slate-200'}`}>{field.value}</span></div>
          ))}
          <div className="md:col-span-5 pt-1 text-slate-300">
            <span className="text-slate-400">{SCENARIO_RESOURCE_POOL.label}:</span> <span className="text-cyan-300 font-semibold font-sans">{SCENARIO_RESOURCE_POOL.value}</span> <span className="text-slate-500 text-[11px]">{SCENARIO_RESOURCE_POOL.note}</span>
          </div>
        </div>
      </div>

      {/* ===================== SECTION 3: AI模型 (AI Model Specs) ===================== */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3 text-xs">
        <div className="font-bold text-white text-xs border-b border-slate-800/80 pb-2">AI模型</div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-y-3 gap-x-4 text-slate-300 font-mono">
          {SCENARIO_MODEL_FIELDS.map((field, idx) => (
            <div key={`${field.label}-${idx}`}><span className="text-slate-400">{field.label}:</span> <span className={`${field.mono === false ? 'font-sans' : ''} ${field.valueClass ?? 'text-slate-200'}`}>{field.value}</span></div>
          ))}
        </div>
      </div>

      {/* ===================== SECTION 4: AI检测看板 (Timeseries Chart & Tooltip) ===================== */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
          <div className="space-y-1">
            <div className="font-bold text-white text-sm">AI检测看板</div>
            <div className="flex flex-wrap items-center gap-4 text-slate-300 font-mono">
              <span>最新检测点时间: <strong className="text-slate-100">{currentDataset.lastCheckTime}</strong></span>
              <span>{activeScenarioTab}: <strong className="text-cyan-400">{currentDataset.currentVal}</strong></span>
            </div>
            <div className="text-slate-300">
              AI结论: 最新检测性能上限{currentDataset.upperLimit}，下限{currentDataset.lowerLimit}，当前值{currentDataset.currentVal}，超出上限范围为 <span className="text-rose-500 font-bold">{SCENARIO_DEFAULTS.exceedConclusion}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-300">
            {SCENARIO_CHART_LEGEND.map((item) => (
              <span key={item.label} className="flex items-center gap-1.5">
                <span className={item.swatchClass} />
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* Dynamic Envelope Timeseries Chart */}
        <div className="relative h-64 w-full bg-slate-900/50 rounded-2xl border border-slate-800 p-4">
          <svg className="w-full h-full" viewBox="0 0 900 200" preserveAspectRatio="none">
            <defs>
              <linearGradient id="scenarioBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {SCENARIO_CHART_TICKS.map((val) => {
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

            {/* Shaded Envelope Interval */}
            <path
              d="M 40,120 Q 200,110 350,115 T 500,120 T 700,110 T 880,120 L 880,160 Q 700,150 500,155 T 350,160 T 200,150 T 40,160 Z"
              fill="url(#scenarioBg)"
              stroke="#38bdf8"
              strokeWidth="0.5"
              strokeDasharray="2 2"
            />

            {/* Actual Curve */}
            <path
              d="M 40,130 Q 150,120 250,125 Q 320,110 380,30 Q 420,50 480,120 T 650,140 T 800,110 L 880,60"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
            />

            {/* Baseline (Dashed Gray) */}
            <path
              d="M 40,135 Q 200,125 350,130 T 500,135 T 700,125 T 880,135"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Red Alert Breach Points */}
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
              <div>基线值: <span className="text-slate-300">{hoveredPoint.baselineVal}</span></div>
              <div>上限值: <span className="text-slate-300">{hoveredPoint.upperVal}</span></div>
              <div>下限值: <span className="text-slate-300">{hoveredPoint.lowerVal}</span></div>
              <div>是否超限: <span className="text-rose-400 font-bold">是</span></div>
            </div>
          )}
        </div>

        {/* Range Slider Preview Below Chart */}
        <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500 font-mono">
          <span>{SCENARIO_DEFAULTS.chartStartTime}</span>
          <div className="h-2 w-full mx-4 bg-slate-800 rounded-full relative overflow-hidden">
            <div className="absolute inset-y-0 left-1/4 right-1/4 bg-cyan-500/30 border border-cyan-400/50 rounded-full" />
          </div>
          <span>{SCENARIO_DEFAULTS.chartEndTime}</span>
        </div>
      </div>

      {/* ===================== SECTION 5: 异常列表 (Anomaly Table - Screenshot 2 Rows 100% Match) ===================== */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
          <div className="font-bold text-white text-xs">异常列表</div>
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 font-mono">
            {SCENARIO_LEVEL_RANGES.map((item) => (
              <span key={item.label}>{item.label}: <strong className="text-slate-200">{item.range}</strong></span>
            ))}

            <button className="ml-2 px-3 py-1 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-xl transition-all shadow-md shadow-sky-500/20 flex items-center gap-1 font-sans">
              <Sliders className="w-3.5 h-3.5" />
              <span>告警规则配置</span>
            </button>
          </div>
        </div>

        <MetricScenarioFilterRow
          anomalies={currentDataset.anomalies}
          level={levelFilter}
          keyword={keyword}
          onLevelChange={setLevelFilter}
          onKeywordChange={setKeyword}
        />
        <MetricScenarioSummaryBar summary={summary} datasetTotal={currentDataset.anomalies.length} />

        {/* Table Container */}
        <div className="overflow-x-auto rounded-xl border border-slate-800/80">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-900/90 text-slate-400 font-medium border-b border-slate-800">
              <tr>
                <th className="py-3 px-3 whitespace-nowrap">序号</th>
                <th className="py-3 px-3 whitespace-nowrap">检测时间</th>
                <th className="py-3 px-3 whitespace-nowrap">告警时间</th>
                <th className="py-3 px-3 whitespace-nowrap">超限程度</th>
                <th className="py-3 px-3 whitespace-nowrap">告警级别</th>
                <th className="py-3 px-3 whitespace-nowrap">告警标题</th>
                <th className="py-3 px-3 whitespace-nowrap">告警正文</th>
                <th className="py-3 px-3 whitespace-nowrap">实际值</th>
                <th className="py-3 px-3 whitespace-nowrap">拟合值</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {filteredAnomalies.map((row) => (
                <tr key={row.id} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-3 px-3 text-slate-400 font-bold whitespace-nowrap">{row.id}</td>
                  <td className="py-3 px-3 text-slate-200 whitespace-nowrap">{row.checkTime}</td>
                  <td className="py-3 px-3 text-slate-200 whitespace-nowrap">{row.alertTime}</td>
                  <td className="py-3 px-3 text-slate-300 whitespace-nowrap">{row.exceedDegree}</td>
                  <td className="py-3 px-3 font-sans whitespace-nowrap">
                    {row.level === '超限非告警' && (
                      <span className="text-sky-400 font-medium">超限非告警</span>
                    )}
                    {row.level === '警告告警' && (
                      <span className="text-amber-400 font-medium">警告告警</span>
                    )}
                    {row.level === '高级告警' && (
                      <span className="text-rose-400 font-bold">高级告警</span>
                    )}
                    {row.level === '重大告警' && (
                      <span className="bg-rose-500/20 text-rose-300 px-1.5 py-0.5 rounded font-bold border border-rose-500/30">
                        重大告警
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-slate-200 font-sans font-medium whitespace-nowrap">{row.title}</td>
                  <td className="py-3 px-3 text-slate-300 font-sans whitespace-nowrap">{row.body}</td>
                  <td className="py-3 px-3 text-cyan-400 font-bold whitespace-nowrap">{row.actualVal}</td>
                  <td className="py-3 px-3 text-slate-300 whitespace-nowrap">{row.fittedVal}</td>
                </tr>
              ))}
              {filteredAnomalies.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-6 px-3 text-center text-slate-400 font-sans">
                    无符合当前筛选条件的异常记录
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Pagination Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 border-t border-slate-800/80 pt-3">
          <div>共{filteredAnomalies.length}条记录 第1/{Math.max(1, Math.ceil(filteredAnomalies.length / SCENARIO_PAGE_SIZE))}页</div>
          <div className="flex items-center gap-1 font-mono">
            <button className="px-2 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white">&lt;</button>
            <button className="px-2.5 py-1 bg-sky-500 text-white font-bold rounded">1</button>
            <button className="px-2.5 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white">2</button>
            <button className="px-2.5 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white">3</button>
            <button className="px-2.5 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white">4</button>
            <button className="px-2.5 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white">5</button>
            <button className="px-2 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white">&gt;</button>
            <select className="bg-slate-900 border border-slate-800 text-slate-300 rounded px-2 py-1 ml-2">
              {SCENARIO_PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size}>{size}条/页</option>
              ))}
            </select>
            <span className="ml-2">跳至</span>
            <input
              type="text"
              defaultValue="1"
              className="w-10 bg-slate-900 border border-slate-800 text-center text-white rounded py-0.5"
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
