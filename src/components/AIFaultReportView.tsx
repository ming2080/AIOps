import React, { useMemo, useState } from 'react';
import { Activity, CheckCircle2, RefreshCw } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Line,
  Scatter,
} from 'recharts';

import {
  DAILY_PREDICTION_STATS,
  AI_PREDICT_ALERTS,
  AI_ANOMALY_ALERTS,
  NMS_ALERTS,
  BUBBLE_TIMELINE_PREDICT,
  BUBBLE_TIMELINE_ANOMALY,
  PERFORMANCE_METRICS_DATA,
  LOG_DATA,
  EVENT_DATA,
  FAULT_REPORT_DATE,
  FAULT_REPORT_VM_IP,
  FAULT_REPORT_MAIN_TABS,
  FAULT_REPORT_HEADER_FIELDS,
  FAULT_HISTORY_PREDICTION,
  FAULT_LATEST_PREDICTION,
  sumDailyPredictFaults,
  sumDailyAlerts,
  countDistinctAnomalyMetrics,
  summarizeFaultPerf,
  buildFaultFilterOptions,
  filterFaultLogs,
  filterFaultEvents,
} from '../data/aiFaultReport';
import type { FaultReportMainTab, FaultAlarmSubTab } from '../types/aiops';
import { FaultTrendTimeline } from './FaultTrendTimeline';
import { FaultReportSummaryCards } from './FaultReportSummaryCards';
import { FaultLogEventFilterRow } from './FaultLogEventFilterRow';

interface AIFaultReportViewProps {
  onOpenRootCause?: (alarmId: string) => void;
}

