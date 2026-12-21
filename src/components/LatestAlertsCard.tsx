import React, { useState } from 'react';
import {
  ALERT_LEVELS,
  ALERT_LEVEL_STYLES,
  countAlertsByLevel,
  filterAlertsByLevel,
} from '../data/anomalyHall';
import type { AlertLevel, AnomalyAlert } from '../types/aiops';

interface LatestAlertsCardProps {
  alerts: AnomalyAlert[];
}

/**
 * 最新告警卡（异常检测与动态阈值两区共用）：
 * 标题 TopN 由告警条数推导，级别筛选与计数由数据推导，徽标配色查级别配色配置。
 */
export const LatestAlertsCard: React.FC<LatestAlertsCardProps> = ({ alerts }) => {
  const [levelFilter, setLevelFilter] = useState<AlertLevel | '全部'>('全部');
  const levelCounts = countAlertsByLevel(alerts);
  const filteredAlerts = filterAlertsByLevel(alerts, levelFilter);
  const badgeClassByLevel = Object.fromEntries(
    ALERT_LEVEL_STYLES.map((s) => [s.level, s.badgeClass]),
  ) as Record<AlertLevel, string>;

  return (
    <div className="lg:col-span-4 bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 space-y-3 flex flex-col justify-between">
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-white">最新告警Top{alerts.length}</h4>
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {(['全部', ...ALERT_LEVELS] as const).map((level) => {
            const count = level === '全部' ? alerts.length : levelCounts[level];
            const active = levelFilter === level;
            return (
              <button
                key={level}
                onClick={() => setLevelFilter(level)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                  active
                    ? 'bg-cyan-500/20 border-cyan-500/60 text-cyan-300'
                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                }`}
              >
                {level} {count}
              </button>
            );
          })}
        </div>

        <div className="overflow-x-auto max-h-52 overflow-y-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-900 text-slate-400 font-medium border-b border-slate-800 sticky top-0">
              <tr>
                <th className="py-2 px-2 shrink-0">序号</th>
                <th className="py-2 px-2 shrink-0">检测时间</th>
                <th className="py-2 px-2 shrink-0">告警时间</th>
                <th className="py-2 px-2 shrink-0">告警级别</th>
                <th className="py-2 px-2">告警正文</th>
                <th className="py-2 px-2">实际值</th>
                <th className="py-2 px-2">预测值</th>
                <th className="py-2 px-2">上限</th>
                <th className="py-2 px-2">下限</th>
                <th className="py-2 px-2">设备资源ID</th>
                <th className="py-2 px-2">设备类型</th>
                <th className="py-2 px-2">设备IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
              {filteredAlerts.map((row) => (
                <tr key={row.seq} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-2 px-2 text-slate-400">{row.seq}</td>
                  <td className="py-2 px-2 text-slate-300 whitespace-nowrap">{row.checkTime}</td>
                  <td className="py-2 px-2 text-slate-400 whitespace-nowrap">{row.alarmTime}</td>
                  <td className="py-2 px-2 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${badgeClassByLevel[row.level]}`}>
                      {row.level}
                    </span>
                  </td>
                  <td className="py-2 px-2 text-slate-300 font-sans whitespace-nowrap">{row.text}</td>
                  <td className="py-2 px-2 text-sky-300 font-bold">{row.actualValue}</td>
                  <td className="py-2 px-2 text-slate-400">{row.predictedValue}</td>
                  <td className="py-2 px-2 text-rose-400">{row.upperLimit}</td>
                  <td className="py-2 px-2 text-slate-400">{row.lowerLimit}</td>
                  <td className="py-2 px-2 text-slate-300">{row.resId}</td>
                  <td className="py-2 px-2 text-slate-400 font-sans">{row.resType}</td>
                  <td className="py-2 px-2 text-sky-400">{row.resIp}</td>
                </tr>
              ))}
              {filteredAlerts.length === 0 && (
                <tr>
                  <td colSpan={12} className="py-4 px-2 text-center text-slate-500 font-sans">该告警级别暂无记录</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
