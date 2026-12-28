import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Layers,
  Sparkles,
  TrendingUp,
  Search,
  RotateCcw,
} from 'lucide-react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

import {
  CPU_METRIC_SERIES,
  MEM_METRIC_SERIES,
  METRIC_SERIES_POINTS,
  METRIC_SERIES_START_TIME,
  METRIC_SERIES_END_TIME,
} from '../data/overallMetricSeries';
import {
  OVERALL_PRED_ALERTS,
  OVERALL_PRED_PAGE_CONFIG,
  TOTAL_OVERALL_PRED_ALERTS,
  filterOverallPredAlerts,
  summarizeOverallPredAlerts,
  type OverallPredLevelFilter,
} from '../data/overallMetricPredReport';
import { OverallPredAlertFilterRow } from './OverallPredAlertFilterRow';
import { OverallPredSummaryBar } from './OverallPredSummaryBar';

const PAGE = OVERALL_PRED_PAGE_CONFIG;

interface OverallMetricPredReportViewProps {
  onNavigate?: (subView: string) => void;
}

// 预警列表数据见 src/data/overallMetricPredReport.ts（总数与各级条数由列表推导）

export const OverallMetricPredReportView: React.FC<OverallMetricPredReportViewProps> = ({ onNavigate }) => {
  // Selected metrics to show
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(
    PAGE.defaultSelectedMetrics
  );

  const [startTime, setStartTime] = useState(PAGE.defaultStartTime);
  const [endTime, setEndTime] = useState(PAGE.defaultEndTime);
  const [alertLevel, setAlertLevel] = useState<OverallPredLevelFilter>('ALL');
  const [alertKeyword, setAlertKeyword] = useState('');

  const filteredAlerts = filterOverallPredAlerts(
    OVERALL_PRED_ALERTS,
    alertLevel,
    alertKeyword
  );
  const alertSummary = summarizeOverallPredAlerts(filteredAlerts);

  // Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const toggleMetric = (m: string) => {
    if (selectedMetrics.includes(m)) {
      if (selectedMetrics.length === 1) {
        showToast(PAGE.minMetricToast);
        return;
      }
      setSelectedMetrics(selectedMetrics.filter((x) => x !== m));
    } else {
      setSelectedMetrics([...selectedMetrics, m]);
    }
  };

  return (
    <div className="w-full bg-[#0b0f19] text-slate-200 min-h-[calc(100vh-120px)] flex flex-col gap-6 animate-fadeIn pb-12">
      {/* Toast Alert */}
      {toastMsg && (
        <div className="fixed top-20 right-8 z-50 bg-sky-500/90 border border-sky-400 text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-bold animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Main Content Container: ▶ 多指标异常检测报告 */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl backdrop-blur-md">
        <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <span className="text-sky-400 text-sm">▶</span>
            <span>{PAGE.title}</span>
          </h2>
        </div>

        {/* Section 1: 设备整体预测指标 (Matches Screenshot 1) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 font-mono text-xs">
          <div className="font-bold text-white font-sans text-sm border-b border-slate-800 pb-2">{PAGE.metricSectionTitle}</div>
          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 flex items-center gap-2">
            <span className="text-slate-400 font-sans">{PAGE.metricNamesLabel}</span>
            <span className="text-sky-300 font-bold font-sans">{PAGE.metricNames.join('，')}</span>
            <span className="text-slate-500 font-sans">共 {PAGE.metricNames.length} 项</span>
          </div>
        </div>

        {/* Section 2: 检测对象 (Matches Screenshot 1) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 font-mono text-xs">
          <div className="font-bold text-white font-sans text-sm border-b border-slate-800 pb-2">{PAGE.targetSectionTitle}</div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            {PAGE.targetFields.map((field) => (
              <div key={field.label}>
                <span className="text-slate-400 font-sans">{field.label}</span>
                <span className={`ml-1 ${field.valueClass ?? 'text-slate-200'}`}>{field.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: 预警列表 (Matches Screenshot 1) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>{PAGE.alertSectionTitle}</span>
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">{PAGE.alertSortLabel}</span>
          </div>

          <OverallPredAlertFilterRow
            alerts={OVERALL_PRED_ALERTS}
            level={alertLevel}
            keyword={alertKeyword}
            onLevelChange={setAlertLevel}
            onKeywordChange={setAlertKeyword}
          />
          <OverallPredSummaryBar
            summary={alertSummary}
            totalAlerts={TOTAL_OVERALL_PRED_ALERTS}
          />

          <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-900/80">
            <table className="w-full text-left border-collapse font-mono">
              <thead>
                <tr className="bg-slate-800/80 text-slate-300 border-b border-slate-700 text-[11px]">
                  <th className="py-3 px-3 w-14 text-center">序号</th>
                  <th className="py-3 px-3 w-40">检测时间</th>
                  <th className="py-3 px-3 w-40">预警时间</th>
                  <th className="py-3 px-3 w-24">预警级别</th>
                  <th className="py-3 px-3 w-36">预警标题</th>
                  <th className="py-3 px-3">预警正文</th>
                  <th className="py-3 px-3 w-20 text-center">预测值</th>
                  <th className="py-3 px-3 w-20 text-center">上限</th>
                  <th className="py-3 px-3 w-20 text-center">下限</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {filteredAlerts.map((row) => (
                  <tr key={row.seq} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-3 text-slate-400 text-center">{row.seq}</td>
                    <td className="py-3.5 px-3 text-slate-300">{row.checkTime}</td>
                    {/* CRITICAL USER REQUIREMENT: 预警时间降序排列，近期 2026-10-16 */}
                    <td className="py-3.5 px-3 text-sky-400 font-bold">{row.predTime}</td>
                    <td className="py-3.5 px-3 font-sans">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          row.level === '重大告警'
                            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                            : row.level === '高级告警'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : row.level === '中级告警'
                            ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {row.level}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-bold text-white font-sans">{row.title}</td>
                    <td className="py-3.5 px-3 font-sans text-slate-300 leading-relaxed text-[11px]">
                      {row.body}
                    </td>
                    <td className="py-3.5 px-3 text-center text-cyan-300 font-bold">{row.predictVal}</td>
                    <td className="py-3.5 px-3 text-center text-rose-400">{row.upperVal}</td>
                    <td className="py-3.5 px-3 text-center text-slate-400">{row.lowerVal}</td>
                  </tr>
                ))}
                {filteredAlerts.length === 0 && (
                  <tr>
                    <td colSpan={9} className="py-8 px-3 text-center text-slate-500 font-sans">
                      没有符合筛选条件的预警记录
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 4: AI整体指标预测看板 (Matches Screenshot 2) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-5 font-mono text-xs">
          <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-2">
            <div className="font-bold text-white font-sans text-sm">{PAGE.boardTitle}</div>
            <div className="text-sky-400">
              {PAGE.latestPredTimeLabel}<strong className="text-white font-mono">{PAGE.latestPredTime}</strong>
              <span className="text-slate-500 font-mono ml-2">
                · {METRIC_SERIES_POINTS} 个采样点（{METRIC_SERIES_START_TIME}–{METRIC_SERIES_END_TIME}）
              </span>
            </div>
          </div>

          {/* Filter / Toggle Bar */}
          <div className="space-y-3 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-slate-400 font-sans font-medium">显示预测指标：</span>
              {PAGE.metricOptions.map((m) => {
                const isSelected = selectedMetrics.includes(m);
                return (
                  <button
                    key={m}
                    onClick={() => toggleMetric(m)}
                    className={`px-3 py-1 rounded-lg transition-colors font-sans text-xs ${
                      isSelected
                        ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/50'
                        : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
              <span className="text-slate-500 font-sans">
                已选 {selectedMetrics.length} / 共 {PAGE.metricOptions.length} 项
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/80">
              <span className="text-slate-400 font-sans font-medium">查询监控周期：</span>
              <input
                type="text"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                placeholder="请输入起始时间"
                className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1 text-slate-200 text-xs w-44 focus:outline-none focus:border-sky-500 font-mono"
              />
              <span className="text-slate-500">——</span>
              <input
                type="text"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                placeholder="请输入结束时间"
                className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1 text-slate-200 text-xs w-44 focus:outline-none focus:border-sky-500 font-mono"
              />

              <button
                onClick={() => showToast(PAGE.refreshToast)}
                className="px-5 py-1 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-lg transition-colors text-xs ml-2"
              >
                查询
              </button>
              <button
                onClick={() => {
                  setStartTime(PAGE.defaultStartTime);
                  setEndTime(PAGE.defaultEndTime);
                  showToast(PAGE.resetToast);
                }}
                className="px-5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg transition-colors text-xs"
              >
                重置
              </button>
            </div>
          </div>

          {/* Side-by-side Dual Charts View (Matches Screenshot 2) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Chart 1: 主机CPU利用率 */}
            {selectedMetrics.includes('主机CPU利用率') && (
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold font-sans text-xs">主机CPU利用率</span>
                  <div className="flex items-center gap-4 text-[11px] font-mono">
                    <span className="flex items-center gap-1 text-sky-400">
                      <span className="w-2.5 h-2 bg-sky-500/20 border border-sky-400/50 inline-block rounded" /> 动态区间
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <span className="w-2.5 h-0.5 bg-slate-400 stroke-dashed inline-block" /> 预测值
                    </span>
                    <span className="flex items-center gap-1 text-blue-400 font-bold">
                      <span className="w-2.5 h-0.5 bg-blue-500 inline-block" /> 实际值
                    </span>
                  </div>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={CPU_METRIC_SERIES}>
                      <defs>
                        <linearGradient id="gradCpu" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
                      <YAxis stroke="#64748b" tick={{ fontSize: 10 }} domain={[0, 100]} />
                      <Tooltip
                        content={({ active, payload, label }) => {
                          if (active && payload && payload.length) {
                            const d = payload[0].payload;
                            return (
                              <div className="bg-slate-950 border border-slate-700 p-2.5 rounded-xl shadow-2xl text-[11px] font-mono space-y-1">
                                <div className="text-slate-300 font-bold border-b border-slate-800 pb-1">
                                  2026-10-16 {label}
                                </div>
                                <div className="text-blue-400 font-bold">实际值: {d.actual}%</div>
                                <div className="text-slate-300">预测值: {d.predict}%</div>
                                <div className="text-sky-300">上限值: {d.upper}%</div>
                                <div className="text-slate-400">下限值: {d.lower}%</div>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Area type="monotone" dataKey="upper" stroke="none" fill="url(#gradCpu)" name="动态区间" />
                      <Line type="monotone" dataKey="predict" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1.5} dot={false} name="预测值" />
                      <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} dot={{ r: 2.5, fill: '#3b82f6' }} name="实际值" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Chart 2: 主机内存利用率 */}
            {selectedMetrics.includes('主机内存利用率') && (
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold font-sans text-xs">主机内存利用率</span>
                  <div className="flex items-center gap-4 text-[11px] font-mono">
                    <span className="flex items-center gap-1 text-sky-400">
                      <span className="w-2.5 h-2 bg-sky-500/20 border border-sky-400/50 inline-block rounded" /> 动态区间
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <span className="w-2.5 h-0.5 bg-slate-400 stroke-dashed inline-block" /> 预测值
                    </span>
                    <span className="flex items-center gap-1 text-blue-400 font-bold">
                      <span className="w-2.5 h-0.5 bg-blue-500 inline-block" /> 实际值
                    </span>
                  </div>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={MEM_METRIC_SERIES}>
                      <defs>
                        <linearGradient id="gradMem" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
                      <YAxis stroke="#64748b" tick={{ fontSize: 10 }} domain={[0, 100]} />
                      <Tooltip
                        content={({ active, payload, label }) => {
                          if (active && payload && payload.length) {
                            const d = payload[0].payload;
                            return (
                              <div className="bg-slate-950 border border-slate-700 p-2.5 rounded-xl shadow-2xl text-[11px] font-mono space-y-1">
                                <div className="text-slate-300 font-bold border-b border-slate-800 pb-1">
                                  2026-10-16 {label}
                                </div>
                                <div className="text-blue-400 font-bold">实际值: {d.actual}%</div>
                                <div className="text-slate-300">预测值: {d.predict}%</div>
                                <div className="text-sky-300">上限值: {d.upper}%</div>
                                <div className="text-slate-400">下限值: {d.lower}%</div>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Area type="monotone" dataKey="upper" stroke="none" fill="url(#gradMem)" name="动态区间" />
                      <Line type="monotone" dataKey="predict" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1.5} dot={false} name="预测值" />
                      <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} dot={{ r: 2.5, fill: '#3b82f6' }} name="实际值" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          <div className="text-[11px] text-slate-500 font-mono pt-1 text-left">
            {PAGE.boardFootnote}
          </div>
        </div>
      </div>
    </div>
  );
};
