import React, { useMemo, useState } from 'react';
import { Plus, Trash2, X, Settings2 } from 'lucide-react';
import {
  GENERAL_ALARM_FORM_DEFAULTS,
  GENERAL_ALARM_PAGE_SIZE,
  GENERAL_ALARM_SCOPE_FIELDS,
  GENERAL_ALARM_STATUS_OPTIONS,
  INITIAL_GENERAL_CONFIGS,
  filterGeneralAlarmConfigs,
  summarizeGeneralAlarmConfigs,
  type GeneralAlarmStatusFilter,
} from '../data/generalAlarmConfig';
import type { GeneralAlarmConfigItem, GeneralAlarmStatus } from '../types/aiops';
import { AlarmConfigSummaryBar } from './AlarmConfigSummaryBar';
import { GeneralAlarmFilterRow } from './GeneralAlarmFilterRow';

export const GeneralAlarmConfigView: React.FC = () => {
  const [configList, setConfigList] = useState<GeneralAlarmConfigItem[]>(INITIAL_GENERAL_CONFIGS);
  const [keyword, setKeyword] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<GeneralAlarmStatusFilter>('ALL');

  // 筛选后列表与汇总联动：关键字/状态真实过滤，汇总与分页均由筛选后数据推导
  const filteredConfigs = useMemo(
    () => filterGeneralAlarmConfigs(configList, keyword, statusFilter),
    [configList, keyword, statusFilter],
  );
  const summary = useMemo(() => summarizeGeneralAlarmConfigs(configList), [configList]);
  const filteredSummary = useMemo(
    () => summarizeGeneralAlarmConfigs(filteredConfigs),
    [filteredConfigs],
  );

  // 分页脚注由筛选后列表长度推导（新增/删除/筛选后自动更新）
  const configTotalPages = Math.max(1, Math.ceil(filteredConfigs.length / GENERAL_ALARM_PAGE_SIZE));
  const configVisiblePages = Array.from({ length: Math.min(5, configTotalPages) }, (_, i) => i + 1);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // New item form state
  const [newName, setNewName] = useState<string>('');
  const [newLow, setNewLow] = useState<string>(GENERAL_ALARM_FORM_DEFAULTS.lowScope);
  const [newMid, setNewMid] = useState<string>(GENERAL_ALARM_FORM_DEFAULTS.midScope);
  const [newHigh, setNewHigh] = useState<string>(GENERAL_ALARM_FORM_DEFAULTS.highScope);
  const [newMajor, setNewMajor] = useState<string>(GENERAL_ALARM_FORM_DEFAULTS.majorScope);
  const [newStatus, setNewStatus] = useState<GeneralAlarmStatus>(GENERAL_ALARM_FORM_DEFAULTS.status);

  // Toggle item status
  const handleToggleStatus = (id: number) => {
    setConfigList(
      configList.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            status: item.status === '已启用' ? '待启用' : '已启用',
          };
        }
        return item;
      })
    );
  };

  // Delete item
  const handleDelete = (id: number) => {
    setConfigList(configList.filter((item) => item.id !== id));
  };

  // Add new item
  const handleCreateNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newItem: GeneralAlarmConfigItem = {
      id: Date.now(),
      name: newName.trim(),
      createTime: GENERAL_ALARM_FORM_DEFAULTS.createTime,
      lowScope: newLow,
      midScope: newMid,
      highScope: newHigh,
      majorScope: newMajor,
      status: newStatus,
    };

    setConfigList([newItem, ...configList]);
    setIsAddModalOpen(false);
    setNewName('');
  };

  return (
    <div className="w-full bg-[#0b0f19] text-slate-200 min-h-[calc(100vh-100px)] p-4 flex flex-col gap-4">
      {/* SECTION HEADER */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 flex flex-col gap-4 text-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-slate-200 text-sm">
            <span className="text-cyan-400 font-bold">▶</span>
            <span>配置列表</span>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-sky-500 hover:bg-sky-400 text-white font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 shadow-lg shadow-sky-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>新增配置</span>
          </button>
        </div>

        <AlarmConfigSummaryBar
          items={[
            { label: '配置总数', value: `${summary.total} 条`, hint: `筛选后 ${filteredSummary.total} 条` },
            { label: '已启用', value: `${summary.enabled} 条`, hint: `启用率 ${summary.enabledRate}%` },
            { label: '待启用', value: `${summary.pending} 条`, hint: `筛选后已启用 ${filteredSummary.enabled} 条` },
            { label: '最近创建时间', value: summary.latestCreateTime ?? '—' },
          ]}
        />

        <GeneralAlarmFilterRow
          keyword={keyword}
          onKeywordChange={setKeyword}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          statusCounts={{ '已启用': summary.enabled, '待启用': summary.pending }}
          filteredCount={filteredConfigs.length}
          totalCount={configList.length}
          onReset={() => {
            setKeyword('');
            setStatusFilter('ALL');
          }}
        />

        {/* CONFIG TABLE */}
        <div className="overflow-x-auto border border-slate-800 rounded-lg bg-slate-950/60 mt-2">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/80 text-slate-300 border-b border-slate-700/80 font-medium">
                <th className="py-3 px-4 text-center w-16 whitespace-nowrap">序号</th>
                <th className="py-3 px-4 whitespace-nowrap">配置名称</th>
                <th className="py-3 px-4 whitespace-nowrap">创建时间</th>
                {GENERAL_ALARM_SCOPE_FIELDS.map((field) => (
                  <th key={field.key} className="py-3 px-4 text-center whitespace-nowrap">
                    {field.label}
                  </th>
                ))}
                <th className="py-3 px-4 text-center whitespace-nowrap">状态</th>
                <th className="py-3 px-4 text-center whitespace-nowrap">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filteredConfigs.map((row, idx) => (
                <tr key={row.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 text-center font-mono text-slate-400">{idx + 1}</td>
                  <td className="py-3 px-4 font-medium text-slate-200 whitespace-nowrap">{row.name}</td>
                  <td className="py-3 px-4 font-mono text-slate-400 whitespace-nowrap">{row.createTime}</td>
                  {GENERAL_ALARM_SCOPE_FIELDS.map((field) => (
                    <td
                      key={field.key}
                      className={`py-3 px-4 text-center font-mono whitespace-nowrap ${field.textClass}`}
                    >
                      {row[field.key]}
                    </td>
                  ))}
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          row.status === '已启用' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                        }`}
                      />
                      <span className={row.status === '已启用' ? 'text-emerald-300' : 'text-amber-300'}>
                        {row.status}
                      </span>
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-3">
                      {/* Toggle switch button */}
                      <button
                        onClick={() => handleToggleStatus(row.id)}
                        className={`px-3 py-1 rounded-full text-[11px] font-medium flex items-center gap-1 transition-all border ${
                          row.status === '已启用'
                            ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/30'
                            : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-slate-200'
                        }`}
                      >
                        <span>{row.status === '已启用' ? '启用' : '停用'}</span>
                      </button>

                      {/* Trash icon */}
                      <button
                        onClick={() => handleDelete(row.id)}
                        className="text-cyan-400 hover:text-rose-400 p-1 rounded hover:bg-slate-800 transition-colors"
                        title="删除配置"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredConfigs.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-8 px-4 text-center text-slate-500">
                    没有符合筛选条件的配置，请调整关键字或状态后重试
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* BOTTOM PAGINATION */}
        <div className="flex flex-wrap items-center justify-end gap-4 pt-3 border-t border-slate-800/80">
          <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
            <span>共 {filteredConfigs.length} 条记录 第 1/{configTotalPages} 页</span>
            <div className="flex items-center gap-1">
              <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700">
                &lt;
              </button>
              {configVisiblePages.map((page) => (
                <button
                  key={page}
                  className={`w-7 h-7 flex items-center justify-center rounded ${
                    page === 1
                      ? 'bg-sky-500 text-white font-bold'
                      : 'border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700">
                &gt;
              </button>
            </div>

            <select className="bg-slate-950 border border-slate-700 text-slate-300 text-xs rounded px-2 py-1">
              <option>10条/页</option>
              <option>20条/页</option>
              <option>50条/页</option>
            </select>

            <div className="flex items-center gap-1">
              <span>跳至</span>
              <input
                type="text"
                defaultValue="1"
                className="w-10 text-center bg-slate-950 border border-slate-700 text-slate-200 rounded py-1"
              />
              <span>页</span>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL: 新增通用动态阈值告警配置 */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <form
            onSubmit={handleCreateNew}
            className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl flex flex-col gap-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Settings2 className="w-5 h-5 text-cyan-400" />
                <span>新增通用动态阈值告警配置</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="font-medium text-slate-300">配置名称 *</label>
                <input
                  type="text"
                  required
                  placeholder="例如: 压力传感器_偏高风险告警"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="bg-slate-950 border border-slate-700 text-slate-200 rounded p-2 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                {GENERAL_ALARM_SCOPE_FIELDS.map((field) => {
                  const scopeValues = {
                    lowScope: newLow,
                    midScope: newMid,
                    highScope: newHigh,
                    majorScope: newMajor,
                  };
                  const scopeSetters = {
                    lowScope: setNewLow,
                    midScope: setNewMid,
                    highScope: setNewHigh,
                    majorScope: setNewMajor,
                  };
                  return (
                    <div key={field.key} className="flex flex-col gap-1">
                      <label className="font-medium text-slate-300">{field.label}</label>
                      <input
                        type="text"
                        value={scopeValues[field.key]}
                        onChange={(e) => scopeSetters[field.key](e.target.value)}
                        className="bg-slate-950 border border-slate-700 text-slate-200 rounded p-2 font-mono"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-medium text-slate-300">初始状态</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as GeneralAlarmStatus)}
                  className="bg-slate-950 border border-slate-700 text-slate-200 rounded p-2"
                >
                  {GENERAL_ALARM_STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-colors"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-medium transition-colors shadow-lg shadow-sky-500/20"
              >
                保存新增
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
