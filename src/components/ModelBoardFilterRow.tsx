import React from 'react';
import type {
  ModelBoardConfig,
  ModelBoardFilter,
  ModelBoardFilterOption,
} from '../types/aiops';

interface ModelBoardFilterRowProps {
  config: ModelBoardConfig;
  filter: ModelBoardFilter;
  totalCount: number;
  typeOptions: ModelBoardFilterOption[];
  statusOptions: ModelBoardFilterOption[];
  conclusionOptions: ModelBoardFilterOption[];
  onChange: (next: ModelBoardFilter) => void;
}

const selectClass =
  'bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500';

/** 模型看板筛选行：问题类型 / 训练状态 / AI 结论下拉（带计数）+ 名称关键字 */
export const ModelBoardFilterRow: React.FC<ModelBoardFilterRowProps> = ({
  config,
  filter,
  totalCount,
  typeOptions,
  statusOptions,
  conclusionOptions,
  onChange,
}) => (
  <div className="flex flex-wrap items-center gap-3 text-xs">
    <label className="flex items-center gap-2">
      <span className="text-slate-400">{config.typeFilterLabel}</span>
      <select
        value={filter.type}
        onChange={(e) => onChange({ ...filter, type: e.target.value })}
        className={selectClass}
      >
        <option value={config.allTypeLabel}>
          {config.allTypeLabel} ({totalCount}项)
        </option>
        {typeOptions.map((o) => (
          <option key={o.value} value={o.value}>
            {o.value} ({o.count}项)
          </option>
        ))}
      </select>
    </label>
    <label className="flex items-center gap-2">
      <span className="text-slate-400">{config.statusFilterLabel}</span>
      <select
        value={filter.trainStatus}
        onChange={(e) => onChange({ ...filter, trainStatus: e.target.value })}
        className={selectClass}
      >
        <option value={config.allStatusLabel}>{config.allStatusLabel}</option>
        {statusOptions.map((o) => (
          <option key={o.value} value={o.value}>
            {o.value} ({o.count}项)
          </option>
        ))}
      </select>
    </label>
    <label className="flex items-center gap-2">
      <span className="text-slate-400">{config.conclusionFilterLabel}</span>
      <select
        value={filter.conclusion}
        onChange={(e) => onChange({ ...filter, conclusion: e.target.value })}
        className={selectClass}
      >
        <option value={config.allConclusionLabel}>{config.allConclusionLabel}</option>
        {conclusionOptions.map((o) => (
          <option key={o.value} value={o.value}>
            {o.value} ({o.count}项)
          </option>
        ))}
      </select>
    </label>
    <label className="flex items-center gap-2">
      <span className="text-slate-400">{config.keywordLabel}</span>
      <input
        type="text"
        value={filter.keyword}
        placeholder={config.keywordPlaceholder}
        onChange={(e) => onChange({ ...filter, keyword: e.target.value })}
        className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-1.5 w-36 focus:outline-none focus:border-cyan-500 placeholder:text-slate-500"
      />
    </label>
  </div>
);
