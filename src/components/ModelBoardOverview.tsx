import React from 'react';
import {
  Activity,
  Bell,
  Clock,
  FileText,
  Search,
  Table,
  TrendingUp,
} from 'lucide-react';
import { countModelsByOverviewRow } from '../data/modelBoard';
import type {
  ModelBoardConfig,
  ModelBoardItem,
  ModelBoardOverviewRow,
} from '../types/aiops';

const ROW_ICONS: Record<ModelBoardOverviewRow['icon'], React.ReactNode> = {
  clock: <Clock className="w-4 h-4 text-cyan-400 shrink-0" />,
  table: <Table className="w-4 h-4 text-cyan-400 shrink-0" />,
  file: <FileText className="w-4 h-4 text-cyan-400 shrink-0" />,
  bell: <Bell className="w-4 h-4 text-cyan-400 shrink-0" />,
  search: <Search className="w-4 h-4 text-cyan-400 shrink-0" />,
  activity: <Activity className="w-4 h-4 text-cyan-400 shrink-0" />,
  trend: <TrendingUp className="w-4 h-4 text-cyan-400 shrink-0" />,
  none: null,
};

interface ModelBoardOverviewProps {
  config: ModelBoardConfig;
  models: ReadonlyArray<ModelBoardItem>;
  sn: string;
  mgmtIp: string;
  bizIp: string;
}

/** 模型看板左侧总览：KPI 卡与三组分组计数全部由配置行 + 模型数据推导 */
export const ModelBoardOverview: React.FC<ModelBoardOverviewProps> = ({
  config,
  models,
  sn,
  mgmtIp,
  bizIp,
}) => (
  <div className="lg:col-span-4 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-6">
    <h3 className="text-sm font-bold text-white border-l-4 border-cyan-400 pl-3">
      {config.overviewTitle}
    </h3>

    <div className="space-y-2.5 text-xs text-slate-300">
      <div className="flex items-center justify-between">
        <span className="text-slate-400">{config.statTimeLabel}</span>
        <span className="font-mono text-cyan-300 font-semibold">{config.statTime}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-slate-400">{config.targetLabel}</span>
        <span className="text-sky-400 font-mono font-bold hover:underline cursor-pointer">
          Server {sn}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-slate-400">{config.mgmtIpLabel}</span>
        <span className="font-mono text-slate-200">{mgmtIp}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-slate-400">{config.bizIpLabel}</span>
        <span className="font-mono text-slate-200">{bizIp}</span>
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
        <span className="text-slate-400">{config.managedLabel}</span>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-white font-mono">{models.length}</span>
          <span className="text-xs text-slate-400">项</span>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-3">
      {config.kpiCards.map((card) => (
        <div
          key={card.label}
          className="bg-gradient-to-br from-sky-500 to-cyan-600 rounded-2xl p-3 text-white shadow-lg shadow-sky-500/10 space-y-1"
        >
          <div className="text-[11px] text-sky-100 font-medium">{card.label}</div>
          <div className="text-lg font-bold font-mono tracking-tight">{card.value}</div>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-3 gap-4 pt-3 border-t border-slate-800 text-xs">
      {[
        { title: config.dataTypeTitle, rows: config.dataTypeRows, withUnit: true },
        { title: config.scenarioTitle, rows: config.scenarioRows, withUnit: true },
      ].map((group) => (
        <div key={group.title} className="space-y-3">
          <div className="text-slate-400 font-semibold text-[11px]">{group.title}</div>
          <div className="space-y-2.5">
            {group.rows.map((row) => (
              <div key={row.label} className="flex items-center gap-2">
                {ROW_ICONS[row.icon]}
                <div className="flex-1">
                  <div className="text-[11px] text-slate-300">{row.label}</div>
                  <div className="font-bold font-mono text-white text-xs">
                    {countModelsByOverviewRow(models, row)}项
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="space-y-3">
        <div className="text-slate-400 font-semibold text-[11px]">{config.trainTitle}</div>
        <div className="space-y-2 text-[11px]">
          {config.trainRows.map((row) => (
            <div key={row.label} className="flex items-center justify-between">
              <span className="text-slate-300">{row.label}</span>
              <span
                className={`${row.valueClass ?? 'text-slate-200'} font-bold font-mono text-xs${
                  row.underline ? ' underline cursor-pointer' : ''
                }`}
              >
                {countModelsByOverviewRow(models, row)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
