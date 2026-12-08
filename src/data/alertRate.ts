// 告警占比：由告警数与检测点总数推导（保留一位小数），供单指标场景报表与多指标报表共用
// 替代两报表各自手写的占比字符串，避免手写占比与告警数/检测点总数对不上
// （如多指标报表第二组手写 6%，而 8/210 实际为 3.8%；单指标场景第三组手写 1.5%，而 2/140 实际为 1.4%）
export function calcAlertRatePercent(alertCount: number, totalPoints: number): string {
  if (totalPoints <= 0) return '0.0';
  return ((alertCount / totalPoints) * 100).toFixed(1);
}

// 级别告警占比：由当前数据集告警列表推导（保留一位小数），即某级别告警条数占告警列表总条数
// 供单指标与多指标报表共用，替代多指标报表三组数据集手写的重大/高级占比字符串
// （如第一组手写重大 22%/高级 13%，而列表 5 条中重大 1 条、高级 2 条，实际为 20.0%/40.0%）
export function calcAlertLevelRatePercent(
  alerts: ReadonlyArray<{ level: string }>,
  level: string,
): string {
  if (alerts.length === 0) return '0.0';
  const levelCount = alerts.filter((alert) => alert.level === level).length;
  return ((levelCount / alerts.length) * 100).toFixed(1);
}
