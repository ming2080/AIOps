// 多指标异常检测报告预警列表（2026-10-16）：由 OverallMetricPredReportView 引用
// 预警总数与各级条数均由本列表推导，表头汇总随列表变化自动更新，避免手写总数与列表脱节
export interface OverallPredAlert {
  seq: number;
  checkTime: string;
  predTime: string;
  level: string;
  title: string;
  body: string;
  predictVal: string;
  upperVal: string;
  lowerVal: string;
}

// 预警列表数据 (严格按时间降序排列，近期 2026-10-16)
export const OVERALL_PRED_ALERTS: OverallPredAlert[] = [
  {
    seq: 1,
    checkTime: '2026-10-16 14:30:00',
    predTime: '2026-10-16 14:30:00',
    level: '低级告警',
    title: '超限非告警',
    body: '当前资源使用率低于设定下限，属于多指标小幅震荡',
    predictVal: '38%',
    upperVal: '59%',
    lowerVal: '0%',
  },
  {
    seq: 2,
    checkTime: '2026-10-16 13:30:00',
    predTime: '2026-10-16 13:30:00',
    level: '中级告警',
    title: '内存爆满',
    body: '物理内存与Swap区占用同步攀升至 88%，触发协同预警上限',
    predictVal: '40%',
    upperVal: '58%',
    lowerVal: '0%',
  },
  {
    seq: 3,
    checkTime: '2026-10-16 12:15:00',
    predTime: '2026-10-16 12:15:00',
    level: '高级告警',
    title: '多指标协同过载',
    body: 'CPU利用率 (82%) 与磁盘I/O写延迟 (48ms) 联动离群，预测系统响应陡降',
    predictVal: '82%',
    upperVal: '65%',
    lowerVal: '10%',
  },
  {
    seq: 4,
    checkTime: '2026-10-16 11:00:00',
    predTime: '2026-10-16 11:00:00',
    level: '重大告警',
    title: '算力与I/O双过载',
    body: 'CPU使用率与网络Rx丢包率连续 3 个周期越界，预计未来 1.5 小时引发服务熔断',
    predictVal: '91%',
    upperVal: '72%',
    lowerVal: '12%',
  },
  {
    seq: 5,
    checkTime: '2026-10-16 09:45:00',
    predTime: '2026-10-16 09:45:00',
    level: '低级告警',
    title: '轻微波动离群',
    body: '计算与存储负载在置信包络线内交替回归',
    predictVal: '25%',
    upperVal: '52%',
    lowerVal: '0%',
  },
];

// 预警总数与各级条数由列表推导
export const TOTAL_OVERALL_PRED_ALERTS = OVERALL_PRED_ALERTS.length;

export function countOverallPredAlertsByLevel(level: string): number {
  return OVERALL_PRED_ALERTS.filter((alert) => alert.level === level).length;
}
