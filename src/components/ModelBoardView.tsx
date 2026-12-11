import React, { useState, useMemo } from 'react';
import {
  Clock,
  Table,
  FileText,
  Bell,
  Search,
  Activity,
  TrendingUp,
  ChevronRight,
  ArrowLeft,
  X,
  CheckCircle2,
  AlertTriangle,
  BarChart2,
  Filter,
} from 'lucide-react';

interface ModelBoardViewProps {
  sn?: string;
  mgmtIp?: string;
  bizIp?: string;
  onBack?: () => void;
}

import {
  INITIAL_MODELS,
  countModelsByDataType,
  countModelsByTrainStatus,
} from '../data/modelBoard';
import type { ModelBoardItem } from '../types/aiops';

export const ModelBoardView: React.FC<ModelBoardViewProps> = ({
  sn = 'SN-46567',
  mgmtIp = '220.10.51.15',
  bizIp = '220.10.51.80',
  onBack,
}) => {
  const [filterType, setFilterType] = useState<string>('全部类型');
  const [selectedModel, setSelectedModel] = useState<ModelBoardItem | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 10;

  // Filter models
  const filteredModels = useMemo(() => {
    if (!filterType || filterType === '全部类型') return INITIAL_MODELS;
    return INITIAL_MODELS.filter((m) => m.type.includes(filterType) || filterType.includes(m.type));
  }, [filterType]);

  const totalPages = Math.max(1, Math.ceil(filteredModels.length / pageSize));

  // 模型类型与问题场景统计由模型数据推导，替代手写数字
  const modelTypeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    INITIAL_MODELS.forEach((m) => {
      counts.set(m.type, (counts.get(m.type) ?? 0) + 1);
    });
    return counts;
  }, []);
  const getTypeCount = (type: string) => modelTypeCounts.get(type) ?? 0;
  const anomalyDetectionCount = getTypeCount('单指标异常检测') + getTypeCount('多指标异常检测');
  // 已禁用模型数由训练状态推导（与 isDisabled 标记一致）
  const disabledModelCount = useMemo(
    () => countModelsByTrainStatus(INITIAL_MODELS, '已禁用'),
    [],
  );

  // Current page models
  const paginatedModels = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredModels.slice(startIndex, startIndex + pageSize);
  }, [filteredModels, currentPage]);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-cyan-400" />
          <span>模型看板</span>
        </h2>
        {onBack && (
          <button
            onClick={onBack}
            className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回上一页</span>
          </button>
        )}
      </div>

      {/* Main Grid Layout: Left Column (纳管模型总览) + Right Column (纳管模型看板) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ===================== LEFT COLUMN: 纳管模型总览 ===================== */}
        <div className="lg:col-span-4 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-6">
          <h3 className="text-sm font-bold text-white border-l-4 border-cyan-400 pl-3">纳管模型总览</h3>

          {/* Device and Metadata Box */}
          <div className="space-y-2.5 text-xs text-slate-300">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">统计时间:</span>
              <span className="font-mono text-cyan-300 font-semibold">2026-11-08 19:16 - 2026-11-11 19:16</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">纳管对象:</span>
              <span className="text-sky-400 font-mono font-bold hover:underline cursor-pointer">Server {sn}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">管理IP地址:</span>
              <span className="font-mono text-slate-200">{mgmtIp}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">业务IP地址:</span>
              <span className="font-mono text-slate-200">{bizIp}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
              <span className="text-slate-400">已纳管模型</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-white font-mono">{INITIAL_MODELS.length}</span>
                <span className="text-xs text-slate-400">项</span>
              </div>
            </div>
          </div>

          {/* 3 Sky/Cyan Gradient Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gradient-to-br from-sky-500 to-cyan-600 rounded-2xl p-3 text-white shadow-lg shadow-sky-500/10 space-y-1">
              <div className="text-[11px] text-sky-100 font-medium">已检测告警数量</div>
              <div className="text-lg font-bold font-mono tracking-tight">13568</div>
            </div>

            <div className="bg-gradient-to-br from-sky-500 to-cyan-600 rounded-2xl p-3 text-white shadow-lg shadow-sky-500/10 space-y-1">
              <div className="text-[11px] text-sky-100 font-medium">重大告警占比</div>
              <div className="text-lg font-bold font-mono tracking-tight">18%</div>
            </div>

            <div className="bg-gradient-to-br from-sky-500 to-cyan-600 rounded-2xl p-3 text-white shadow-lg shadow-sky-500/10 space-y-1">
              <div className="text-[11px] text-sky-100 font-medium">高级告警占比</div>
              <div className="text-lg font-bold font-mono tracking-tight">18%</div>
            </div>
          </div>

          {/* Matrix Section: 数据类型 | 问题场景 | 模型训练历史 */}
          <div className="grid grid-cols-3 gap-4 pt-3 border-t border-slate-800 text-xs">
            {/* Sub-col 1: 数据类型 */}
            <div className="space-y-3">
              <div className="text-slate-400 font-semibold text-[11px]">数据类型</div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="flex-1">
                    <div className="text-[11px] text-slate-300">时间序列</div>
                    <div className="font-bold font-mono text-white text-xs">{countModelsByDataType(INITIAL_MODELS, '时间序列')}项</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Table className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="flex-1">
                    <div className="text-[11px] text-slate-300">表格数据</div>
                    <div className="font-bold font-mono text-white text-xs">{countModelsByDataType(INITIAL_MODELS, '表格数据')}项</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="flex-1">
                    <div className="text-[11px] text-slate-300">日志</div>
                    <div className="font-bold font-mono text-white text-xs">{countModelsByDataType(INITIAL_MODELS, '日志')}项</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="flex-1">
                    <div className="text-[11px] text-slate-300">告警</div>
                    <div className="font-bold font-mono text-white text-xs">{countModelsByDataType(INITIAL_MODELS, '告警')}项</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-col 2: 问题场景 */}
            <div className="space-y-3">
              <div className="text-slate-400 font-semibold text-[11px]">问题场景</div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="flex-1">
                    <div className="text-[11px] text-slate-300">异常检测</div>
                    <div className="font-bold font-mono text-white text-xs">{anomalyDetectionCount}项</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="flex-1">
                    <div className="text-[11px] text-slate-300">动态阈值</div>
                    <div className="font-bold font-mono text-white text-xs">{getTypeCount('动态阈值')}项</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="flex-1">
                    <div className="text-[11px] text-slate-300">回归/预测</div>
                    <div className="font-bold font-mono text-white text-xs">{getTypeCount('回归预测')}项</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-col 3: 模型训练历史 */}
            <div className="space-y-3">
              <div className="text-slate-400 font-semibold text-[11px]">模型训练历史</div>
              <div className="space-y-2 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">训练成功</span>
                  <span className="text-emerald-400 font-bold font-mono text-xs">{countModelsByTrainStatus(INITIAL_MODELS, '训练成功')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">训练失败</span>
                  <span className="text-rose-400 font-bold font-mono text-xs underline cursor-pointer">{countModelsByTrainStatus(INITIAL_MODELS, '训练失败')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">训练中</span>
                  <span className="text-cyan-300 font-bold font-mono text-xs underline cursor-pointer">{countModelsByTrainStatus(INITIAL_MODELS, '训练中')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">已禁用</span>
                  <span className="text-slate-200 font-bold font-mono text-xs underline cursor-pointer">{disabledModelCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">待发布</span>
                  <span className="text-slate-200 font-bold font-mono text-xs underline cursor-pointer">{countModelsByTrainStatus(INITIAL_MODELS, '待发布')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===================== RIGHT COLUMN: 纳管模型看板 ===================== */}
        <div className="lg:col-span-8 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Header & Filter Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">纳管模型看板</h3>
                <span className="text-xs text-slate-400 font-mono">
                  (显示第 {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredModels.length)} 条，共 {filteredModels.length} 条)
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400">模型问题类型:</span>
                <select
                  value={filterType}
                  onChange={(e) => {
                    setFilterType(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500"
                >
                  <option value="全部类型">全部类型 ({INITIAL_MODELS.length}项)</option>
                  <option value="单指标异常检测">单指标异常检测 ({getTypeCount('单指标异常检测')}项)</option>
                  <option value="动态阈值">动态阈值 ({getTypeCount('动态阈值')}项)</option>
                  <option value="回归预测">回归预测 ({getTypeCount('回归预测')}项)</option>
                  <option value="多指标异常检测">多指标异常检测 ({getTypeCount('多指标异常检测')}项)</option>
                </select>
              </div>
            </div>

            {/* Model Card List (Paginated with exactly 10 items/page) */}
            <div className="space-y-3">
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
            <div>共{filteredModels.length}条记录 第{currentPage}/{totalPages}页</div>
            <div className="flex items-center gap-1 font-mono">
              <button
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="px-2 py-1 bg-slate-900 border border-slate-800 rounded hover:text-white disabled:opacity-40 disabled:hover:text-slate-400 cursor-pointer"
              >
                &lt;
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const isActive = pageNum === currentPage;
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
                disabled={currentPage >= totalPages}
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
                value={currentPage}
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

      {/* ===================== MODEL DETAIL INSPECT MODAL ===================== */}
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
                <div>当前数值: <span className="text-white">{selectedModel.currentValue}</span></div>
                <div>AI Score: <span className="text-cyan-400">{selectedModel.aiScore}</span></div>
                <div>最新检测点: <span className="text-slate-200">{selectedModel.lastCheckTime}</span></div>
                <div>上次训练: <span className="text-slate-200">{selectedModel.lastTrainTime}</span></div>
              </div>

              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800/80 text-cyan-300 font-sans leading-relaxed">
                📊 AI 推理算法已根据过去 30 天时序特征建立概率包络区，当前离群概率符合 99.2% 置信度分布。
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
