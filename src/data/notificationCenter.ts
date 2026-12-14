import type {
  NotificationItem,
  NotificationLevel,
  NotificationStatus,
} from '../types/aiops';

/** 通知中心级别筛选选项（标签与列表徽标共用同一口径） */
export const NOTIFICATION_LEVEL_OPTIONS: { value: NotificationLevel; label: string }[] = [
  { value: 'P1', label: 'P1 紧急' },
  { value: 'P2', label: 'P2 重要' },
  { value: 'P3', label: 'P3 一般' },
];

/** 通知中心状态筛选选项（标签与列表徽标、页脚统计共用同一口径） */
export const NOTIFICATION_STATUS_OPTIONS: { value: NotificationStatus; label: string }[] = [
  { value: 'pending', label: '待处理' },
  { value: 'diagnosing', label: '诊断中' },
  { value: 'resolved', label: '已收敛' },
];

export type NotificationLevelFilter = NotificationLevel | 'ALL';
export type NotificationStatusFilter = NotificationStatus | 'ALL';

/** 按状态统计条数，页脚与状态下拉中的计数均由此推导 */
export const countNotificationsByStatus = (
  notifications: NotificationItem[],
): Record<NotificationStatus, number> =>
  NOTIFICATION_STATUS_OPTIONS.reduce(
    (counts, option) => ({
      ...counts,
      [option.value]: notifications.filter((item) => item.status === option.value).length,
    }),
    {} as Record<NotificationStatus, number>,
  );

/** 搜索词、级别、状态三条件组合过滤，任一条件为 ALL 时不限制该维度 */
export const filterNotifications = (
  notifications: NotificationItem[],
  searchTerm: string,
  levelFilter: NotificationLevelFilter,
  statusFilter: NotificationStatusFilter,
): NotificationItem[] =>
  notifications.filter((item) => {
    const matchesSearch =
      item.deviceCode.includes(searchTerm) ||
      item.location.includes(searchTerm) ||
      item.contentType.includes(searchTerm);
    const matchesLevel = levelFilter === 'ALL' || item.level === levelFilter;
    const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
    return matchesSearch && matchesLevel && matchesStatus;
  });
