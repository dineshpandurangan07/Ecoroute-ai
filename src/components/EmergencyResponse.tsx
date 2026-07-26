'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Siren,
  AlertTriangle,
  Flame,
  Droplets,
  Skull,
  Shield,
  MapPin,
  Clock,
  Phone,
  Send,
  Bell,
  Truck,
  Users,
  ChevronRight,
} from 'lucide-react';
import { emergencyAlerts, reports } from '@/lib/data';
import { cn, timeAgo, getSeverityColor } from '@/lib/utils';

const alertTabs = [
  'All',
  'Illegal Dumping',
  'Hazardous',
  'Medical',
  'Chemical',
  'Fire',
  'Flood',
  'Disaster',
] as const;

type AlertTab = (typeof alertTabs)[number];

const typeIconMap: Record<string, React.ReactNode> = {
  'Chemical Spill': <Skull className="w-5 h-5 text-purple-400" />,
  Biohazard: <Skull className="w-5 h-5 text-red-400" />,
  'Lake Pollution': <Droplets className="w-5 h-5 text-blue-400" />,
  'Battery Acid Leak': <AlertTriangle className="w-5 h-5 text-yellow-400" />,
  'Textile Dye Pollution': <AlertTriangle className="w-5 h-5 text-pink-400" />,
  'Illegal Dumping': <AlertTriangle className="w-5 h-5 text-orange-400" />,
  Fire: <Flame className="w-5 h-5 text-red-500" />,
  Flood: <Droplets className="w-5 h-5 text-blue-500" />,
  Disaster: <Siren className="w-5 h-5 text-red-500" />,
  Hazardous: <Shield className="w-5 h-5 text-yellow-500" />,
  Medical: <Shield className="w-5 h-5 text-green-400" />,
};

const severityConfig: Record<string, { color: string; pulse: boolean }> = {
  critical: { color: 'bg-red-500/20 text-red-400 border-red-500/40', pulse: true },
  high: { color: 'bg-orange-500/20 text-orange-400 border-orange-500/40', pulse: false },
  medium: { color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40', pulse: false },
  low: { color: 'bg-blue-500/20 text-blue-400 border-blue-500/40', pulse: false },
};

const statusColorMap: Record<string, string> = {
  active: 'bg-red-500/20 text-red-400',
  responding: 'bg-blue-500/20 text-blue-400',
  dispatched: 'bg-yellow-500/20 text-yellow-400',
  contained: 'bg-orange-500/20 text-orange-400',
  resolved: 'bg-green-500/20 text-green-400',
};

const timelineSteps = [
  'Alert Received',
  'AI Analyzed',
  'Authority Notified',
  'Vehicle Dispatched',
  'Team Arrived',
  'Situation Contained',
  'Resolved',
];

const autoResponseActions = [
  {
    icon: '✅',
    text: 'Alert sent to Municipal Authority',
    detail: '2 min ago',
    done: true,
  },
  {
    icon: '✅',
    text: 'Emergency vehicle dispatched',
    detail: 'ETA: 8 min',
    done: true,
  },
  {
    icon: '✅',
    text: 'Nearby citizens notified (150 people)',
    detail: '150 citizens',
    done: true,
  },
  {
    icon: '✅',
    text: 'Evacuation route suggested',
    detail: 'Route preview',
    done: true,
  },
  {
    icon: '⏳',
    text: 'Awaiting ground team confirmation',
    detail: '',
    done: false,
  },
];

const hazardousMaterials = [
  { name: 'Sulfuric Acid', risk: 'critical', concentration: '92%', ppe: ['Full Hazmat Suit', 'Respirator', 'Chemical Gloves', 'Eye Protection'], procedure: 'Neutralize with sodium bicarbonate. Do NOT add water. Contain runoff with absorbent barriers.' },
  { name: 'Lead Compounds', risk: 'high', concentration: '340 ppm', ppe: ['Respirator', 'Tyvek Suit', 'Gloves', 'Boot Covers'], procedure: 'Wet method only. No dry sweeping. Use HEPA vacuums. Double-bag in labeled containers.' },
  { name: 'Mercury Residue', risk: 'critical', concentration: '12 mg/kg', ppe: ['Full Hazmat Suit', 'Mercury Vapor Respirator', 'Nitrile Gloves'], procedure: 'Use amalgam powder for spill. Never use a vacuum. Seal room and ventilate. Contact EPA.' },
  { name: 'Benzene Derivatives', risk: 'high', concentration: '78 ppm', ppe: ['SCBA', 'Chemical Suit', 'Full-face Respirator'], procedure: 'Eliminate ignition sources. Absorb with vermiculite. Monitor LEL continuously. 50m exclusion zone.' },
];

function PulsingDot({ color = 'bg-red-500' }: { color?: string }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className={cn('animate-ping absolute inline-flex h-full w-full rounded-full opacity-75', color === 'bg-red-500' ? 'bg-red-400' : color === 'bg-green-500' ? 'bg-green-400' : 'bg-yellow-400')} />
      <span className={cn('relative inline-flex rounded-full h-2.5 w-2.5', color)} />
    </span>
  );
}

