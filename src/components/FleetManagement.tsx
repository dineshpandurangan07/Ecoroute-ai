'use client';

import { useState, useEffect, useRef } from 'react';
import { vehicles, fleetStats } from '@/lib/data';
import type { Vehicle, FleetStats } from '@/lib/data';
import { cn } from '@/lib/utils';
import {
  Truck,
  Search,
  Fuel,
  Battery,
  Gauge,
  Clock,
  MapPin,
  Phone,
  MessageSquare,
  AlertTriangle,
  Wrench,
  Navigation,
  Shield,
  Leaf,
  Star,
  Route,
  Activity,
  Zap,
  BatteryCharging,
  Heart,
  BarChart3,
  Target,
  TrendingUp,
  Circle,
  ChevronRight,
  Play,
  Square,
  RotateCcw,
  Settings,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const vehicleTypeConfig: Record<
  Vehicle['type'],
  { color: string; bg: string; emoji: string; label: string }
> = {
  compactor: { color: '#10b981', bg: 'bg-emerald-500/10', emoji: '🗜️', label: 'Compactor' },
  dumper: { color: '#3b82f6', bg: 'bg-blue-500/10', emoji: '🏗️', label: 'Dumper' },
  tipper: { color: '#f97316', bg: 'bg-orange-500/10', emoji: '🏗️', label: 'Tipper' },
  ev: { color: '#06b6d4', bg: 'bg-cyan-500/10', emoji: '⚡', label: 'EV' },
  mini: { color: '#eab308', bg: 'bg-yellow-500/10', emoji: '🚛', label: 'Mini' },
};

const statusConfig: Record<
  Vehicle['status'],
  { color: string; bg: string; label: string; pulse: boolean }
> = {
  active: { color: '#10b981', bg: 'bg-emerald-500/10 text-emerald-400', label: 'Active', pulse: true },
  idle: { color: '#eab308', bg: 'bg-yellow-500/10 text-yellow-400', label: 'Idle', pulse: false },
  maintenance: { color: '#ef4444', bg: 'bg-red-500/10 text-red-400', label: 'Maintenance', pulse: false },
  charging: { color: '#3b82f6', bg: 'bg-blue-500/10 text-blue-400', label: 'Charging', pulse: true },
};

function AnimatedCounter({ value, suffix = '', decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = value / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}{suffix}
    </span>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={12}
          className={cn(
            i <= Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'
          )}
        />
      ))}
      <span className="ml-1 text-xs text-gray-400">{rating.toFixed(1)}</span>
    </div>
  );
}

