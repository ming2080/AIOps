import React, { useEffect, useRef, useState } from 'react';
import { X, Sparkles, Brain, RefreshCw, Send } from 'lucide-react';
import type { NotificationItem } from '../types/aiops';
import {
  DIAGNOSTIC_ASSISTANT_CONFIG,
  buildDiagnosisReport,
} from '../data/diagnosticAssistant';

interface AIDiagnosticDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAlert?: NotificationItem | null;
  /** 纳管设备数展示文案（来自首页 KPI，供全局诊断报告引用） */
  managedDevices?: string;
  /** 告警收敛率展示文案（来自首页 KPI，供全局诊断报告引用） */
  convergenceRate?: string;
}

export const AIDiagnosticDrawer: React.FC<AIDiagnosticDrawerProps> = ({
  isOpen,
  onClose,
  selectedAlert,
  managedDevices,
  convergenceRate,
}) => {
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [diagnosisReport, setDiagnosisReport] = useState<string | null>(null);
  const [queryInput, setQueryInput] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const config = DIAGNOSTIC_ASSISTANT_CONFIG;

  // 抽屉关闭或组件卸载时取消未完成的推演，避免关闭后仍写入报告
  useEffect(() => {
    if (!isOpen && timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
      setIsDiagnosing(false);
    }
  }, [isOpen]);
  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    []
  );

  if (!isOpen) return null;

  const handleRunDiagnosis = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsDiagnosing(true);
    setDiagnosisReport(null);

    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setIsDiagnosing(false);
      setDiagnosisReport(
        buildDiagnosisReport({
          alert: selectedAlert,
          query: queryInput,
          managedDevices,
          convergenceRate,
        })
      );
    }, config.diagnoseDelayMs);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[460px] bg-slate-950 border-l border-slate-800 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-slideInRight">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{config.title}</h3>
              <p className="text-xs text-slate-400">{config.subtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Context */}
        {selectedAlert && (
          <div className="mb-4 p-3 bg-slate-900 border border-cyan-900/50 rounded-xl text-xs">
            <span className="text-cyan-400 font-bold block mb-1">{config.lockedTargetLabel}</span>
            <div className="flex justify-between text-slate-300 font-mono">
              <span>设备: {selectedAlert.deviceCode}</span>
              <span className="text-amber-400">
                {selectedAlert.level} · {selectedAlert.contentType}
              </span>
            </div>
            <div className="text-slate-400 text-[11px] mt-1">{selectedAlert.location} | {selectedAlert.timestamp}</div>
          </div>
        )}

        {/* Action button */}
        <button
          onClick={handleRunDiagnosis}
          disabled={isDiagnosing}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 mb-4 disabled:opacity-50"
        >
          {isDiagnosing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-cyan-200" />
              <span>{config.runningLabel}</span>
            </>
          ) : (
            <>
              <Brain className="w-4 h-4 text-cyan-200" />
              <span>{config.runLabel}</span>
            </>
          )}
        </button>

        {/* Diagnostic Output */}
        {diagnosisReport && (
          <div className="bg-slate-900/90 border border-cyan-800/60 rounded-xl p-4 text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed shadow-inner">
            {diagnosisReport}
          </div>
        )}
      </div>

      {/* Input box */}
      <div className="border-t border-slate-800 pt-4 mt-6">
        <div className="relative">
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder={config.placeholder}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-3 pr-10 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleRunDiagnosis();
            }}
          />
          <button
            onClick={handleRunDiagnosis}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
