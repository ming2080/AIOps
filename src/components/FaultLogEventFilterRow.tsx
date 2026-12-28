import React from 'react';

interface FaultLogEventFilterRowProps {
  /** 下拉筛选的名称，如「重要级别」「事件类型」 */
  selectLabel: string;
  options: { value: string; count: number }[];
  selected: string;
  onSelect: (value: string) => void;
  keyword: string;
  onKeyword: (value: string) => void;
  keywordPlaceholder: string;
  total: number;
  filtered: number;
  onReset: () => void;
}

/** AI故障预测报告：日志/事件共用筛选行（下拉带计数、关键字过滤、汇总由筛选结果推导） */
export const FaultLogEventFilterRow: React.FC<FaultLogEventFilterRowProps> = ({
  selectLabel,
  options,
  selected,
  onSelect,
  keyword,
  onKeyword,
  keywordPlaceholder,
  total,
  filtered,
  onReset,
}) => (
  <div className="flex flex-wrap items-center gap-3 text-xs bg-slate-900/80 p-3 rounded-xl border border-slate-800">
    <label className="flex items-center gap-2 text-slate-400">
      {selectLabel}
      <select
        value={selected}
        onChange={(e) => onSelect(e.target.value)}
        className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-200"
      >
        <option value="全部">全部（{total}）</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.value}（{opt.count}）
          </option>
        ))}
      </select>
    </label>
    <input
      value={keyword}
      onChange={(e) => onKeyword(e.target.value)}
      placeholder={keywordPlaceholder}
      className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 placeholder:text-slate-500 min-w-[220px]"
    />
    <button
      onClick={onReset}
      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
    >
      重置筛选
    </button>
    <span className="text-slate-500 font-mono ml-auto">
      共 {total} 条，筛选后 {filtered} 条
    </span>
  </div>
);