function ThreatGauge({ level }: { level: number }) {
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (level / 10) * circumference;
  const color = level >= 9 ? '#ef4444' : level >= 7 ? '#f97316' : level >= 5 ? '#eab308' : '#22c55e';

  return (
    <div className="relative w-28 h-28">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold" style={{ color }}>{level}</span>
        <span className="text-[10px] text-gray-400">/ 10</span>
      </div>
    </div>
  );
}

export default function EmergencyResponse() {
  const [activeTab, setActiveTab] = useState<AlertTab>('All');
  const [selectedAlert, setSelectedAlert] = useState<string | null>(emergencyAlerts[0]?.id || null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const filteredAlerts = emergencyAlerts.filter((alert) => {
    if (activeTab === 'All') return true;
    const tabMap: Record<string, string[]> = {
      'Illegal Dumping': ['Lake Pollution'],
      Hazardous: ['Battery Acid Leak', 'Textile Dye Pollution'],
      Medical: ['Biohazard'],
      Chemical: ['Chemical Spill'],
      Fire: [],
      Flood: [],
      Disaster: [],
    };
    return tabMap[activeTab]?.includes(alert.type) || false;
  });

  const selected = emergencyAlerts.find((a) => a.id === selectedAlert);

  const activeCount = emergencyAlerts.filter((a) => a.status === 'active' || a.status === 'responding').length;

  const hazardousRelated = reports.filter(
    (r) => r.category === 'hazardous' || r.category === 'medical'
  );

  const stats = [
    { label: 'Total Alerts (today)', value: emergencyAlerts.length, color: 'text-red-400' },
    { label: 'Avg Response Time', value: '4.2 min', color: 'text-blue-400' },
    { label: 'Resolved', value: emergencyAlerts.filter((a) => a.status === 'resolved' || a.status === 'contained').length, color: 'text-green-400' },
    { label: 'Prevention Rate', value: '94.7%', color: 'text-emerald-400' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white p-4 md:p-6 space-y-6">
      {/* ── HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-red-500"
          >
            <Siren className="w-8 h-8" />
          </motion.div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Emergency Response Center
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">Real-time crisis monitoring & automated dispatch</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2">
            <PulsingDot />
            <span className="text-sm font-semibold text-red-400">Active Alerts: {activeCount}</span>
          </div>

          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2">
            <Clock className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-gray-300">
              Response Time: <span className="font-semibold text-blue-400">4.2 min avg</span>
            </span>
          </div>

          <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 rounded-lg px-4 py-2">
            <AlertTriangle className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-semibold text-orange-400">ELEVATED</span>
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          </div>
        </div>
      </div>

      {/* ── ALERT TYPE TABS ── */}
      <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-thin">
        {alertTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200',
              activeTab === tab
                ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                : 'bg-white/5 text-gray-400 border border-transparent hover:bg-white/10 hover:text-gray-300'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* ── LEFT: Active Alerts Panel ── */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Active Alerts</h2>
            <span className="text-xs text-gray-500">{filteredAlerts.length} alerts</span>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
            <AnimatePresence>
              {filteredAlerts.map((alert, i) => {
                const isSelected = selectedAlert === alert.id;
                const sevConf = severityConfig[alert.severity] || severityConfig.medium;
                const isCritical = alert.severity === 'critical';

                return (
                  <motion.button
                    key={alert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setSelectedAlert(alert.id)}
                    className={cn(
                      'w-full text-left rounded-xl p-3 border transition-all duration-200',
                      isSelected
                        ? 'bg-white/10 border-red-500/40 shadow-lg shadow-red-500/5'
                        : 'bg-white/[0.03] border-white/5 hover:bg-white/[0.06] hover:border-white/10',
                      isCritical && isSelected && 'emergency-stripe'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center',
                        isCritical ? 'bg-red-500/20' : 'bg-white/5'
                      )}>
                        {typeIconMap[alert.type] || <AlertTriangle className="w-5 h-5 text-gray-400" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-white truncate">{alert.type}</span>
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            <span className={cn(
                              'text-[10px] font-semibold px-2 py-0.5 rounded-full border uppercase',
                              sevConf.color,
                              isCritical && sevConf.pulse && 'animate-pulse'
                            )}>
                              {alert.severity}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-500">
                          <MapPin className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{alert.location}</span>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                            <Clock className="w-3 h-3" />
                            <span>{timeAgo(alert.timestamp)}</span>
                          </div>
                          <span className={cn(
                            'text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize',
                            statusColorMap[alert.status] || 'bg-gray-500/20 text-gray-400'
                          )}>
                            {alert.status}
                          </span>
                        </div>

                        <p className="text-xs text-gray-400 mt-1.5 line-clamp-2">{alert.description}</p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* ── RIGHT: Alert Detail Panel ── */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="space-y-4"
              >
                {/* Full Details Card */}
                <div className={cn(
                  'rounded-2xl p-5 border backdrop-blur-xl bg-white/[0.03] border-white/10',
                  selected.severity === 'critical' && 'emergency-stripe'
                )}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {typeIconMap[selected.type]}
                        <h3 className="text-lg font-bold text-white">{selected.type}</h3>
                      </div>
                      <p className="text-xs text-gray-500">{selected.id}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {selected.severity === 'critical' && <PulsingDot />}
                      <span className={cn(
                        'text-xs font-semibold px-3 py-1 rounded-full border uppercase',
                        severityConfig[selected.severity]?.color || severityConfig.medium.color
                      )}>
                        {selected.severity}
                      </span>
                      <span className={cn(
                        'text-xs font-semibold px-3 py-1 rounded-full capitalize',
                        statusColorMap[selected.status] || 'bg-gray-500/20 text-gray-400'
                      )}>
                        {selected.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-300 mb-4">{selected.description}</p>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-1">
                        <MapPin className="w-3 h-3" /> Location
                      </div>
                      <span className="text-white font-medium">{selected.location}</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-1">
                        <Clock className="w-3 h-3" /> Timestamp
                      </div>
                      <span className="text-white font-medium">{timeAgo(selected.timestamp)}</span>
                    </div>
                  </div>

                  {/* Mini SVG Map */}
                  <div className="mt-4 bg-gray-900/80 rounded-xl border border-white/5 p-4 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                      <svg width="100%" height="100%" viewBox="0 0 400 200">
                        <defs>
                          <radialGradient id="mapGlow" cx="50%" cy="50%">
                            <stop offset="0%" stopColor={selected.severity === 'critical' ? '#ef4444' : '#f97316'} stopOpacity="0.3" />
                            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                          </radialGradient>
                        </defs>
                        {/* Grid lines */}
                        {Array.from({ length: 20 }).map((_, i) => (
                          <line key={`h${i}`} x1="0" y1={i * 10} x2="400" y2={i * 10} stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                        ))}
                        {Array.from({ length: 40 }).map((_, i) => (
                          <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2="200" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                        ))}
                        {/* Road network */}
                        <path d="M50,100 Q150,60 200,100 Q250,140 350,100" stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none" />
                        <path d="M200,20 Q180,100 200,180" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" fill="none" />
                        <path d="M100,180 Q150,120 300,40" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="none" />
                        {/* Affected radius */}
                        <circle cx="200" cy="100" r="50" fill="url(#mapGlow)" />
                        <circle cx="200" cy="100" r="50" stroke={selected.severity === 'critical' ? '#ef4444' : '#f97316'} strokeWidth="1" fill="none" strokeDasharray="4 4" opacity="0.5" />
                        {/* Alert point */}
                        <circle cx="200" cy="100" r="6" fill={selected.severity === 'critical' ? '#ef4444' : '#f97316'} />
                        <circle cx="200" cy="100" r="12" fill="none" stroke={selected.severity === 'critical' ? '#ef4444' : '#f97316'} strokeWidth="1" opacity="0.5">
                          <animate attributeName="r" from="6" to="20" dur="2s" repeatCount="indefinite" />
                          <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite" />
                        </circle>
                        <circle cx="200" cy="100" r="18" fill="none" stroke={selected.severity === 'critical' ? '#ef4444' : '#f97316'} strokeWidth="0.5" opacity="0.3">
                          <animate attributeName="r" from="8" to="28" dur="2s" repeatCount="indefinite" />
                          <animate attributeName="opacity" from="0.4" to="0" dur="2s" repeatCount="indefinite" />
                        </circle>
                      </svg>
                    </div>
                    <div className="relative z-10 flex items-center justify-between text-xs text-gray-400">
                      <span>Area Map View</span>
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        Alert epicenter
                      </span>
                    </div>
                  </div>
                </div>

                {/* AI Assessment */}
                <div className="rounded-2xl p-5 border backdrop-blur-xl bg-white/[0.03] border-white/10">
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-red-400" />
                    AI Assessment
                  </h3>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="flex flex-col items-center gap-2">
                      <ThreatGauge level={selected.severity === 'critical' ? 9 : selected.severity === 'high' ? 7 : 5} />
                      <span className="text-xs text-gray-400">Threat Level</span>
                    </div>

                    <div className="bg-white/5 rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-400">Affected Radius</span>
                        <span className="text-white font-semibold">
                          {selected.severity === 'critical' ? '2.5 km' : '1.2 km'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-400">Population at Risk</span>
                        <span className="text-white font-semibold">
                          {selected.severity === 'critical' ? '12,400' : '3,200'}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white/5 rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-400">Recommended Action</span>
                      </div>
                      <p className="text-xs text-white leading-relaxed">
                        {selected.severity === 'critical'
                          ? 'Immediate hazmat response. 500m exclusion zone. Multi-agency coordination.'
                          : 'Standard emergency protocol. 200m cordon. Ground team dispatch.'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 bg-white/5 rounded-xl p-4">
                    <span className="text-xs text-gray-400 mb-2 block">Required Resources</span>
                    <div className="flex flex-wrap gap-2">
                      {(selected.severity === 'critical'
                        ? ['Hazmat Unit', 'Fire Brigade', 'Medical Team', 'Civil Defense', 'Env. Authority']
                        : ['Emergency Vehicle', 'Ground Team', 'Safety Officer']
                      ).map((res) => (
                        <span key={res} className="text-[11px] px-3 py-1 bg-red-500/10 text-red-300 border border-red-500/20 rounded-full">
                          {res}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI Auto-Response Actions */}
                <div className="rounded-2xl p-5 border backdrop-blur-xl bg-white/[0.03] border-white/10">
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <Bell className="w-4 h-4 text-yellow-400" />
                    AI Auto-Response Actions
                  </h3>

                  <div className="space-y-3">
                    {autoResponseActions.map((action, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.15 }}
                        className={cn(
                          'flex items-center gap-3 p-3 rounded-xl border transition-all',
                          action.done
                            ? 'bg-green-500/5 border-green-500/20'
                            : 'bg-yellow-500/5 border-yellow-500/20'
                        )}
                      >
                        <span className="text-base flex-shrink-0">{action.icon}</span>
                        <span className={cn('text-sm flex-1', action.done ? 'text-gray-300' : 'text-yellow-300')}>
                          {action.text}
                        </span>
                        {action.detail && (
                          <span className="text-[11px] text-gray-500 flex-shrink-0">{action.detail}</span>
                        )}
                        {!action.done && (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                            className="w-4 h-4 border-2 border-yellow-400 border-t-transparent rounded-full flex-shrink-0"
                          />
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Response Timeline */}
                <div className="rounded-2xl p-5 border backdrop-blur-xl bg-white/[0.03] border-white/10">
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-400" />
                    Response Timeline
                  </h3>

                  <div className="space-y-0">
                    {timelineSteps.map((step, i) => {
                      const completed = i <= 4;
                      const current = i === 4;

                      return (
                        <div key={step} className="flex items-start gap-3">
                          <div className="flex flex-col items-center">
                            <div className={cn(
                              'w-3 h-3 rounded-full border-2 flex-shrink-0 mt-0.5',
                              completed
                                ? 'bg-green-500 border-green-500'
                                : current
                                ? 'bg-yellow-500 border-yellow-500 animate-pulse'
                                : 'bg-gray-700 border-gray-600'
                            )} />
                            {i < timelineSteps.length - 1 && (
                              <div className={cn(
                                'w-0.5 h-8',
                                i < 4 ? 'bg-green-500/40' : 'bg-gray-700'
                              )} />
                            )}
                          </div>
                          <div className="pb-4">
                            <span className={cn(
                              'text-xs font-medium',
                              completed ? 'text-white' : i === 4 ? 'text-yellow-400' : 'text-gray-500'
                            )}>
                              {step}
                            </span>
                            {completed && i < 5 && (
                              <span className="text-[10px] text-gray-500 ml-2">
                                {i === 0 && '08:45:00'}
                                {i === 1 && '08:45:32'}
                                {i === 2 && '08:46:10'}
                                {i === 3 && '08:47:45'}
                                {i === 4 && '08:55:20'}
                              </span>
                            )}
                            {i === 5 && <span className="text-[10px] text-gray-500 ml-2">Pending</span>}
                            {i === 6 && <span className="text-[10px] text-gray-500 ml-2">Pending</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {[
                    { label: 'Dispatch Vehicle', icon: <Truck className="w-4 h-4" />, color: 'bg-red-600 hover:bg-red-500 text-white' },
                    { label: 'Notify Citizens', icon: <Users className="w-4 h-4" />, color: 'bg-yellow-600 hover:bg-yellow-500 text-white' },
                    { label: 'Block Area', icon: <Shield className="w-4 h-4" />, color: 'bg-orange-600 hover:bg-orange-500 text-white' },
                    { label: 'Escalate', icon: <ChevronRight className="w-4 h-4" />, color: 'bg-purple-600 hover:bg-purple-500 text-white' },
                    { label: 'Resolve', icon: <Siren className="w-4 h-4" />, color: 'bg-green-600 hover:bg-green-500 text-white' },
                  ].map((btn) => (
                    <motion.button
                      key={btn.label}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className={cn(
                        'flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition-all duration-200',
                        btn.color
                      )}
                    >
                      {btn.icon}
                      {btn.label}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-500 text-sm">
                Select an alert to view details
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── EMERGENCY STATS ROW ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl p-4 border backdrop-blur-xl bg-white/[0.03] border-white/10">
            <span className="text-xs text-gray-500 block mb-1">{stat.label}</span>
            <span className={cn('text-2xl font-bold', stat.color)}>{stat.value}</span>
          </div>
        ))}
      </div>

      {/* ── HAZARDOUS WASTE DETECTION PANEL ── */}
      <div className="rounded-2xl p-5 border backdrop-blur-xl bg-white/[0.03] border-white/10">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-yellow-400" />
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Hazardous Waste Detection</h2>
          <span className="text-[10px] px-2 py-0.5 bg-red-500/20 text-red-400 rounded-full border border-red-500/30 animate-pulse">
            LIVE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {hazardousMaterials.map((mat, i) => (
            <motion.div
              key={mat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                'rounded-xl p-4 border space-y-3',
                mat.risk === 'critical'
                  ? 'bg-red-500/5 border-red-500/20 emergency-stripe'
                  : 'bg-white/[0.02] border-white/10'
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{mat.name}</span>
                <span className={cn(
                  'text-[10px] font-bold px-2 py-0.5 rounded-full uppercase',
                  mat.risk === 'critical' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
                )}>
                  {mat.risk}
                </span>
              </div>

              <div className="text-xs text-gray-400">
                Concentration: <span className="text-white font-medium">{mat.concentration}</span>
              </div>

              <div>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1.5">PPE Required</span>
                <div className="flex flex-wrap gap-1">
                  {mat.ppe.map((item) => (
                    <span key={item} className="text-[10px] px-2 py-0.5 bg-white/5 text-gray-300 rounded-full border border-white/10">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1.5">Containment Procedure</span>
                <p className="text-[11px] text-gray-400 leading-relaxed">{mat.procedure}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Safety Recommendations */}
        <div className="mt-4 bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-yellow-400" />
            <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider">Safety Recommendations</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { title: 'Immediate Actions', items: ['Evacuate 500m radius', 'Establish windward perimeter', 'Activate decontamination station'] },
              { title: 'Monitoring', items: ['Continuous air quality sampling', 'Groundwater check every 30 min', 'Satellite thermal imaging'] },
              { title: 'Communication', items: ['Alert municipal control room', 'Broadcast public advisory', 'Hospital standby notification'] },
            ].map((section) => (
              <div key={section.title} className="bg-white/5 rounded-lg p-3">
                <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider block mb-2">{section.title}</span>
                <ul className="space-y-1">
                  {section.items.map((item) => (
                    <li key={item} className="text-[11px] text-gray-300 flex items-start gap-1.5">
                      <ChevronRight className="w-3 h-3 text-yellow-500 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .emergency-stripe {
          background-image: repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 8px,
            rgba(239, 68, 68, 0.03) 8px,
            rgba(239, 68, 68, 0.03) 16px
          );
        }

        @keyframes siren-flash {
          0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
          50% { box-shadow: 0 0 20px 4px rgba(239, 68, 68, 0.15); }
        }

        .emergency-stripe {
          animation: siren-flash 2s ease-in-out infinite;
        }

        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}