export const AIFaultReportView: React.FC<AIFaultReportViewProps> = ({ onOpenRootCause }) => {
  // Main Panel Tabs: '告警' | '性能指标' | '日志' | '事件'
  const [mainTab, setMainTab] = useState<FaultReportMainTab>('告警');

  // Alarm Sub Tabs: 'AI故障预测' | 'AI异常检测' | '网管中心'
  const [alarmSubTab, setAlarmSubTab] = useState<FaultAlarmSubTab>('AI故障预测');
  const [logLevel, setLogLevel] = useState('全部');
  const [logKeyword, setLogKeyword] = useState('');
  const [eventType, setEventType] = useState('全部');
  const [eventKeyword, setEventKeyword] = useState('');

  // Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // 故障预测统计区总数由本页数据推导，替代手写数字（原 41/35 与每日统计求和 30/23 对不上）
  const totalPredictFaults = sumDailyPredictFaults(DAILY_PREDICTION_STATS);
  const totalDailyAlerts = sumDailyAlerts(DAILY_PREDICTION_STATS);
  const anomalyMetricCount = countDistinctAnomalyMetrics(AI_ANOMALY_ALERTS);
  const perfSummary = useMemo(() => summarizeFaultPerf(PERFORMANCE_METRICS_DATA), []);
  const logLevelOptions = useMemo(() => buildFaultFilterOptions(LOG_DATA, (r) => r.level), []);
  const eventTypeOptions = useMemo(() => buildFaultFilterOptions(EVENT_DATA, (r) => r.type), []);
  const filteredLogs = useMemo(() => filterFaultLogs(LOG_DATA, logLevel, logKeyword), [logLevel, logKeyword]);
  const filteredEvents = useMemo(
    () => filterFaultEvents(EVENT_DATA, eventType, eventKeyword),
    [eventType, eventKeyword],
  );
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6 text-slate-100 font-sans animate-fadeIn pb-12">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-8 z-50 bg-sky-500/90 border border-sky-400 text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-bold animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header Information Bar (Matches Screenshot 1 Header) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          {FAULT_REPORT_HEADER_FIELDS.map((field) => (
            <div key={field.label} className="flex items-center gap-2">
              <span className="text-slate-400">{field.label}：</span>
              <span
                className={
                  field.tone === 'cyan'
                    ? 'text-cyan-400 font-bold'
                    : field.tone === 'sky'
                      ? 'text-sky-300 font-semibold'
                      : 'text-slate-200'
                }
              >
                {field.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Container Header: ▶ AI故障预测报告 */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <span className="text-sky-400 text-sm">▶</span>
            <span>AI故障预测报告</span>
          </h2>
          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={() => showToast('已成功刷新AI故障预测报告数据')}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 text-sky-400" />
              <span>刷新报告</span>
            </button>
          </div>
        </div>

        {/* SECTION 1: 故障预测统计 (Matches Screenshot 1) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-6">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-400" />
            <span>故障预测统计</span>
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Big Totals */}
            <div className="lg:col-span-4 space-y-5 bg-slate-900/60 p-5 rounded-xl border border-slate-800/80">
              <div className="flex items-center justify-between">
                <span className="text-slate-300 text-sm font-medium">预测故障总数：</span>
                <span className="text-4xl font-extrabold text-rose-500 font-mono tracking-tight">{totalPredictFaults}</span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                <div>
                  <span className="text-slate-300 text-sm font-medium block">告警总数：</span>
                  <span className="text-[11px] text-slate-500 block">(AI异常检测和网管告警总数)</span>
                </div>
                <span className="text-3xl font-extrabold text-amber-500 font-mono tracking-tight">{totalDailyAlerts}</span>
              </div>
            </div>

            {/* Right Chart: 近7日每日预测故障数和其他告警总数统计 */}
            <div className="lg:col-span-8 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 h-48">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2 font-mono">
                <span className="text-sky-300 font-medium">近7日每日预测故障数和其他告警总数统计</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-rose-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> 预测故障数
                  </span>
                  <span className="flex items-center gap-1.5 text-amber-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> 告警数
                  </span>
                </div>
              </div>

              <div className="h-36 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={DAILY_PREDICTION_STATS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gradFaults" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gradAlerts" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[0, 10]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="predictFaults" stroke="#f43f5e" strokeWidth={2.5} fill="url(#gradFaults)" name="预测故障数" />
                    <Area type="monotone" dataKey="totalAlerts" stroke="#f59e0b" strokeWidth={2.5} fill="url(#gradAlerts)" name="告警数" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <FaultReportSummaryCards
            anomalyMetricCount={anomalyMetricCount}
            anomalyAlertCount={AI_ANOMALY_ALERTS.length}
            predictAlertCount={AI_PREDICT_ALERTS.length}
            nmsAlertCount={NMS_ALERTS.length}
            history={FAULT_HISTORY_PREDICTION}
            latest={FAULT_LATEST_PREDICTION}
          />
        </div>

        <FaultTrendTimeline
          predict={BUBBLE_TIMELINE_PREDICT}
          anomaly={BUBBLE_TIMELINE_ANOMALY}
          date={FAULT_REPORT_DATE}
        />

        {/* SECTION 3: Main Navigation Tabbed Panel (Matches Screenshots 3, 4, 5, 6) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
          {/* Main Tabs Header: [ 告警 ] [ 性能指标 ] [ 日志 ] [ 事件 ] */}
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            {FAULT_REPORT_MAIN_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setMainTab(tab)}
                className={`px-5 py-2 text-xs font-bold rounded-xl transition-all ${
                  mainTab === tab
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20 ring-2 ring-sky-400/40'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {tab}{tab === '日志' ? `（${filteredLogs.length}/${LOG_DATA.length}）` : tab === '事件' ? `（${filteredEvents.length}/${EVENT_DATA.length}）` : ''}
              </button>
            ))}
          </div>

          {/* ========================================================
              TAB 1: 告警 (Sub-Tabs: AI故障预测 | AI异常检测 | 网管中心)
             ======================================================== */}
          {mainTab === '告警' && (
            <div className="space-y-4">
              {/* Sub-Tabs Row */}
              <div className="flex items-center gap-2">
                {(
                  [
                    { label: 'AI故障预测', count: AI_PREDICT_ALERTS.length },
                    { label: 'AI异常检测', count: AI_ANOMALY_ALERTS.length },
                    { label: '网管中心', count: NMS_ALERTS.length },
                  ] as const
                ).map((sub) => (
                  <button
                    key={sub.label}
                    onClick={() => setAlarmSubTab(sub.label)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                      alarmSubTab === sub.label
                        ? 'bg-slate-800 text-sky-400 font-bold border border-sky-500/50'
                        : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800/80'
                    }`}
                  >
                    {sub.label}（{sub.count}）
                  </button>
                ))}
              </div>

              {/* Sub-Tab 1.1: AI故障预测 表格 (Matches Screenshot 3) */}
              {alarmSubTab === 'AI故障预测' && (
                <div className="space-y-3">
                  <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-900/80 text-xs">
                    <table className="w-full text-left border-collapse font-mono">
                      <thead>
                        <tr className="bg-slate-800/80 text-slate-300 border-b border-slate-700 text-[11px]">
                          <th className="py-3 px-3 w-14">序号</th>
                          <th className="py-3 px-3 w-40">检测时间</th>
                          <th className="py-3 px-3 w-40">告警时间</th>
                          <th className="py-3 px-3 w-24">告警级别</th>
                          <th className="py-3 px-3 w-48">告警标题</th>
                          <th className="py-3 px-3">告警正文</th>
                          <th className="py-3 px-3 text-center w-36">操作</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-slate-300">
                        {AI_PREDICT_ALERTS.map((row) => (
                          <tr key={row.seq} className="hover:bg-slate-800/50 transition-colors">
                            <td className="py-3.5 px-3 text-slate-400 text-center">{row.seq}</td>
                            <td className="py-3.5 px-3">
                              <div className="flex items-center gap-1.5">
                                {row.isNew && (
                                  <span className="text-[10px] font-bold text-rose-500 bg-rose-500/10 px-1 rounded border border-rose-500/30">
                                    New!
                                  </span>
                                )}
                                <span className="text-slate-200 font-mono">{row.checkTime}</span>
                              </div>
                            </td>
                            <td className="py-3.5 px-3 text-slate-300 font-mono">{row.alarmTime}</td>
                            <td className="py-3.5 px-3">
                              <span
                                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                  row.level === '致命'
                                    ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                                    : row.level === '严重'
                                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                    : row.level === '重要'
                                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                                }`}
                              >
                                {row.level}
                              </span>
                            </td>
                            <td className="py-3.5 px-3 font-bold text-white font-sans">{row.title}</td>
                            <td className="py-3.5 px-3 font-sans text-slate-300 leading-relaxed max-w-xl text-[11px]">
                              {row.body}
                            </td>
                            <td className="py-3.5 px-3 text-center font-sans whitespace-nowrap">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={() => {
                                    setMainTab('性能指标');
                                    showToast('已切换至 [性能指标] 时序推演图谱');
                                  }}
                                  className="text-sky-400 hover:text-sky-300 hover:underline font-medium"
                                >
                                  性能指标监控
                                </button>
                                <span className="text-slate-600">|</span>
                                <button
                                  onClick={() => {
                                    if (onOpenRootCause) onOpenRootCause(`ALM-PRED-${row.seq}`);
                                    showToast(`正在对告警 [${row.title}] 执行智能根因定位...`);
                                  }}
                                  className="text-cyan-400 hover:text-cyan-300 hover:underline font-medium"
                                >
                                  根因分析
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>


                </div>
              )}

              {/* Sub-Tab 1.2: AI异常检测 表格 */}
              {alarmSubTab === 'AI异常检测' && (
                <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-900/80 text-xs">
                  <table className="w-full text-left border-collapse font-mono">
                    <thead>
                      <tr className="bg-slate-800/80 text-slate-300 border-b border-slate-700">
                        <th className="py-3 px-3">序号</th>
                        <th className="py-3 px-3">检测时间</th>
                        <th className="py-3 px-3">检测指标</th>
                        <th className="py-3 px-3">实测值</th>
                        <th className="py-3 px-3">基线预测值</th>
                        <th className="py-3 px-3">告警级别</th>
                        <th className="py-3 px-3">异常描述</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-300">
                      {AI_ANOMALY_ALERTS.map((row) => (
                        <tr key={row.seq} className="hover:bg-slate-800/40">
                          <td className="py-3 px-3 text-slate-400">{row.seq}</td>
                          <td className="py-3 px-3 text-slate-300">{row.time}</td>
                          <td className="py-3 px-3 text-cyan-300 font-sans font-medium">{row.metric}</td>
                          <td className="py-3 px-3 text-rose-400 font-bold">{row.val}</td>
                          <td className="py-3 px-3 text-slate-400">{row.baseline}</td>
                          <td className="py-3 px-3 font-sans">
                            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold text-[11px]">
                              {row.level}
                            </span>
                          </td>
                          <td className="py-3 px-3 font-sans text-white">{row.title}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Sub-Tab 1.3: 网管中心 表格 */}
              {alarmSubTab === '网管中心' && (
                <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-900/80 text-xs">
                  <table className="w-full text-left border-collapse font-mono">
                    <thead>
                      <tr className="bg-slate-800/80 text-slate-300 border-b border-slate-700">
                        <th className="py-3 px-3">序号</th>
                        <th className="py-3 px-3">发生时间</th>
                        <th className="py-3 px-3">来源</th>
                        <th className="py-3 px-3">级别</th>
                        <th className="py-3 px-3">告警标题</th>
                        <th className="py-3 px-3">告警正文</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-300">
                      {NMS_ALERTS.map((row) => (
                        <tr key={row.seq} className="hover:bg-slate-800/40">
                          <td className="py-3 px-3 text-slate-400">{row.seq}</td>
                          <td className="py-3 px-3 text-slate-300">{row.time}</td>
                          <td className="py-3 px-3 font-sans text-sky-400">{row.source}</td>
                          <td className="py-3 px-3 font-sans">
                            <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold text-[11px]">
                              {row.level}
                            </span>
                          </td>
                          <td className="py-3 px-3 font-sans font-bold text-white">{row.title}</td>
                          <td className="py-3 px-3 font-sans text-slate-400">{row.body}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ========================================================
              TAB 2: 性能指标 (Matches Screenshot 4)
             ======================================================== */}
          {mainTab === '性能指标' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">虚拟机：</span>
                  <span className="text-cyan-400 font-bold">{FAULT_REPORT_VM_IP}</span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-[11px]">
                  <span className="flex items-center gap-1.5 text-slate-200">
                    <span className="w-3 h-0.5 bg-slate-200 inline-block" /> CPU利用率
                  </span>
                  <span className="flex items-center gap-1.5 text-sky-400">
                    <span className="w-3 h-0.5 bg-sky-400 inline-block" /> 内存利用率
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <span className="w-3 h-0.5 bg-emerald-400 inline-block" /> 网络数据包速率
                  </span>
                  <span className="flex items-center gap-1.5 text-purple-400">
                    <span className="w-3 h-0.5 bg-purple-400 inline-block" /> 磁盘I/O队列
                  </span>
                  <span className="flex items-center gap-1 text-amber-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> 预测故障触发点
                  </span>
                  <span className="flex items-center gap-1 text-rose-500">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> 预测故障点
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] font-mono text-slate-400 bg-slate-900/80 px-3 py-2 rounded-xl border border-slate-800">
                <span>采样点 <span className="text-white font-bold">{perfSummary.pointCount}</span>（{perfSummary.firstTime} ~ {perfSummary.lastTime}）</span>
                <span>触发点 <span className="text-amber-400 font-bold">{perfSummary.triggerCount}</span></span>
                <span>故障点 <span className="text-rose-400 font-bold">{perfSummary.faultPointCount}</span></span>
                <span>CPU峰值 <span className="text-white font-bold">{perfSummary.cpuPeak}%</span></span>
                <span>内存峰值 <span className="text-sky-400 font-bold">{perfSummary.memPeak}%</span></span>
                <span>网络速率峰值 <span className="text-emerald-400 font-bold">{perfSummary.netPeak}%</span></span>
                <span>I/O队列峰值 <span className="text-purple-400 font-bold">{perfSummary.ioPeak}%</span></span>
              </div>

              <div className="h-80 w-full bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={PERFORMANCE_METRICS_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[0, 100]} />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-slate-950 border border-slate-700 p-3 rounded-xl shadow-2xl text-xs font-mono space-y-1">
                              <div className="text-slate-300 font-bold border-b border-slate-800 pb-1">
                                {FAULT_REPORT_DATE} {label}:00
                              </div>
                              <div className="text-slate-200">CPU利用率: <span className="font-bold text-white">{data.cpu}%</span></div>
                              <div className="text-sky-400">内存利用率: <span className="font-bold">{data.mem}%</span></div>
                              <div className="text-emerald-400">网络数据包速率: <span className="font-bold">{data.netRate}%</span></div>
                              <div className="text-purple-400">磁盘I/O队列: <span className="font-bold">{data.ioQueue}%</span></div>
                              <div className="text-amber-400 pt-1 border-t border-slate-800/80">
                                是否为预测故障触发点: <span className="font-bold">{data.trigger ? '是' : '否'}</span>
                              </div>
                              <div className="text-rose-400">
                                是否为预测故障点: <span className="font-bold">{data.isFaultPoint ? '是' : '否'}</span>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Line type="monotone" dataKey="cpu" stroke="#e2e8f0" strokeWidth={1.5} dot={false} name="CPU利用率" />
                    <Line type="monotone" dataKey="mem" stroke="#38bdf8" strokeWidth={2} dot={false} name="内存利用率" />
                    <Line type="monotone" dataKey="netRate" stroke="#34d399" strokeWidth={2} dot={false} name="网络数据包速率" />
                    <Line type="monotone" dataKey="ioQueue" stroke="#c084fc" strokeWidth={1.5} dot={false} name="磁盘I/O队列" />
                    <Scatter dataKey="trigger" fill="#f59e0b" name="预测故障触发点" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB 3: 日志 (Matches Screenshot 5)
             ======================================================== */}
          {mainTab === '日志' && (
            <div className="space-y-3">
              <FaultLogEventFilterRow
                selectLabel="重要级别"
                options={logLevelOptions}
                selected={logLevel}
                onSelect={setLogLevel}
                keyword={logKeyword}
                onKeyword={setLogKeyword}
                keywordPlaceholder="搜索服务 / 程序 / 标签 / 正文"
                total={LOG_DATA.length}
                filtered={filteredLogs.length}
                onReset={() => { setLogLevel('全部'); setLogKeyword(''); }}
              />
            <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-900/80 text-xs">
              <table className="w-full text-left border-collapse font-mono">
                <thead>
                  <tr className="bg-slate-800/80 text-slate-300 border-b border-slate-700">
                    <th className="py-3 px-3">序号</th>
                    <th className="py-3 px-3">产生时间</th>
                    <th className="py-3 px-3">类别</th>
                    <th className="py-3 px-3">服务</th>
                    <th className="py-3 px-3">程序</th>
                    <th className="py-3 px-3">重要级别</th>
                    <th className="py-3 px-3">标签</th>
                    <th className="py-3 px-3">日志正文</th>
                    <th className="py-3 px-3 text-center">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {filteredLogs.map((row) => (
                    <tr key={row.seq} className="hover:bg-slate-800/40">
                      <td className="py-3.5 px-3 text-slate-400">{row.seq}</td>
                      <td className="py-3.5 px-3 text-slate-200">{row.time}</td>
                      <td className="py-3.5 px-3 font-sans text-sky-300">{row.category}</td>
                      <td className="py-3.5 px-3 font-sans text-slate-300">{row.service}</td>
                      <td className="py-3.5 px-3 text-slate-400">{row.program}</td>
                      <td className="py-3.5 px-3 font-sans">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            row.level === 'CRITICAL' || row.level === 'ERROR'
                              ? 'bg-rose-500/20 text-rose-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {row.level}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-cyan-400 font-mono text-[11px]">{row.tag}</td>
                      <td className="py-3.5 px-3 font-mono text-slate-300 text-[11px] max-w-lg truncate">{row.body}</td>
                      <td className="py-3.5 px-3 text-center font-sans whitespace-nowrap">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => showToast(`日志详情: ${row.body}`)} className="text-sky-400 hover:underline">
                            查看详情
                          </button>
                          <span className="text-slate-600">|</span>
                          <span className="text-slate-500">预留</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredLogs.length === 0 && (
                <div className="py-8 text-center text-slate-500">无符合当前筛选条件的日志，请调整级别或关键字后重试。</div>
              )}
            </div>
            </div>
          )}

          {/* ========================================================
              TAB 4: 事件 (Matches Screenshot 6)
             ======================================================== */}
          {mainTab === '事件' && (
            <div className="space-y-3">
              <FaultLogEventFilterRow
                selectLabel="事件类型"
                options={eventTypeOptions}
                selected={eventType}
                onSelect={setEventType}
                keyword={eventKeyword}
                onKeyword={setEventKeyword}
                keywordPlaceholder="搜索来源 / 标题 / 内容"
                total={EVENT_DATA.length}
                filtered={filteredEvents.length}
                onReset={() => { setEventType('全部'); setEventKeyword(''); }}
              />
            <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-900/80 text-xs">
              <table className="w-full text-left border-collapse font-mono">
                <thead>
                  <tr className="bg-slate-800/80 text-slate-300 border-b border-slate-700">
                    <th className="py-3 px-3">序号</th>
                    <th className="py-3 px-3">时间</th>
                    <th className="py-3 px-3">事件来源</th>
                    <th className="py-3 px-3">事件类型</th>
                    <th className="py-3 px-3">事件标题</th>
                    <th className="py-3 px-3">事件内容</th>
                    <th className="py-3 px-3 text-center">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {filteredEvents.map((row) => (
                    <tr key={row.seq} className="hover:bg-slate-800/40">
                      <td className="py-3.5 px-3 text-slate-400">{row.seq}</td>
                      <td className="py-3.5 px-3 text-slate-200">{row.time}</td>
                      <td className="py-3.5 px-3 font-sans text-sky-400 font-bold">{row.source}</td>
                      <td className="py-3.5 px-3 font-sans text-cyan-300">{row.type}</td>
                      <td className="py-3.5 px-3 font-sans font-bold text-white">{row.title}</td>
                      <td className="py-3.5 px-3 font-sans text-slate-300 text-[11px] max-w-xl">{row.content}</td>
                      <td className="py-3.5 px-3 text-center font-sans whitespace-nowrap">
                        <button onClick={() => showToast(`已调阅 [${row.title}] 操作审计日志`)} className="text-sky-400 hover:underline">
                          操作日志
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredEvents.length === 0 && (
                <div className="py-8 text-center text-slate-500">无符合当前筛选条件的事件，请调整类型或关键字后重试。</div>
              )}
            </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
