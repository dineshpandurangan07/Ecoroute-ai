'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  LayoutDashboard,
  AlertTriangle,
  Bot,
  Activity,
  Map,
  Truck,
  Route,
  Brain,
  Leaf,
  Trophy,
  Siren,
  BarChart3,
  Bell,
  Shield,
  Box,
  Play,
  ChevronLeft,
  ChevronRight,
  User,
  LogOut,
  Settings,
  Plus,
  X,
  Sparkles,
} from 'lucide-react';

interface SidebarProps {
  activeScreen: string;
  onNavigate: (screen: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  notificationCount: number;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: number;
  color?: string;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'report-waste', label: 'Report Waste', icon: AlertTriangle, color: '#f59e0b' },
  { id: 'ecobot-ai', label: 'EcoBot AI', icon: Bot, color: '#8b5cf6' },
  { id: 'live-dashboard', label: 'Live Dashboard', icon: Activity, color: '#ef4444' },
  { id: 'gis-map', label: 'GIS Map', icon: Map, color: '#3b82f6' },
  { id: 'fleet-management', label: 'Fleet Management', icon: Truck, color: '#06b6d4' },
  { id: 'route-optimization', label: 'Route Optimization', icon: Route, color: '#10b981' },
  { id: 'predictive-analytics', label: 'Predictive Analytics', icon: Brain, color: '#ec4899' },
  { id: 'sustainability', label: 'Sustainability', icon: Leaf, color: '#22c55e' },
  { id: 'gamification', label: 'Gamification', icon: Trophy, color: '#eab308' },
  { id: 'emergency', label: 'Emergency', icon: Siren, color: '#ef4444' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, color: '#6366f1' },
  { id: 'notifications', label: 'Notifications', icon: Bell, color: '#f97316', badge: 5 },
  { id: 'admin-panel', label: 'Admin Panel', icon: Shield, color: '#64748b' },
  { id: 'digital-twin', label: 'Digital Twin', icon: Box, color: '#0ea5e9' },
  { id: 'demo-mode', label: 'Demo Mode', icon: Play, color: '#a855f7' },
];

