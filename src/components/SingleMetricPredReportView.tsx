import React, { useState } from 'react';
import {
  Search,
  RotateCcw,
  Calendar,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Cpu,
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
  Legend,
} from 'recharts';
import {
  PRED_METRIC_OPTIONS,
  PRED_SUB_DEVICE_OPTIONS,
  PRED_PERIOD_OPTIONS,
  PRED_FILTER_DEFAULTS,
  PRED_DETECTION_FIELDS,
  PRED_MODEL_FIELDS,
  PRED_TRAINING_HISTORY,
  PRED_LATEST_TIME,
  DYNAMIC_ENVELOPE_SERIES,
  envelopeStats,
  INITIAL_PRED_ALERTS,
  sortPredAlertsDesc,
  countPredAlertsByLevel,
} from '../data/singleMetricPredReport';

interface SingleMetricPredReportViewProps {
  onNavigate?: (subView: string) => void;
}

export const SingleMetricPredReportView: React.FC<SingleMetricPredReportViewProps> = ({ onNavigate }) => {
  // Filter bar states
  const [metricOption, setMetricOption] = useState(PRED_FILTER_DEFAULTS.metricOption);
  const [subDevice, setSubDevice] = useState(PRED_FILTER_DEFAULTS.subDevice);
  const [period, setPeriod] = useState(PRED_FILTER_DEFAULTS.period);
  const [startTime, setStartTime] = useState(PRED_FILTER_DEFAULTS.startTime);
  const [endTime, setEndTime] = useState(PRED_FILTER_DEFAULTS.endTime);

  // 包络线统计与预警级别计数均由数据推导，预警列表按预警时间降序
  const envStats = envelopeStats(DYNAMIC_ENVELOPE_SERIES);
  const sortedAlerts = sortPredAlertsDesc(INITIAL_PRED_ALERTS);
  const alertLevelCounts = countPredAlertsByLevel(INITIAL_PRED_ALERTS);

  // Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleSearch = () => {
    showToast(`已成功更新【${metricOption} / ${subDevice}】的单指标预测报告`);
  };

  const handleReset = () => {
    setMetricOption(PRED_FILTER_DEFAULTS.metricOption);
    setSubDevice(PRED_FILTER_DEFAULTS.subDevice);
    setPeriod(PRED_FILTER_DEFAULTS.period);
    setStartTime(PRED_FILTER_DEFAULTS.startTime);
    setEndTime(PRED_FILTER_DEFAULTS.endTime);
    showToast('已重置单指标筛选条件');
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

      {/* Top Filter Bar (Matches Screenshot 1) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-sans">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-medium">统计指标：</span>
              <select
                value={metricOption}
                onChange={(e) => setMetricOption(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-white text-xs focus:outline-none focus:border-sky-500 font-mono"
              >
                {PRED_METRIC_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>

              <select
                value={subDevice}
                onChange={(e) => setSubDevice(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-white text-xs focus:outline-none focus:border-sky-500 font-mono"
              >
                {PRED_SUB_DEVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-medium">统计周期：</span>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-white text-xs focus:outline-none focus:border-sky-500 font-mono"
              >
                {PRED_PERIOD_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>

              <input
                type="text"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                placeholder="请输入起始时间"
                className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs w-44 focus:outline-none focus:border-sky-500 font-mono"
              />
              <span className="text-slate-500">——</span>
              <input
                type="text"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                placeholder="请输入结束时间"
                className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-xs w-44 focus:outline-none focus:border-sky-500 font-mono"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSearch}
              className="px-5 py-1.5 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-lg shadow-md transition-colors text-xs"
            >
              查询
            </button>
            <button
              onClick={handleReset}
              className="px-5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg transition-colors text-xs"
            >
              重置
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Container: ▶ 动态阈值报告 */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl backdrop-blur-md">
        <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <span className="text-sky-400 text-sm">▶</span>
            <span>动态阈值报告</span>
          </h2>
        </div>

        {/* Card 1: 检测对象 (Matches Screenshot 1) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 font-mono text-xs">
          <div className="font-bold text-white font-sans text-sm border-b border-slate-800 pb-2">检测对象</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            {PRED_DETECTION_FIELDS.map((field) => (
              <div key={field.label}>
                <span className="text-slate-400 font-sans">{field.label}：</span>
                <span className={`${field.valueClass} ml-1`}>{field.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 2: AI模型 (Matches Screenshot 1) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 font-mono text-xs">
          <div className="font-bold text-white font-sans text-sm border-b border-slate-800 pb-2">AI模型</div>
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {PRED_MODEL_FIELDS.map((field) => (
                <div key={field.label}>
                  <span className="text-slate-400 font-sans">{field.label}：</span>
                  <span className={`${field.valueClass} ml-1`}>{field.value}</span>
                </div>
              ))}
            </div>

            {/* Training History Rows */}
            <div className="pt-2 border-t border-slate-800/80 space-y-1.5 text-[11px]">
              {PRED_TRAINING_HISTORY.map((item) => (
                <div key={item.label} className="flex flex-wrap items-center justify-between text-slate-400">
                  <span>{item.label}：<strong className="text-slate-200">{item.time}</strong></span>
                  <span>训练时长：<strong className="text-slate-200">{item.duration}</strong></span>
                  <span>训练结果：<strong className={item.result === '成功' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>{item.result}</strong></span>
                  <span>Score：<strong className={item.result === '成功' ? 'text-emerald-300 font-bold' : 'text-slate-200'}>{item.score}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 3: AI预测看板 & 动态包络线图表 (Matches Screenshot 1 & 2) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 font-mono text-xs">
          <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-2">
            <div className="font-bold text-white font-sans text-sm">AI预测看板</div>
            <div className="text-sky-400">
              最近预测时间：<strong className="text-white font-mono">{PRED_LATEST_TIME}</strong>
            </div>
          </div>

          {/* Dynamic Envelope Recharts Chart */}
          <div className="h-80 w-full bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between gap-6 text-[11px] mb-2 font-mono">
              <span className="text-slate-400">
                包络点 {envStats.pointCount} 个 · 实际值突破上限 {envStats.overUpperCount} 个 · 实际峰值 {envStats.peakActual}%
              </span>
              <span className="flex items-center gap-6">
              <span className="flex items-center gap-1.5 text-sky-400">
                <span className="w-3 h-2 bg-sky-500/20 border border-sky-400/50 inline-block rounded" /> 动态区间
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-0.5 bg-slate-400 stroke-dashed inline-block" /> 预测值
              </span>
              <span className="flex items-center gap-1.5 text-blue-400 font-bold">
                <span className="w-3 h-0.5 bg-blue-500 inline-block" /> 实际值
              </span>
              </span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={DYNAMIC_ENVELOPE_SERIES}>
                  <defs>
                    <linearGradient id="gradUpper" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[0, 100]} />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                          <div className="bg-slate-950 border border-slate-700 p-3 rounded-xl shadow-2xl text-xs font-mono space-y-1">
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
                  <Area type="monotone" dataKey="upper" stroke="none" fill="url(#gradUpper)" name="动态区间" />
                  <Line type="monotone" dataKey="predict" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1.5} dot={false} name="预测值" />
                  <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3, fill: '#3b82f6' }} name="实际值" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* SECTION: 预警列表 (只呈现预警信息，过期删掉) (Matches Screenshot 3) */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>预警列表 (只呈现预警信息，过期删掉)</span>
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">
              共 {INITIAL_PRED_ALERTS.length} 条（{alertLevelCounts.map((c) => `${c.level} ${c.count}`).join(' · ')}）· 排序规则: 按预警时间降序排列
            </span>
          </div>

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
                {sortedAlerts.map((row, idx) => (
                  <tr key={`${row.predTime}-${row.title}`} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-3 text-slate-400 text-center">{idx + 1}</td>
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
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