function ProgressBar({
  value,
  max,
  color,
  height = 'h-2',
  showLabel = false,
}: {
  value: number;
  max: number;
  color: string;
  height?: string;
  showLabel?: boolean;
}) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between mb-1">
          <span className="text-xs text-gray-400">{value.toFixed(1)}</span>
          <span className="text-xs text-gray-400">{max}</span>
        </div>
      )}
      <div className={cn('w-full bg-gray-700/50 rounded-full overflow-hidden', height)}>
        <motion.div
          className={cn('h-full rounded-full', height)}
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})` }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

function CircularGauge({
  value,
  max = 100,
  size = 80,
  strokeWidth = 6,
  color,
  label,
}: {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color: string;
  label?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(value / max, 1);
  const offset = circumference * (1 - pct);

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center" style={{ width: size, height: size }}>
        <span className="text-lg font-bold text-white">{typeof value === 'number' ? value.toFixed(0) : value}</span>
      </div>
      {label && <span className="text-[10px] text-gray-400 mt-1">{label}</span>}
    </div>
  );
}

function MiniMapSVG({ vehicle }: { vehicle: Vehicle }) {
  return (
    <svg viewBox="0 0 400 200" className="w-full h-full">
      <defs>
        <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Grid */}
      {[0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400].map((x) => (
        <line key={`v${x}`} x1={x} y1={0} x2={x} y2={200} stroke="rgba(255,255,255,0.03)" strokeWidth={1} />
      ))}
      {[0, 40, 80, 120, 160, 200].map((y) => (
        <line key={`h${y}`} x1={0} y1={y} x2={400} y2={y} stroke="rgba(255,255,255,0.03)" strokeWidth={1} />
      ))}
      {/* Route path */}
      <motion.path
        d="M40,160 C80,140 100,60 160,80 S260,120 300,70 S360,90 380,50"
        fill="none"
        stroke="url(#routeGrad)"
        strokeWidth={3}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: 'easeInOut' }}
      />
      {/* Route dots */}
      <circle cx={40} cy={160} r={5} fill="#10b981" opacity={0.6} />
      <text x={40} y={178} textAnchor="middle" fill="#6b7280" fontSize={8}>
        Start
      </text>
      <circle cx={380} cy={50} r={5} fill="#ef4444" opacity={0.6} />
      <text x={380} y={42} textAnchor="middle" fill="#6b7280" fontSize={8}>
        End
      </text>
      {/* Mid stops */}
      {[{ x: 160, y: 80 }, { x: 260, y: 120 }, { x: 300, y: 70 }].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3} fill="#374151" stroke="#6b7280" strokeWidth={1} />
      ))}
      {/* Vehicle position */}
      <motion.g
        filter="url(#glow)"
        initial={{ x: 0, y: 0 }}
        animate={{ x: 200, y: 95 }}
        transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      >
        <circle cx={0} cy={0} r={8} fill="#10b981" opacity={0.2} />
        <circle cx={0} cy={0} r={5} fill="#10b981" />
        <circle cx={0} cy={0} r={2} fill="white" />
      </motion.g>
    </svg>
  );
}

export default function FleetManagement() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(vehicles[0]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredVehicles = vehicles.filter((v) => {
    const matchSearch =
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.id.toLowerCase().includes(search.toLowerCase()) ||
      v.driver.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || v.status === statusFilter;
    const matchType = typeFilter === 'all' || v.type === typeFilter;
    return matchSearch && matchStatus && matchType;
  });

  const stats = [
    { label: 'Total Vehicles', value: fleetStats.totalVehicles, icon: Truck, suffix: '', color: '#10b981' },
    { label: 'Active', value: fleetStats.activeVehicles, icon: Activity, suffix: '', color: '#22c55e' },
    { label: 'Avg Fuel', value: fleetStats.avgFuel, icon: Fuel, suffix: '%', color: '#f59e0b', decimals: 1 },
    { label: 'Total Trips', value: fleetStats.totalTrips, icon: Target, suffix: '', color: '#3b82f6' },
    { label: 'Distance (km)', value: fleetStats.totalDistance, icon: Navigation, suffix: '', color: '#8b5cf6' },
    { label: 'CO₂ Saved (kg)', value: fleetStats.co2Saved, icon: Leaf, suffix: '', color: '#10b981', decimals: 1 },
  ];

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-white p-4 md:p-6">
      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Truck size={22} className="text-emerald-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Fleet Management</h1>
            <p className="text-sm text-gray-400">Real-time vehicle monitoring and control</p>
          </div>
        </div>

        {/* Fleet Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-xl p-3 hover:border-white/[0.12] transition-all"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <stat.icon size={14} style={{ color: stat.color }} />
                <span className="text-[11px] text-gray-400 leading-tight">{stat.label}</span>
              </div>
              <div className="text-xl font-bold text-white">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={(stat as { decimals?: number }).decimals || 0}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search vehicles, drivers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/40 transition-colors"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-gray-300 focus:outline-none focus:border-emerald-500/40 appearance-none cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="idle">Idle</option>
            <option value="maintenance">Maintenance</option>
            <option value="charging">Charging</option>
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-gray-300 focus:outline-none focus:border-emerald-500/40 appearance-none cursor-pointer"
          >
            <option value="all">All Types</option>
            <option value="compactor">Compactor</option>
            <option value="dumper">Dumper</option>
            <option value="tipper">Tipper</option>
            <option value="ev">Electric</option>
            <option value="mini">Mini</option>
          </select>
        </div>
      </motion.div>

      {/* Split Layout */}
      <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-300px)] min-h-[500px]">
        {/* Left Panel - Vehicle List (40%) */}
        <div className="w-full lg:w-[40%] flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
              Vehicles ({filteredVehicles.length})
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
            <AnimatePresence>
              {filteredVehicles.map((vehicle, i) => {
                const tc = vehicleTypeConfig[vehicle.type];
                const sc = statusConfig[vehicle.status];
                const isSelected = selectedVehicle?.id === vehicle.id;
                const loadPct = vehicle.capacity > 0 ? (vehicle.currentLoad / vehicle.capacity) * 100 : 0;
                const fuelDisplay = vehicle.type === 'ev' ? (vehicle.batteryLevel ?? 0) : vehicle.fuelLevel;

                return (
                  <motion.div
                    key={vehicle.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => setSelectedVehicle(vehicle)}
                    className={cn(
                      'relative cursor-pointer rounded-xl p-3.5 border transition-all duration-200',
                      isSelected
                        ? 'bg-emerald-500/[0.06] border-emerald-500/30 shadow-lg shadow-emerald-500/5'
                        : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1]'
                    )}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="vehicle-select"
                        className="absolute inset-0 rounded-xl border-2 border-emerald-400/40 pointer-events-none"
                      />
                    )}
                    <div className="flex items-start gap-3">
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center text-xl shrink-0"
                        style={{ backgroundColor: `${tc.color}15`, border: `1px solid ${tc.color}30` }}
                      >
                        {tc.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2 min-w-0">
                            <h3 className="text-sm font-semibold text-white truncate">{vehicle.name}</h3>
                            <span
                              className={cn(
                                'px-2 py-0.5 rounded-full text-[10px] font-medium shrink-0',
                                sc.bg
                              )}
                            >
                              {sc.pulse && (
                                <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-current mr-1">
                                  <span className="absolute inset-0 rounded-full bg-current animate-ping opacity-75" />
                                </span>
                              )}
                              {sc.label}
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-500 shrink-0 ml-2">{vehicle.id}</span>
                        </div>
                        <p className="text-xs text-gray-400 mb-1.5 truncate">
                          {vehicle.driver.name}
                        </p>
                        <StarRating rating={vehicle.driver.rating} />
                        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2">
                          <div>
                            <div className="flex items-center justify-between mb-0.5">
                              <span className="text-[10px] text-gray-500">
                                {vehicle.type === 'ev' ? 'Battery' : 'Fuel'}
                              </span>
                              <span className="text-[10px] text-gray-400">{fuelDisplay}%</span>
                            </div>
                            <div className="h-1.5 bg-gray-700/50 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full"
                                style={{
                                  background:
                                    fuelDisplay > 50
                                      ? 'linear-gradient(90deg, #10b981, #22c55e)'
                                      : fuelDisplay > 20
                                      ? 'linear-gradient(90deg, #f59e0b, #f97316)'
                                      : 'linear-gradient(90deg, #ef4444, #dc2626)',
                                }}
                                initial={{ width: 0 }}
                                animate={{ width: `${fuelDisplay}%` }}
                                transition={{ duration: 0.8 }}
                              />
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-0.5">
                              <span className="text-[10px] text-gray-500">Load</span>
                              <span className="text-[10px] text-gray-400">{loadPct.toFixed(0)}%</span>
                            </div>
                            <div className="h-1.5 bg-gray-700/50 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full"
                                style={{
                                  background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                                }}
                                initial={{ width: 0 }}
                                animate={{ width: `${loadPct}%` }}
                                transition={{ duration: 0.8 }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1">
                            <Gauge size={11} className="text-gray-500" />
                            <span className="text-[10px] text-gray-400">{vehicle.speed} km/h</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={11} className="text-gray-500" />
                            <span className="text-[10px] text-gray-400">
                              {vehicle.idleTime > 0 ? `${vehicle.idleTime}m idle` : 'Just now'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Panel - Vehicle Details (60%) */}
        <div className="w-full lg:w-[60%] flex flex-col overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
          <AnimatePresence mode="wait">
            {selectedVehicle ? (
              <motion.div
                key={selectedVehicle.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* 1. Vehicle Header */}
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-2xl p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                      style={{
                        backgroundColor: `${vehicleTypeConfig[selectedVehicle.type].color}15`,
                        border: `1px solid ${vehicleTypeConfig[selectedVehicle.type].color}30`,
                      }}
                    >
                      {vehicleTypeConfig[selectedVehicle.type].emoji}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-xl font-bold text-white">{selectedVehicle.name}</h2>
                        <span
                          className={cn(
                            'px-2.5 py-0.5 rounded-full text-[10px] font-medium',
                            vehicleTypeConfig[selectedVehicle.type].bg
                          )}
                          style={{ color: vehicleTypeConfig[selectedVehicle.type].color }}
                        >
                          {vehicleTypeConfig[selectedVehicle.type].label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-400">{selectedVehicle.id}</span>
                        <span
                          className={cn(
                            'px-2 py-0.5 rounded-full text-[10px] font-medium',
                            statusConfig[selectedVehicle.status].bg
                          )}
                        >
                          {statusConfig[selectedVehicle.status].label}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-5xl">{vehicleTypeConfig[selectedVehicle.type].emoji}</div>
                </div>

                {/* 2. Driver Profile Card */}
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Shield size={14} className="text-emerald-400" />
                    Driver Profile
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 border border-white/10 flex items-center justify-center text-2xl">
                        {selectedVehicle.driver.avatar}
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-white">{selectedVehicle.driver.name}</h4>
                        <StarRating rating={selectedVehicle.driver.rating} />
                        <p className="text-xs text-gray-400 mt-1">{selectedVehicle.driver.phone}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-sm text-emerald-400 hover:bg-emerald-500/20 transition-colors">
                        <Phone size={14} />
                        Call
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-xl text-sm text-blue-400 hover:bg-blue-500/20 transition-colors">
                        <MessageSquare size={14} />
                        Message
                      </button>
                    </div>
                  </div>
                </div>

                {/* 3. Live Status Grid (2x3) */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {/* Speed */}
                  <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Gauge size={14} className="text-blue-400" />
                      <span className="text-xs text-gray-400">Speed</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-2">{selectedVehicle.speed} <span className="text-sm font-normal text-gray-400">km/h</span></div>
                    <div className="relative h-2 bg-gray-700/50 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #3b82f6, #60a5fa)' }}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((selectedVehicle.speed / 60) * 100, 100)}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-[10px] text-gray-500">0</span>
                      <span className="text-[10px] text-gray-500">60 km/h</span>
                    </div>
                  </div>

                  {/* Fuel Level */}
                  <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Fuel size={14} className="text-amber-400" />
                      <span className="text-xs text-gray-400">Fuel Level</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-2">{selectedVehicle.fuelLevel} <span className="text-sm font-normal text-gray-400">%</span></div>
                    <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background:
                            selectedVehicle.fuelLevel > 50
                              ? 'linear-gradient(90deg, #10b981, #22c55e)'
                              : selectedVehicle.fuelLevel > 20
                              ? 'linear-gradient(90deg, #f59e0b, #f97316)'
                              : 'linear-gradient(90deg, #ef4444, #dc2626)',
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedVehicle.fuelLevel}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>

                  {/* Battery Level (if EV) */}
                  {selectedVehicle.type === 'ev' ? (
                    <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <BatteryCharging size={14} className="text-cyan-400" />
                        <span className="text-xs text-gray-400">Battery</span>
                      </div>
                      <div className="text-2xl font-bold text-white mb-2">
                        {selectedVehicle.batteryLevel ?? 0} <span className="text-sm font-normal text-gray-400">%</span>
                      </div>
                      <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: 'linear-gradient(90deg, #06b6d4, #22d3ee)' }}
                          initial={{ width: 0 }}
                          animate={{ width: `${selectedVehicle.batteryLevel ?? 0}%` }}
                          transition={{ duration: 1 }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap size={14} className="text-violet-400" />
                        <span className="text-xs text-gray-400">CO₂ Saved</span>
                      </div>
                      <div className="text-2xl font-bold text-white mb-2">
                        {selectedVehicle.co2Saved} <span className="text-sm font-normal text-gray-400">kg</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <Leaf size={10} className="text-emerald-400" />
                        <span className="text-[10px] text-emerald-400">Eco impact</span>
                      </div>
                    </div>
                  )}

                  {/* Current Load */}
                  <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <BarChart3 size={14} className="text-purple-400" />
                      <span className="text-xs text-gray-400">Current Load</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">
                      {((selectedVehicle.currentLoad / selectedVehicle.capacity) * 100).toFixed(0)} <span className="text-sm font-normal text-gray-400">%</span>
                    </div>
                    <p className="text-[10px] text-gray-500 mb-2">{selectedVehicle.currentLoad} / {selectedVehicle.capacity} tons</p>
                    <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #8b5cf6, #a78bfa)' }}
                        initial={{ width: 0 }}
                        animate={{ width: `${(selectedVehicle.currentLoad / selectedVehicle.capacity) * 100}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>

                  {/* Idle Time */}
                  <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock size={14} className="text-yellow-400" />
                      <span className="text-xs text-gray-400">Idle Time</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-2">
                      {selectedVehicle.idleTime} <span className="text-sm font-normal text-gray-400">min</span>
                    </div>
                    <span
                      className={cn(
                        'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium',
                        selectedVehicle.idleTime > 60
                          ? 'bg-red-500/10 text-red-400'
                          : selectedVehicle.idleTime > 15
                          ? 'bg-yellow-500/10 text-yellow-400'
                          : 'bg-emerald-500/10 text-emerald-400'
                      )}
                    >
                      {selectedVehicle.idleTime > 60 ? '⚠️ Long idle' : selectedVehicle.idleTime > 15 ? 'Idle' : 'Moving'}
                    </span>
                  </div>

                  {/* Route Progress */}
                  <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Route size={14} className="text-emerald-400" />
                      <span className="text-xs text-gray-400">Route Progress</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-2">
                      {selectedVehicle.route.length > 0
                        ? Math.round((selectedVehicle.completedPickups / (selectedVehicle.completedPickups + selectedVehicle.route.length)) * 100)
                        : 0} <span className="text-sm font-normal text-gray-400">%</span>
                    </div>
                    <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #10b981, #34d399)' }}
                        initial={{ width: 0 }}
                        animate={{
                          width: `${
                            selectedVehicle.route.length > 0
                              ? (selectedVehicle.completedPickups / (selectedVehicle.completedPickups + selectedVehicle.route.length)) * 100
                              : 0
                          }%`,
                        }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>
                </div>

                {/* 4. Route Card */}
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Navigation size={14} className="text-emerald-400" />
                    Current Route
                  </h3>
                  {selectedVehicle.route.length > 0 ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-white">
                            Route: {selectedVehicle.route.length} stops assigned
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            Pickups: {selectedVehicle.completedPickups} completed
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-emerald-400">
                            {selectedVehicle.totalDistance} km covered
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            ~{Math.max(1, selectedVehicle.route.length * 15)} min remaining
                          </p>
                        </div>
                      </div>
                      <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                          initial={{ width: 0 }}
                          animate={{
                            width: `${
                              (selectedVehicle.completedPickups /
                                (selectedVehicle.completedPickups + selectedVehicle.route.length)) *
                              100
                            }%`,
                          }}
                          transition={{ duration: 1.5, ease: 'easeOut' }}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        {selectedVehicle.route.map((r, i) => (
                          <div key={r} className="flex items-center gap-1">
                            <span
                              className={cn(
                                'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold',
                                i === 0
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                  : 'bg-gray-700/50 text-gray-400 border border-gray-600/30'
                              )}
                            >
                              {i + 1}
                            </span>
                            <span className="text-[10px] text-gray-500">{r}</span>
                            {i < selectedVehicle.route.length - 1 && (
                              <ChevronRight size={10} className="text-gray-600 mx-1" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 italic">No active route assigned</p>
                  )}
                </div>

                {/* 5. Vehicle Health Card */}
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Heart size={14} className="text-red-400" />
                    Vehicle Health
                  </h3>
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <CircularGauge
                        value={
                          selectedVehicle.status === 'maintenance'
                            ? 45
                            : selectedVehicle.fuelLevel > 60
                            ? 92
                            : selectedVehicle.fuelLevel > 30
                            ? 76
                            : 58
                        }
                        size={100}
                        strokeWidth={8}
                        color={
                          selectedVehicle.status === 'maintenance'
                            ? '#ef4444'
                            : selectedVehicle.fuelLevel > 60
                            ? '#10b981'
                            : selectedVehicle.fuelLevel > 30
                            ? '#f59e0b'
                            : '#f97316'
                        }
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">
                          {selectedVehicle.status === 'maintenance'
                            ? 45
                            : selectedVehicle.fuelLevel > 60
                            ? 92
                            : selectedVehicle.fuelLevel > 30
                            ? 76
                            : 58}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">Tire Pressure</span>
                        <span className={cn(
                          'text-xs font-medium',
                          selectedVehicle.status === 'maintenance' ? 'text-yellow-400' : 'text-emerald-400'
                        )}>
                          {selectedVehicle.status === 'maintenance' ? '⚠ Warning' : '✓ Normal'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">Engine Status</span>
                        <span className="text-xs font-medium text-emerald-400">
                          {selectedVehicle.speed > 0 ? '✓ Running' : '● Standby'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">Last Maintenance</span>
                        <span className="text-xs text-gray-300">Jul 18, 2026</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">Next Due</span>
                        <span className="text-xs text-gray-300">Aug 01, 2026</span>
                      </div>
                      {selectedVehicle.status === 'maintenance' && (
                        <div className="flex items-center gap-1.5 mt-1 px-2 py-1 bg-red-500/10 rounded-lg">
                          <AlertTriangle size={12} className="text-red-400" />
                          <span className="text-[10px] text-red-400 font-medium">Maintenance Required</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 6. Performance Metrics */}
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <TrendingUp size={14} className="text-blue-400" />
                    Performance Metrics
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      {
                        label: 'AI Route Score',
                        value: Math.round(85 + Math.random() * 12),
                        suffix: '/100',
                        color: '#10b981',
                      },
                      {
                        label: 'Fuel Efficiency',
                        value: selectedVehicle.fuelLevel,
                        suffix: '%',
                        color: '#f59e0b',
                      },
                      {
                        label: 'Capacity Utilization',
                        value: Math.round((selectedVehicle.currentLoad / selectedVehicle.capacity) * 100),
                        suffix: '%',
                        color: '#8b5cf6',
                      },
                      {
                        label: 'Driver Behavior',
                        value: Math.round(selectedVehicle.driver.rating * 18),
                        suffix: '/100',
                        color: '#3b82f6',
                      },
                      {
                        label: 'Trips Today',
                        value: selectedVehicle.completedPickups,
                        suffix: '',
                        color: '#06b6d4',
                      },
                      {
                        label: 'Distance Today',
                        value: selectedVehicle.totalDistance,
                        suffix: ' km',
                        color: '#ec4899',
                      },
                    ].map((m) => (
                      <div key={m.label} className="bg-white/[0.02] rounded-xl p-3 border border-white/[0.04]">
                        <p className="text-[10px] text-gray-500 mb-1">{m.label}</p>
                        <p className="text-lg font-bold text-white">
                          {m.value}<span className="text-xs font-normal text-gray-400">{m.suffix}</span>
                        </p>
                        <div className="h-1 bg-gray-700/50 rounded-full overflow-hidden mt-2">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: m.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(m.value, 100)}%` }}
                            transition={{ duration: 1 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 7. Mini Map */}
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <MapPin size={14} className="text-emerald-400" />
                    Live Position
                  </h3>
                  <div className="bg-[#0d1320] rounded-xl border border-white/[0.04] overflow-hidden h-[180px]">
                    <MiniMapSVG vehicle={selectedVehicle} />
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <Circle size={8} className="text-emerald-400 fill-emerald-400" />
                        <span className="text-[10px] text-gray-400">Current</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Circle size={8} className="text-gray-500 fill-gray-500" />
                        <span className="text-[10px] text-gray-400">Stops</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Circle size={8} className="text-red-400 fill-red-400" />
                        <span className="text-[10px] text-gray-400">Destination</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-500">
                      {selectedVehicle.location.lat.toFixed(4)}°N, {selectedVehicle.location.lng.toFixed(4)}°E
                    </span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 flex items-center justify-center"
              >
                <div className="text-center">
                  <Truck size={48} className="text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-500 text-sm">Select a vehicle to view details</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Action Bar */}
      {selectedVehicle && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-[#0d1320]/90 backdrop-blur-lg border-t border-white/[0.06] px-6 py-3 z-50"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: `${vehicleTypeConfig[selectedVehicle.type].color}15` }}>
                {vehicleTypeConfig[selectedVehicle.type].emoji}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{selectedVehicle.name}</p>
                <p className="text-[10px] text-gray-400">{selectedVehicle.id}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-sm text-emerald-400 hover:bg-emerald-500/20 transition-all font-medium">
                <Play size={14} />
                Dispatch
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-500/10 border border-blue-500/20 rounded-xl text-sm text-blue-400 hover:bg-blue-500/20 transition-all font-medium">
                <Route size={14} />
                Change Route
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400 hover:bg-red-500/20 transition-all font-medium">
                <Square size={14} />
                Emergency Stop
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-sm text-amber-400 hover:bg-amber-500/20 transition-all font-medium">
                <Wrench size={14} />
                Maintenance
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