export default function Sidebar({
  activeScreen,
  onNavigate,
  collapsed,
  onToggleCollapse,
  notificationCount,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const isMobile = useCallback(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 1024;
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (!isMobile()) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobile]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (isMobile()) setMobileOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeScreen]);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    if (isMobile()) setMobileOpen(false);
  };

  const updatedNavItems = navItems.map((item) => {
    if (item.id === 'notifications') {
      return { ...item, badge: notificationCount || item.badge };
    }
    return item;
  });

  const sectionGroups = [
    { label: 'Overview', items: updatedNavItems.filter((i) => ['dashboard', 'live-dashboard', 'analytics'].includes(i.id)) },
    { label: 'Operations', items: updatedNavItems.filter((i) => ['report-waste', 'gis-map', 'fleet-management', 'route-optimization', 'emergency'].includes(i.id)) },
    { label: 'Intelligence', items: updatedNavItems.filter((i) => ['ecobot-ai', 'predictive-analytics', 'digital-twin'].includes(i.id)) },
    { label: 'Engagement', items: updatedNavItems.filter((i) => ['sustainability', 'gamification', 'notifications'].includes(i.id)) },
    { label: 'System', items: updatedNavItems.filter((i) => ['admin-panel', 'demo-mode'].includes(i.id)) },
  ];

  const sidebarContent = (
    <div
      className={`flex flex-col h-full transition-all duration-300 ease-in-out ${
        collapsed ? 'w-[72px]' : 'w-[280px]'
      }`}
      style={{
        background: 'rgba(10, 12, 16, 0.85)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        borderRight: '1px solid rgba(255, 255, 255, 0.06)',
      }}
    >
      {/* Header */}
      <div className="relative flex items-center gap-3 px-4 pt-5 pb-4 border-b border-white/5">
        <div
          className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl"
          style={{
            background: 'linear-gradient(135deg, #00d4aa 0%, #00b894 50%, #00a884 100%)',
            boxShadow: '0 4px 15px rgba(0, 212, 170, 0.3)',
          }}
        >
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-bold text-white tracking-wide truncate">
              EcoRoute AI
            </span>
            <span className="text-[10px] text-white/40 font-medium tracking-widest uppercase">
              Smart Waste Management
            </span>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 items-center justify-center w-6 h-6 rounded-full border border-white/10 bg-[#1a1d24] hover:bg-[#252830] transition-all duration-200 hover:scale-110 hover:border-[#00d4aa]/30 z-50"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRight className="w-3 h-3 text-white/60" />
          ) : (
            <ChevronLeft className="w-3 h-3 text-white/60" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
        {sectionGroups.map((section) => (
          <div key={section.label} className="mb-2">
            {!collapsed && (
              <div className="px-3 py-1.5 text-[10px] font-semibold text-white/25 tracking-[0.15em] uppercase select-none">
                {section.label}
              </div>
            )}
            {collapsed && <div className="mx-auto my-1 w-5 h-px bg-white/5" />}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = activeScreen === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className={`
                      group relative flex items-center gap-3 w-full rounded-lg transition-all duration-200
                      ${collapsed ? 'justify-center px-0 py-2.5 mx-auto' : 'px-3 py-2.5'}
                      ${isActive ? 'bg-[#00d4aa]/[0.08] text-[#00d4aa]' : 'text-white/50 hover:text-white/90 hover:bg-white/[0.04]'}
                    `}
                    title={collapsed ? item.label : undefined}
                  >
                    {/* Active indicator bar */}
                    {isActive && (
                      <div
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full"
                        style={{
                          background: 'linear-gradient(180deg, #00d4aa, #00b894)',
                          boxShadow: '0 0 8px rgba(0, 212, 170, 0.5)',
                        }}
                      />
                    )}

                    {/* Icon */}
                    <div className="relative flex-shrink-0">
                      <Icon
                        className={`w-[18px] h-[18px] transition-all duration-200 ${
                          isActive ? 'drop-shadow-[0_0_6px_rgba(0,212,170,0.4)]' : ''
                        } ${hoveredItem === item.id && !isActive ? 'scale-110' : ''}`}
                        style={isActive && item.color ? { color: item.color } : undefined}
                      />
                    </div>

                    {/* Label */}
                    {!collapsed && (
                      <span className="text-[13px] font-medium truncate leading-none">
                        {item.label}
                      </span>
                    )}

                    {/* Badge */}
                    {item.badge !== undefined && item.badge > 0 && !collapsed && (
                      <span
                        className="ml-auto flex-shrink-0 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full text-white"
                        style={{
                          background: item.id === 'notifications' ? '#f97316' : item.color || '#ef4444',
                          boxShadow: `0 0 8px ${item.color || '#f97316'}40`,
                        }}
                      >
                        {item.badge > 99 ? '99+' : item.badge}
                      </span>
                    )}

                    {/* Collapsed badge dot */}
                    {item.badge !== undefined && item.badge > 0 && collapsed && (
                      <div
                        className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
                        style={{
                          background: item.id === 'notifications' ? '#f97316' : item.color || '#ef4444',
                          boxShadow: `0 0 6px ${item.color || '#f97316'}`,
                        }}
                      />
                    )}

                    {/* Tooltip for collapsed state */}
                    {collapsed && hoveredItem === item.id && (
                      <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-[#1e2028] border border-white/10 rounded-lg text-xs font-medium text-white whitespace-nowrap z-50 pointer-events-none"
                        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                      >
                        {item.label}
                        <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-[#1e2028] border-l border-b border-white/10 rotate-45" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Divider */}
      <div className="mx-3 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* New Report Button */}
      <div className={`px-3 py-3 ${collapsed ? 'flex justify-center' : ''}`}>
        <button
          onClick={() => handleNavClick('report-waste')}
          className={`
            group flex items-center justify-center gap-2 w-full rounded-xl font-semibold text-sm text-black
            transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]
            ${collapsed ? 'w-10 h-10 p-0' : 'h-10 px-4'}
          `}
          style={{
            background: 'linear-gradient(135deg, #00d4aa 0%, #00b894 100%)',
            boxShadow: '0 4px 15px rgba(0, 212, 170, 0.25), inset 0 1px 0 rgba(255,255,255,0.2)',
          }}
        >
          <Plus className="w-4 h-4" />
          {!collapsed && <span>New Report</span>}
        </button>
      </div>

      {/* User Profile */}
      <div
        className={`flex items-center gap-3 px-3 pb-4 pt-2 border-t border-white/5 ${
          collapsed ? 'justify-center' : ''
        }`}
      >
        <div className="relative flex-shrink-0">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{
              background: 'linear-gradient(135deg, #1e293b, #334155)',
              border: '2px solid rgba(0, 212, 170, 0.3)',
            }}
          >
            <User className="w-4 h-4 text-white/70" />
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-[#0a0c10]" />
        </div>
        {!collapsed && (
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-[13px] font-semibold text-white/90 truncate leading-tight">
              Admin
            </span>
            <span className="text-[11px] text-white/35 truncate leading-tight">
              System Administrator
            </span>
          </div>
        )}
        {!collapsed && (
          <div className="flex items-center gap-1">
            <button
              className="p-1.5 rounded-lg text-white/30 hover:text-white/70 hover:bg-white/5 transition-all duration-200"
              aria-label="Settings"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
            <button
              className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
              aria-label="Log out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-40 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 transition-all duration-200 hover:scale-105"
        style={{
          background: 'rgba(10, 12, 16, 0.9)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
        }}
        aria-label="Open menu"
      >
        <div className="flex flex-col gap-1.5">
          <div className="w-4 h-px bg-white/70" />
          <div className="w-3 h-px bg-white/70" />
          <div className="w-4 h-px bg-white/70" />
        </div>
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setMobileOpen(false)}
          />

          {/* Sidebar */}
          <div className="relative h-full w-[280px] animate-[slideIn_0.3s_ease-out]">
            {sidebarContent}

            {/* Close button */}
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-3 flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all duration-200"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.15);
        }
      `}</style>
    </>
  );
}
