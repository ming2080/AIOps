import React from 'react';
import type { SingleMetricInfoField } from '../types/aiops';
import { SINGLE_MODEL_FIELDS, SINGLE_TARGET_FIELDS } from '../data/singleMetricReport';

interface Props {
  subDevice: string;
}

const FieldGrid: React.FC<{ fields: SingleMetricInfoField[]; gridClass: string }> = ({
  fields,
  gridClass,
}) => (
  <div className={`grid ${gridClass} gap-y-3 gap-x-4 text-slate-300`}>
    {fields.map((field, index) => (
      <div key={`${field.label}-${index}`}>
        <span className="text-slate-400">{field.label}:</span>{' '}
        <span
          className={`${field.mono === false ? 'font-sans' : 'font-mono'} ${
            field.valueClass ?? 'text-slate-200'
          }`}
        >
          {field.value}
        </span>
      </div>
    ))}
  </div>
);

/** 单指标异常检测报告：检测对象与 AI 模型信息面板，字段由数据模块维护 */
export const SingleMetricTargetModelPanel: React.FC<Props> = ({ subDevice }) => (
  <>
    <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3 text-xs">
      <div className="font-bold text-white text-xs border-b border-slate-800/80 pb-2">检测对象</div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-y-3 gap-x-4 text-slate-300">
        {SINGLE_TARGET_FIELDS.map((field) => (
          <div key={field.label}>
            <span className="text-slate-400">{field.label}:</span>{' '}
            <span className={`font-mono ${field.valueClass ?? 'text-slate-200'}`}>{field.value}</span>
          </div>
        ))}
        <div>
          <span className="text-slate-400">子设备名称:</span>{' '}
          <span className="font-mono text-slate-200">{subDevice}</span>
        </div>
      </div>
    </div>

    <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3 text-xs">
      <div className="font-bold text-white text-xs border-b border-slate-800/80 pb-2">AI模型</div>
      <FieldGrid fields={SINGLE_MODEL_FIELDS} gridClass="grid-cols-1 md:grid-cols-4" />
    </div>
  </>
);
