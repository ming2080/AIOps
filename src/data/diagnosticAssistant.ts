import type { DiagnosticAssistantConfig, NotificationItem} from '../types/aiops';

/**
* AI 根因诊断抽屉的配置与报告生成：
* 文案、推演耗时与报告模板参数统一在此维护，抽屉组件只负责交互与渲染。
* 全局报告中的纳管设备数与收敛率由调用方按首页 KPI 传入，不再在报告里写死。
*/
export const DIAGNOSTIC_ASSISTANT_CONFIG: DiagnosticAssistantConfig = {
title: 'DeepBrain AI 根因诊断助手',
subtitle: '大模型 + 知识图谱智能归因',
lockedTargetLabel: '已锁定诊断目标:',
runLabel: '一键启动 AI 根因推演',
runningLabel: '正在推演因果图谱与异常传播链...',
placeholder: '询问 AI 运维助手 (例如: 帮我分析网关高负载原因)',
diagnoseDelayMs: 1200,
alertReport: {
matchedFamily: '柯南算法族 - 异常传播链',
upstreamGateway: '226.15.10.31',
upstreamEventTime: '16:19:45',
upstreamCpuPercent: 98.2,
actions: ['执行自动化路由流量打散', '重启容器 Pod 节点'],
selfHealingRatePercent: 96.5,
},
globalReport: {
forecastDevice: '设备1 - 226.15.10.31',
forecastHours: 4,
forecastProbabilityPercent: 90,
suggestion: '建议提前扩容带宽或调优容量阈值。',
},
};

export interface DiagnosisReportInput {
/** 锁定的告警（无则生成全局健康诊断报告） */
alert?: NotificationItem | null;
/** 用户在输入框里的问题（非空时写入报告首行） */
query?: string;
/** 纳管设备数展示文案（来自首页 KPI，如 '111,925'） */
managedDevices?: string;
/** 告警收敛率展示文案（来自首页 KPI，如 '95.68%'） */
convergenceRate?: string;
}

/** 按配置模板生成诊断报告：告警报告带入设备/级别/位置，全局报告带入 KPI 数字 */
export const buildDiagnosisReport = ({
alert,
query,
managedDevices,
convergenceRate,
}: DiagnosisReportInput): string => {
const { alertReport, globalReport} = DIAGNOSTIC_ASSISTANT_CONFIG;
const lines: string[] = [];
const trimmedQuery = query?.trim();
if (trimmedQuery) {
lines.push(`${trimmedQuery}`, '');
}

if (alert) {
lines.push(
'',
'',
`1. 告警对象: 设备 [${alert.deviceCode}] (${alert.location})，级别 ${alert.level}，发生于 ${alert.timestamp}`,
`2. 异常维度: [${alert.contentType}]，匹配`,
`3. 根因推演: 发现上游网关 ${alertReport.upstreamGateway} 在 ${alertReport.upstreamEventTime} 出现 CPU 利用率突增 (${alertReport.upstreamCpuPercent}%)，导致下游缓冲区溢出，触发告警。`,
'4. 建议处置动作:',
...alertReport.actions.map((action) => ` - ${action}`),
` - 规则自愈解决率预测: ${alertReport.selfHealingRatePercent}%`
);
} else {
lines.push(
'',
'',
`1. 当前全网 ${managedDevices?? '—'} 台纳管设备运行状态良好，收敛率达 ${convergenceRate?? '—'}。`,
`2. 预警提示: [${globalReport.forecastDevice}] 预测在 ${globalReport.forecastHours} 小时后可能发生网卡拥塞 (概率 ${globalReport.forecastProbabilityPercent}%)。`,
`3. 优化建议: ${globalReport.suggestion}`
);
}

return lines.join('\n');
};
