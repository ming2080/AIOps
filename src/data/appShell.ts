import type { AppShellConfig } from '../types/aiops';

/** 应用外壳配置：登录页、顶栏、侧边导航与应用默认状态统一在此维护 */
export const APP_SHELL_CONFIG: AppShellConfig = {
  login: {
    title: 'DeepBrain AIOps',
    subtitle: '数智运维总览平台 · 企业级智能运维控制台',
    defaultUsername: 'admin',
    defaultPassword: '******',
    defaultRememberMe: true,
    demoUsername: 'admin',
    demoPassword: 'aiops2026',
    loginDelayMs: 800,
    emptyUsernameMessage: '请输入登录账号',
    emptyPasswordMessage: '请输入登录密码',
    usernameLabel: '账号 / 用户名',
    usernamePlaceholder: '请输入运维账号或邮箱',
    passwordLabel: '密码',
    passwordPlaceholder: '请输入登录密码',
    rememberLabel: '记住账号',
    quickFillLabel: '一键填入演示账号',
    loadingLabel: '正在安全登录...',
    submitLabel: '立即登录平台',
    securityBadge: '企业级 SSO 身份验证与安全防御已启用',
    copyright: '© 2026 DeepBrain AIOps System. All rights reserved.',
  },
  header: {
    brandName: 'DeepBrain',
    brandBadge: 'AIOps 数智运维',
    statusLabel: '系统推理正常',
    aiAssistantLabel: 'AI根因助手',
    liveModeLabel: '实时推演中',
    staticModeLabel: '静态展示',
    liveToggleTitle: '切换动态实时演算',
    clockFallback: '2026-10-15 23:47:31',
    logoutTitle: '退出登录',
  },
  navItems: [
    { id: 'overview', label: '总览', icon: 'activity' },
    {
      id: 'modeling',
      label: 'AI建模管理',
      icon: 'cpu',
      subItems: [
        { id: 'project', label: '创建模型工程' },
        { id: 'training', label: '训练中心' },
        { id: 'models', label: '模型库与算法库' },
        { id: 'exploration', label: '数据探索' },
        { id: 'calendar', label: '重大活动日期标注' },
      ],
    },
    {
      id: 'anomaly',
      label: '异常发现',
      icon: 'shieldAlert',
      subItems: [
        { id: 'anomaly_hall', label: '异常发现统计大厅' },
        { id: 'metric_anomaly', label: '指标异常发现' },
        { id: 'model_board', label: '模型看板' },
        { id: 'dynamic_threshold_report', label: '动态阈值报告' },
        { id: 'single_metric_report', label: '单指标异常检测报告' },
        { id: 'multi_metric_report', label: '多指标异常检测报告' },
        { id: 'metric_scenario_report', label: '指标异常发现报告(场景)' },
        { id: 'dynamic_alarm_config', label: '动态阈值告警配置' },
        { id: 'dynamic_alarm_general_config', label: '动态阈值告警配置(通用配置)' },
      ],
    },
    {
      id: 'diagnosis',
      label: '故障诊断',
      icon: 'stethoscope',
      subItems: [
        { id: 'alert_mgmt', label: '告警管理' },
        { id: 'alert_convergence', label: '告警收敛' },
        { id: 'fault_trace', label: '故障溯源分析' },
        { id: 'demarcation', label: '定界定位' },
        { id: 'demarcation_table', label: '定界定位（表格）' },
        { id: 'root_cause_analysis', label: '故障根因分析' },
        { id: 'root_cause_table', label: '故障根因分析(表格)' },
        { id: 'rule_base', label: '根因规则库' },
        { id: 'rule_base_simplified', label: '根因规则库(简化)' },
      ],
    },
    {
      id: 'prediction',
      label: '智能预测',
      icon: 'trendingUp',
      subItems: [
        { id: 'fault_prediction', label: '故障预测' },
        { id: 'ai_fault_report', label: 'AI故障预测报告' },
        { id: 'perf_metric_prediction', label: '性能指标预测' },
        { id: 'single_metric_pred_report', label: '单指标预测报告' },
        { id: 'overall_metric_pred_report', label: '指标整体预测报告' },
      ],
    },
    {
      id: 'mlops',
      label: 'MLOps',
      icon: 'gitBranch',
      subItems: [
        { id: 'model_version_mgmt', label: '模型版本管理' },
        { id: 'model_snapshot', label: '模型快照' },
        { id: 'version_history', label: '模型版本变更历史' },
        { id: 'model_perf_monitor', label: '模型性能监控' },
        { id: 'degraded_model_monitor', label: '劣化模型监控' },
      ],
    },
    {
      id: 'data',
      label: '数据管理',
      icon: 'database',
      subItems: [
        { id: 'exploration', label: '数据探索' },
        { id: 'calendar', label: '重大活动日期标注' },
      ],
    },
  ],
  sidebarCollapseLabel: '收起侧边栏',
  defaults: {
    currentUser: 'admin',
    activeTab: 'overview',
    subViews: {
      modeling: 'models',
      anomaly: 'anomaly_hall',
      diagnosis: 'alert_mgmt',
      prediction: 'fault_prediction',
      mlops: 'model_version_mgmt',
      data: 'exploration',
    },
    isLiveMode: true,
  },
};

/** 侧边导航一级项总数与子项总数由导航配置推导 */
export const NAV_ITEM_COUNT = APP_SHELL_CONFIG.navItems.length;
export const NAV_SUB_ITEM_COUNT = APP_SHELL_CONFIG.navItems.reduce(
  (sum, item) => sum + (item.subItems?.length ?? 0),
  0
);
