import React, { useState, useMemo } from 'react';
import { Activity, ArrowLeft, BarChart2, ChevronRight, X } from 'lucide-react';
import {
  INITIAL_MODELS,
  MODEL_BOARD_CONFIG,
  buildModelBoardFilterOptions,
  filterModelBoardModels,
  summarizeModelBoardModels,
} from '../data/modelBoard';
import type { ModelBoardFilter, ModelBoardItem } from '../types/aiops';
import { ModelBoardFilterRow } from './ModelBoardFilterRow';
import { ModelBoardOverview } from './ModelBoardOverview';
import { ModelBoardSummaryBar } from './ModelBoardSummaryBar';

interface ModelBoardViewProps {
  sn?: string;
  mgmtIp?: string;
  bizIp?: string;
  onBack?: () => void;
}

export const ModelBoardView: React.FC<ModelBoardViewProps> = ({
  sn = MODEL_BOARD_CONFIG.defaultSn,
  mgmtIp = MODEL_BOARD_CONFIG.defaultMgmtIp,
  bizIp = MODEL_BOARD_CONFIG.defaultBizIp,
  onBack,
}) => {
  const config = MODEL_BOARD_CONFIG;
  const [filter, setFilter] = useState<ModelBoardFilter>({
    type: config.allTypeLabel,
    trainStatus: config.allStatusLabel,
    conclusion: config.allConclusionLabel,
    keyword: '',
  });
  const [selectedModel, setSelectedModel] = useState<ModelBoardItem | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = config.pageSize;

  const filterOptions = useMemo(() => buildModelBoardFilterOptions(INITIAL_MODELS), []);
  const filteredModels = useMemo(
    () => filterModelBoardModels(INITIAL_MODELS, filter),
    [filter],
  );
  const summary = useMemo(() => summarizeModelBoardModels(filteredModels), [filteredModels]);

  const totalPages = Math.max(1, Math.ceil(filteredModels.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedModels = useMemo(() => {
    const startIndex = (safePage - 1) * pageSize;
    return filteredModels.slice(startIndex, startIndex + pageSize);
  }, [filteredModels, safePage, pageSize]);

  const handleFilterChange = (next: ModelBoardFilter) => {
    setFilter(next);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-cyan-400" />
          <span>{config.title}</span>
        </h2>
        {onBack && (
          <button
            onClick={onBack}
            className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{config.backLabel}</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ModelBoardOverview
          config={config}
          models={INITIAL_MODELS}
          sn={sn}
          mgmtIp={mgmtIp}
          bizIp={bizIp}
        />

        <div className="lg:col-span-8 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-3 border-b border-slate-800/80 pb-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white">{config.boardTitle}</h3>
                  <span className="text-xs text-slate-400 font-mono">
                    (显示第 {filteredModels.length === 0 ? 0 : (safePage - 1) * pageSize + 1} - {Math.min(safePage * pageSize, filteredModels.length)} 条，共 {filteredModels.length} 条)
                  </span>
                </div>
              </div>
              <ModelBoardFilterRow
                config={config}
                filter={filter}
                totalCount={INITIAL_MODELS.length}
                typeOptions={filterOptions.types}
                statusOptions={filterOptions.trainStatuses}
                conclusionOptions={filterOptions.conclusions}
                onChange={handleFilterChange}
              />
              <ModelBoardSummaryBar summary={summary} />
            </div>

            {/* Model Card List (Paginated with exactly 10 items/page) */}
            <div className="space-y-3">
              {paginatedModels.length === 0 && (
                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-8 text-center text-xs text-slate-400">
                  {config.emptyText}
                </div>
              )}
              {paginatedModels.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedModel(item)}
                  className="bg-slate-900/70 hover:bg-slate-900 border border-slate-800/80 hover:border-cyan-500/40 rounded-2xl p-4 transition-all cursor-pointer group shadow-md"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-xs">
                    {/* Col 1: Model Title + Badges + Values */}
                    <div className="md:col-span-6 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm group-hover:text-cyan-300 transition-colors">
                          {item.name}
                        </span>
                        {item.isDisabled && (
                          <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                            已停用
                          </span>
                        )}
                      </div>

                      <div className="text-slate-400 text-[11px]">{item.type}</div>

                      <div className="flex flex-wrap items-center gap-2 text-[11px] pt-0.5">
                        <span className="text-slate-300">当前: <strong className="text-white font-mono">{item.currentValue}</strong></span>
                        {item.upperLimit && (
                          <span className="text-slate-400">上限: <strong className="text-slate-200 font-mono">{item.upperLimit}</strong></span>
                        )}
                        {item.lowerLimit && (
                          <span className="text-slate-400">下限: <strong className="text-slate-200 font-mono">{item.lowerLimit}</strong></span>
                        )}
                        {item.aiConclusion && (
                          <div className="flex items-center gap-1">
                            <span className="text-slate-400">AI监控结论:</span>
                            {item.aiConclusion === '异常' ? (
                              <span className="bg-rose-500/20 text-rose-400 font-bold px-1.5 py-0.5 rounded border border-rose-500/30 text-[11px]">
                                指标异常
                              </span>
                            ) : (
                              <span className="text-emerald-400 font-bold text-[11px]">
                                当前指标正常
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Col 2: Stat Numbers */}
                    <div className="md:col-span-2 text-left space-y-1 border-l border-slate-800/60 pl-3">
                      <div className="text-slate-400 text-[11px]">总告警数</div>
                      <div className="font-bold font-mono text-white text-sm">{item.totalAlerts}</div>

                      <div className="text-slate-400 text-[11px] pt-1">AI模型Score</div>
                      <div className="font-bold font-mono text-cyan-400 text-sm">{item.aiScore}</div>
                    </div>

                    {/* Col 3: Timestamps */}
                    <div className="md:col-span-3 text-slate-400 text-[11px] space-y-1 font-mono border-l border-slate-800/60 pl-3">
                      <div>最新检测点: <span className="text-slate-200">{item.lastCheckTime}</span></div>
                      <div>最新告警: <span className="text-slate-200">{item.lastAlertTime}</span></div>
                      <div>上次训练: <span className="text-slate-200">{item.lastTrainTime}</span></div>
                    </div>

                    {/* Col 4: Chevron Right Arrow */}
                    <div className="md:col-span-1 flex justify-end">
                      <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Pagination Bar (Fully Interactive matching 10 items/page) */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 border-t border-slate-800/80 pt-4">
            <div>共{filteredModels.length}条记录 第{safePage}/{totalPages}页</div>
            <div className="flex items-center gap-1 font-mono">
              <button
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="px-2 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white disabled:opacity-40 disabled:hover:text-slate-400 cursor-pointer"
              >
                &lt;
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const isActive = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-sky-500 text-white font-bold shadow-md shadow-sky-500/20'
                        : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="px-2 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white disabled:opacity-40 disabled:hover:text-slate-400 cursor-pointer"
              >
                &gt;
              </button>
              <select className="bg-slate-900 border border-slate-800 text-slate-300 rounded px-2 py-1 ml-2">
                <option>10条/页</option>
              </select>
              <span className="ml-2">跳至</span>
              <input
                type="text"
                value={safePage}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  if (!isNaN(val) && val >= 1 && val <= totalPages) {
                    setCurrentPage(val);
                  }
                }}
                className="w-10 bg-slate-900 border border-slate-800 text-center text-white rounded py-0.5"
              />
              <span>页</span>
            </div>
          </div>
        </div>
      </div>

      {selectedModel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl w-full max-w-2xl p-6 space-y-5 shadow-2xl shadow-cyan-950/50 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span>模型监控详情 - {selectedModel.name}</span>
              </h3>
              <button onClick={() => setSelectedModel(null)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 font-mono">
              <div className="grid grid-cols-2 gap-3 text-slate-300">
                <div>模型名称: <span className="text-cyan-300 font-bold font-sans">{selectedModel.name}</span></div>
                <div>模型类型: <span className="text-white font-sans">{selectedModel.type}</span></div>
                <div>数据类型: <span className="text-white font-sans">{selectedModel.dataType}</span></div>
                <div>训练状态: <span className="text-white font-sans">{selectedModel.trainStatus}</span></div>
                <div>当前数值: <span className="text-white">{selectedModel.currentValue}</span></div>
                <div>AI Score: <span className="text-cyan-400">{selectedModel.aiScore}</span></div>
                <div>最新检测点: <span className="text-slate-200">{selectedModel.lastCheckTime}</span></div>
                <div>上次训练: <span className="text-slate-200">{selectedModel.lastTrainTime}</span></div>
              </div>

              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800/80 text-cyan-300 font-sans leading-relaxed">
                {config.detailNote}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedModel(null)}
                className="px-5 py-2 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-xl"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
