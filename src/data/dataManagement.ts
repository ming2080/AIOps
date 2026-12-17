import type { ExploreTask, MajorEvent } from '../types/aiops';

/** 数据管理：子页签导航 */
export const DATA_MGMT_SUB_NAVS = [
  { id: 'exploration', label: '数据探索' },
  { id: 'calendar', label: '重大活动日期标注' },
];

/** 数据探索：时间查询默认值（初始值与重置共用） */
export const EXPLORE_TIME_RANGE_DEFAULT = '2026-10-01 至 2026-10-16';

/** 重大活动日期标注：时间查询默认值（初始值与重置共用） */
export const EVENT_TIME_RANGE_DEFAULT = '2026-01-01 至 2026-12-31';

/** 数据探索：探索任务列表 */
export const EXPLORE_TASK_LIST: ExploreTask[] = [
  { seq: 1, name: '市场调研分析', tableName: 'survey_data', dbName: 'db_survey', source: '用户上传', sampleCount: 9000, fileName: 'survey.csv', owner: '用户F', status: '执行中', startTime: '2026-10-16 10:30:00', finishTime: '--' },
  { seq: 2, name: '产品评价分析', tableName: 'product_data', dbName: 'db_product', source: '系统采集', sampleCount: 7000, fileName: 'product.csv', owner: '用户E', status: '已完成', startTime: '2026-10-15 15:00:00', finishTime: '2026-10-15 17:00:00' },
  { seq: 3, name: '用户行为分析', tableName: 'user_data', dbName: 'db_user', source: '业务埋点', sampleCount: 15000, fileName: 'user.csv', owner: '用户A', status: '已完成', startTime: '2026-10-14 09:10:00', finishTime: '2026-10-14 11:30:00' },
  { seq: 4, name: '算力节点时序指标质检', tableName: 'metric_timeseries', dbName: 'aiops_tsdb', source: '系统采集', sampleCount: 45000, fileName: 'metrics_raw.parquet', owner: '运维组', status: '已完成', startTime: '2026-10-13 14:00:00', finishTime: '2026-10-13 14:45:00' },
];

/** 重大活动日期标注：重大活动日期列表 */
export const MAJOR_EVENT_LIST: MajorEvent[] = [
  { seq: 1, name: '国庆节庆祝活动', dateRange: '2026-10-01 至 2026-10-07', desc: '国庆节期间的庆祝和促销活动' },
  { seq: 2, name: '中秋节团圆活动', dateRange: '2026-09-29 至 2026-10-03', desc: '中秋节期间的家庭团圆活动' },
  { seq: 3, name: '双十一购物狂欢节', dateRange: '2026-11-11 至 2026-11-12', desc: '双十一期间的大规模购物促销' },
  { seq: 4, name: '新年倒计时活动', dateRange: '2026-12-31 至 2027-01-01', desc: '新年倒计时庆祝活动' },
  { seq: 5, name: '春节返乡高峰', dateRange: '2026-01-20 至 2026-02-10', desc: '春节期间的旅客返乡高峰期' },
  { seq: 6, name: '劳动节假期活动', dateRange: '2026-05-01 至 2026-05-03', desc: '劳动节期间的假期活动' },
];

/** 解析「YYYY-MM-DD 至 YYYY-MM-DD」为起止日期串，格式不符返回 null（不过滤时间） */
export const parseDateRange = (range: string): { start: string; end: string } | null => {
  const match = range.match(/(\d{4}-\d{2}-\d{2})\s*至\s*(\d{4}-\d{2}-\d{2})/);
  if (!match) return null;
  return match[1] <= match[2] ? { start: match[1], end: match[2] } : { start: match[2], end: match[1] };
};

/** 数据探索：按数据名称关键字与开始时间所在日期范围真实过滤 */
export const filterExploreTasks = (
  list: ExploreTask[],
  nameKeyword: string,
  timeRange: string,
): ExploreTask[] => {
  const keyword = nameKeyword.trim().toLowerCase();
  const range = parseDateRange(timeRange);
  return list.filter((task) => {
    const matchesName = !keyword || task.name.toLowerCase().includes(keyword);
    const startDate = task.startTime.slice(0, 10);
    const matchesTime = !range || (startDate >= range.start && startDate <= range.end);
    return matchesName && matchesTime;
  });
};

/** 重大活动：按活动名称关键字与日期范围重叠真实过滤 */
export const filterMajorEvents = (
  list: MajorEvent[],
  nameKeyword: string,
  timeRange: string,
): MajorEvent[] => {
  const keyword = nameKeyword.trim().toLowerCase();
  const range = parseDateRange(timeRange);
  return list.filter((event) => {
    const matchesName = !keyword || event.name.toLowerCase().includes(keyword);
    const eventRange = parseDateRange(event.dateRange);
    const matchesTime = !range || !eventRange || (eventRange.start <= range.end && eventRange.end >= range.start);
    return matchesName && matchesTime;
  });
};
