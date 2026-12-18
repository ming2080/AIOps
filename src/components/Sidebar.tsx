import React, { useState } from 'react';
import {
  Activity,
  Cpu,
  ShieldAlert,
  Stethoscope,
  TrendingUp,
  GitBranch,
  Database,
  ChevronDown,
  ChevronRight,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  Box,
} from 'lucide-react';
import { APP_SHELL_CONFIG } from '../data/appShell';
import type { NavIconName } from '../types/aiops';

const NAV_ICONS: Record<NavIconName, typeof Activity> = {
  activity: Activity,
  cpu: Cpu,
  shieldAlert: ShieldAlert,
  stethoscope: Stethoscope,
  trendingUp: TrendingUp,
  gitBranch: GitBranch,
  database: Database,
};

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string, subView?: string) => void;
  currentSubViews: {
    modeling: string;
    anomaly: string;
    diagnosis: string;
    prediction: string;
    mlops: string;
    data: string;
  };
}

export const NAV_ITEMS = APP_SHELL_CONFIG.navItems;

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  currentSubViews,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  // 默认展开状态由导航配置推导：带子项的一级菜单默认展开
  const [expandedTabs, setExpandedTabs] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      NAV_ITEMS.filter((item) => item.subItems && item.subItems.length > 0).map((item) => [
        item.id,
        true,
      ])
    )
  );

  const toggleTabExpand = (tabId: string) => {
    setExpandedTabs((prev) => ({
      ...prev,
      [tabId]: !prev[tabId],
    }));
  };

  return (
    <aside
      className={`shrink-0 bg-slate-950/95 border-r border-slate-800/80 transition-all duration-300 flex flex-col justify-between sticky top-16 h-[calc(100vh-64px)] z-30 font-sans select-none ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Navigation List */}
      <div className="overflow-y-auto py-4 px-2 space-y-1.5 custom-scrollbar">
        {NAV_ITEMS.map((item) => {
          const IconComponent = NAV_ICONS[item.icon];
          const isActiveTab = activeTab === item.id;
          const isExpanded = expandedTabs[item.id] ?? false;
          const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);

          // Get active subView for this tab
          const activeSubView = currentSubViews[item.id as keyof typeof currentSubViews] || '';

          return (
            <div key={item.id} className="space-y-0.5">
              {/* Category Main Header Button */}
              <button
                onClick={() => {
                  if (hasSubItems) {
                    toggleTabExpand(item.id);
                    const firstSub = item.subItems?.[0]?.id || '';
                    setActiveTab(item.id, activeSubView || firstSub);
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  isActiveTab
                    ? 'bg-gradient-to-r from-sky-500/20 to-cyan-500/10 text-cyan-300 border border-cyan-500/30 shadow-md shadow-cyan-950/40'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <IconComponent
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActiveTab ? 'text-cyan-400 font-bold' : 'text-slate-400 group-hover:text-cyan-300'
                    }`}
                  />
                  {!isCollapsed && (
                    <span className="truncate tracking-wide">{item.label}</span>
                  )}
                </div>

                {!isCollapsed && hasSubItems && (
                  <div className="text-slate-500 group-hover:text-slate-300 transition-colors shrink-0 ml-1">
                    {isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </div>
                )}
              </button>

              {/* Accordion Sub-items List */}
              {!isCollapsed && hasSubItems && isExpanded && (
                <div className="pl-4 pr-1 py-1 space-y-0.5 border-l border-slate-800/80 ml-4 animate-fadeIn">
                  {item.subItems?.map((sub) => {
                    const isSubActive = isActiveTab && activeSubView === sub.id;
                    return (
                      <button
                        key={sub.id}
                        onClick={() => {
                          setActiveTab(item.id, sub.id);
                        }}
                        className={`w-full text-left px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all flex items-center justify-between ${
                          isSubActive
                            ? 'bg-sky-500 text-white font-bold shadow-sm shadow-sky-500/30 pl-3.5'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
                        }`}
                      >
                        <span className="truncate">{sub.label}</span>
                        {isSubActive && <span className="w-1.5 h-1.5 rounded-full bg-white shadow-glow" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Collapse Toggle Button */}
      <div className="p-2 border-t border-slate-800/80 bg-slate-950">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
        >
          {isCollapsed ? (
            <PanelLeftOpen className="w-4 h-4 text-cyan-400" />
          ) : (
            <>
              <PanelLeftClose className="w-4 h-4 text-cyan-400" />
              <span>{APP_SHELL_CONFIG.sidebarCollapseLabel}</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};
