// 告警占比：由告警数与检测点总数推导（保留一位小数），供单指标场景报表与多指标报表共用
// 替代两报表各自手写的占比字符串，避免手写占比与告警数/检测点总数对不上
// （如多指标报表第二组手写 6%，而 8/210 实际为 3.8%；单指标场景第三组手写 1.5%，而 2/140 实际为 1.4%）
export function calcAlertRatePercent(alertCount: number, totalPoints: number): string {
  if (totalPoints <= 0) return '0.0';
  return ((alertCount / totalPoints) * 100).toFixed(1);
}
