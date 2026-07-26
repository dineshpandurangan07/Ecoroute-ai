'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  reports,
  vehicles,
  notifications,
  leaderboard,
  weeklyWasteData,
  monthlyCollectionData,
  districtWasteData,
  overflowPredictions,
  weather,
  sustainability,
  fleetStats,
} from '@/lib/data';
import { cn, timeAgo, getStatusColor, getCategoryIcon, formatNumber, getRiskColor } from '@/lib/utils';

function useAnimatedNumber(target: number, duration = 1200, decimals = 0) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = 0;
    const startTime = Date.now();
    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      setValue(Number(current.toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, decimals]);
  return value;
}

function LiveDot() {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
    </span>
  );
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  return (
    <div className="h-8 w-20">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data.map((v) => ({ v }))}>
          <defs>
            <linearGradient id={`spark-${color}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.4} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#spark-${color})`}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function KPICard({
  title,
  value,
  suffix,
  trend,
  trendLabel,
  icon,
  color,
  sparkData,
  delay,
}: {
  title: string;
  value: number;
  suffix?: string;
  trend: number;
  trendLabel: string;
  icon: string;
  color: string;
  sparkData: number[];
  delay: number;
}) {
  const animatedValue = useAnimatedNumber(value);
  const isUp = trend >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card stat-card p-5 flex flex-col justify-between min-h-[160px] group cursor-default"
    >
      <div className="flex items-start justify-between">
        <span className="text-2xl">{icon}</span>
        <Sparkline data={sparkData} color={color} />
      </div>
      <div>
        <div className="text-sm text-gray-400 mb-1">{title}</div>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-bold tracking-tight" style={{ color }}>
            {typeof value === 'number' && value > 0 ? formatNumber(animatedValue) : value}
            {suffix && <span className="text-lg ml-0.5">{suffix}</span>}
          </span>
        </div>
        <div className="flex items-center gap-1 mt-1.5">
          <span
            className={cn(
              'text-xs font-semibold flex items-center gap-0.5',
              isUp ? 'text-green-400' : 'text-red-400'
            )}
          >
            {isUp ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
          <span className="text-xs text-gray-500">{trendLabel}</span>
        </div>
      </div>
    </motion.div>
  );
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload) return null;
  return (
    <div className="glass-card p-3 !rounded-lg text-xs border border-white/10">
      <p className="text-gray-400 mb-1.5 font-medium">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }} className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.color }} />
          {p.name}: <span className="font-semibold">{p.value}</span>
        </p>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeReports = reports.filter((r) => r.status !== 'resolved' && r.status !== 'collected');
  const activeVehicles = vehicles.filter((v) => v.status === 'active');
  const pendingReports = reports.filter((r) => r.status === 'pending');

  const kpiSparkData1 = [12, 15, 18, 14, 22, 20, 24];
  const kpiSparkData2 = [88, 90, 87, 92, 91, 93, 94];
  const kpiSparkData3 = [120, 135, 128, 145, 150, 142, 158];
  const kpiSparkData4 = [28, 32, 35, 30, 38, 42, 45];
  const kpiSparkData5 = [8, 9, 8, 10, 9, 11, 9];
  const kpiSparkData6 = [72, 75, 78, 80, 82, 85, 87];

  const recentReports = [...reports]
    .sort((a, b) => new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime())
    .slice(0, 8);

  const topLeaderboard = leaderboard.slice(0, 5);

  const quickActions = [
    { icon: '📋', label: 'Report Waste', color: '#00d4aa' },
    { icon: '🗺️', label: 'View Map', color: '#7c3aed' },
    { icon: '🚛', label: 'Fleet Tracking', color: '#06b6d4' },
    { icon: '🌿', label: 'Sustainability', color: '#10b981' },
  ];

  const pieData = [
    { name: 'Organic', value: 368, color: '#10b981' },
    { name: 'Plastic', value: 228, color: '#06b6d4' },
    { name: 'Hazardous', value: 57, color: '#ef4444' },
    { name: 'Mixed', value: 169, color: '#f59e0b' },
  ];

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8 space-y-6 bg-mesh">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-card p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-bold gradient-text">Smart City Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">
            EcoRoute AI — Intelligent Waste Management Platform
          </p>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span className="text-lg">📍</span>
            <span className="font-medium">Chennai</span>
          </div>
          <div className="h-5 w-px bg-white/10 hidden sm:block" />
          <div className="flex items-center gap-2">
            <LiveDot />
            <span className="text-xs font-medium text-green-400">LIVE</span>
          </div>
          <div className="h-5 w-px bg-white/10 hidden sm:block" />
          <div className="text-sm text-gray-400 font-mono min-w-[210px] text-right">
            {mounted && (
              <>
                {currentTime.toLocaleDateString('en-IN', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}{' '}
                {currentTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </>
            )}
          </div>
        </div>
      </motion.header>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPICard
          title="Active Reports"
          value={activeReports.length}
          trend={12.3}
          trendLabel="vs last week"
          icon="📋"
          color="#00d4aa"
          sparkData={kpiSparkData1}
          delay={0.1}
        />
        <KPICard
          title="Collection Efficiency"
          value={94}
          suffix="%"
          trend={3.2}
          trendLabel="this month"
          icon="⚡"
          color="#7c3aed"
          sparkData={kpiSparkData2}
          delay={0.15}
        />
        <KPICard
          title="Fuel Savings"
          value={158}
          suffix="L"
          trend={8.7}
          trendLabel="today"
          icon="⛽"
          color="#06b6d4"
          sparkData={kpiSparkData3}
          delay={0.2}
        />
        <KPICard
          title="CO₂ Reduction"
          value={45}
          suffix="kg"
          trend={11.5}
          trendLabel="today"
          icon="🌿"
          color="#10b981"
          sparkData={kpiSparkData4}
          delay={0.25}
        />
        <KPICard
          title="Active Vehicles"
          value={activeVehicles.length}
          trend={0}
          trendLabel="of 12 total"
          icon="🚛"
          color="#f59e0b"
          sparkData={kpiSparkData5}
          delay={0.3}
        />
        <KPICard
          title="Citizen Score"
          value={87}
          suffix="/100"
          trend={3.8}
          trendLabel="green score"
          icon="🏆"
          color="#ec4899"
          sparkData={kpiSparkData6}
          delay={0.35}
        />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Weekly Waste Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-card p-5 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold">Weekly Waste Trend</h3>
              <p className="text-xs text-gray-500">Tons collected per category</p>
            </div>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400" /> Organic</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-400" /> Plastic</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400" /> Hazardous</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400" /> Mixed</span>
            </div>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyWasteData}>
                <defs>
                  <linearGradient id="gOrganic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gPlastic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gHazardous" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gMixed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="organic" name="Organic" stroke="#10b981" strokeWidth={2} fill="url(#gOrganic)" dot={{ r: 3, strokeWidth: 2 }} />
                <Area type="monotone" dataKey="plastic" name="Plastic" stroke="#06b6d4" strokeWidth={2} fill="url(#gPlastic)" dot={{ r: 3, strokeWidth: 2 }} />
                <Area type="monotone" dataKey="hazardous" name="Hazardous" stroke="#ef4444" strokeWidth={2} fill="url(#gHazardous)" dot={{ r: 3, strokeWidth: 2 }} />
                <Area type="monotone" dataKey="mixed" name="Mixed" stroke="#f59e0b" strokeWidth={2} fill="url(#gMixed)" dot={{ r: 3, strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Waste Distribution Pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="glass-card p-5 flex flex-col"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">Waste Distribution</h3>
            <p className="text-xs text-gray-500">This week breakdown</p>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {pieData.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5 text-[11px]">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
                <span className="text-gray-400">{d.name}</span>
                <span className="font-semibold ml-auto">{d.value}t</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Collection Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="glass-card p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold">Collection Performance</h3>
            <p className="text-xs text-gray-500">Monthly collected vs target (tons)</p>
          </div>
          <div className="flex items-center gap-3 text-[10px]">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400" /> Collected</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-400" /> Target</span>
          </div>
        </div>
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyCollectionData} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="collected" name="Collected" fill="#00d4aa" radius={[4, 4, 0, 0]} maxBarSize={28} />
              <Bar dataKey="target" name="Target" fill="#7c3aed" radius={[4, 4, 0, 0]} maxBarSize={28} opacity={0.6} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Live Activity Feed */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="glass-card p-5 lg:col-span-1 flex flex-col"
        >
          <div className="flex items-center gap-2 mb-4">
            <LiveDot />
            <h3 className="text-base font-semibold">Live Activity</h3>
          </div>
          <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[420px] pr-1">
            {recentReports.map((report, i) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.05 }}
                className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/[0.03] transition-colors cursor-default"
              >
                <span className="text-lg shrink-0 mt-0.5">{getCategoryIcon(report.category)}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-medium text-gray-200 truncate">{report.title}</p>
                    <span
                      className={cn(
                        'text-[10px] px-1.5 py-0.5 rounded-full shrink-0 font-medium',
                        getStatusColor(report.status)
                      )}
                    >
                      {report.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-gray-500">{report.citizenName}</span>
                    <span className="text-[10px] text-gray-600">·</span>
                    <span className="text-[10px] text-gray-500">{timeAgo(report.reportedAt)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Overflow Predictions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="glass-card p-5 lg:col-span-1 flex flex-col"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">🤖</span>
            <h3 className="text-base font-semibold">AI Predictions</h3>
          </div>
          <div className="flex-1 overflow-y-auto space-y-3 max-h-[420px] pr-1">
            {overflowPredictions.map((pred, i) => {
              const riskColor = getRiskColor(pred.riskLevel);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.65 + i * 0.05 }}
                  className="p-3 rounded-xl border border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="text-xs font-medium text-gray-200 truncate">{pred.location}</p>
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider shrink-0"
                      style={{ color: riskColor, background: `${riskColor}15`, border: `1px solid ${riskColor}30` }}
                    >
                      {pred.riskLevel}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-2">
                    <span>Bin: {Math.round((pred.currentLevel / pred.binCapacity) * 100)}% full</span>
                    <span className="text-gray-600">·</span>
                    <span>{pred.currentLevel}/{pred.binCapacity}L</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pred.probability}%` }}
                      transition={{ duration: 1, delay: 0.8 + i * 0.05 }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${riskColor}cc, ${riskColor})`,
                        boxShadow: `0 0 8px ${riskColor}40`,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-[10px] text-gray-500">Overflow risk</span>
                    <span className="text-[10px] font-bold" style={{ color: riskColor }}>{pred.probability}%</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Weather & AQI */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="glass-card p-5 lg:col-span-1 flex flex-col"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">🌤️</span>
            <h3 className="text-base font-semibold">Weather & Air Quality</h3>
          </div>

          <div className="flex-1 flex flex-col gap-4">
            {/* Temperature */}
            <div className="flex items-center gap-4">
              <div className="text-5xl font-bold gradient-text">
                {weather.temp}°
              </div>
              <div>
                <p className="text-sm font-medium text-gray-200">{weather.condition}</p>
                <p className="text-xs text-gray-500 mt-0.5">Humidity: {weather.humidity}%</p>
                <p className="text-xs text-gray-500">Wind: {weather.wind} km/h</p>
              </div>
            </div>

            {/* AQI Gauge */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.04]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-400 font-medium">Air Quality Index</span>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{
                    color: weather.aqi > 150 ? '#ef4444' : weather.aqi > 100 ? '#f59e0b' : '#10b981',
                    background: `${weather.aqi > 150 ? '#ef4444' : weather.aqi > 100 ? '#f59e0b' : '#10b981'}15`,
                  }}
                >
                  {weather.aqi > 150 ? 'Unhealthy' : weather.aqi > 100 ? 'Moderate' : 'Good'}
                </span>
              </div>
              <div className="w-full h-3 rounded-full overflow-hidden bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(weather.aqi / 300) * 100}%` }}
                  transition={{ duration: 1.2, delay: 0.8 }}
                  className="h-full rounded-full"
                  style={{
                    background: weather.aqi > 150
                      ? 'linear-gradient(90deg, #f59e0b, #ef4444)'
                      : weather.aqi > 100
                        ? 'linear-gradient(90deg, #10b981, #f59e0b)'
                        : 'linear-gradient(90deg, #00d4aa, #10b981)',
                  }}
                />
              </div>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-[10px] text-gray-500">0</span>
                <span className="text-lg font-bold" style={{ color: weather.aqi > 150 ? '#ef4444' : weather.aqi > 100 ? '#f59e0b' : '#10b981' }}>
                  {weather.aqi}
                </span>
                <span className="text-[10px] text-gray-500">300</span>
              </div>
            </div>

            {/* CO2 */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.04]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400 font-medium">CO₂ Level</p>
                  <p className="text-2xl font-bold text-emerald-400 mt-1">
                    {weather.co2} <span className="text-xs font-normal text-gray-500">ppm</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 font-medium">Impact Score</p>
                  <p className="text-2xl font-bold text-purple-400 mt-1">{sustainability.greenScore}</p>
                </div>
              </div>
            </div>

            {/* Sustainability Stats */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Trees Saved', value: sustainability.treesSaved.toLocaleString(), icon: '🌳' },
                { label: 'Plastic Recycled', value: `${(sustainability.plasticRecycled / 1000).toFixed(1)}K kg`, icon: '♻️' },
                { label: 'Energy Saved', value: `${(sustainability.energySaved / 1000).toFixed(1)}K kWh`, icon: '⚡' },
                { label: 'Water Protected', value: `${(sustainability.waterProtected / 1000).toFixed(0)}K L`, icon: '💧' },
              ].map((s) => (
                <div key={s.label} className="p-2.5 rounded-lg bg-white/[0.02] text-center">
                  <span className="text-base">{s.icon}</span>
                  <p className="text-xs font-bold text-gray-200 mt-0.5">{s.value}</p>
                  <p className="text-[10px] text-gray-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* District Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="glass-card p-5"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">District Performance</h3>
            <p className="text-xs text-gray-500">Recycling efficiency by district</p>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtWasteData} layout="vertical" barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis
                  dataKey="name"
                  type="category"
                  tick={{ fill: '#9ca3af', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  width={110}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="recycled" name="Recycled" fill="#00d4aa" radius={[0, 4, 4, 0]} />
                <Bar dataKey="waste" name="Total Waste" fill="#7c3aed" radius={[0, 4, 4, 0]} opacity={0.35} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Top Citizens Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.75 }}
          className="glass-card p-5 flex flex-col"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold">Top Citizens</h3>
              <p className="text-xs text-gray-500">Eco warriors leaderboard</p>
            </div>
            <span className="text-lg">🏅</span>
          </div>
          <div className="flex-1 space-y-3">
            {topLeaderboard.map((citizen, i) => (
              <motion.div
                key={citizen.rank}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.08 }}
                className={cn(
                  'flex items-center gap-3 p-3 rounded-xl transition-colors',
                  i === 0 && 'bg-gradient-to-r from-yellow-500/[0.08] to-transparent border border-yellow-500/10',
                  i === 1 && 'bg-gradient-to-r from-gray-300/[0.06] to-transparent border border-gray-400/10',
                  i === 2 && 'bg-gradient-to-r from-orange-500/[0.06] to-transparent border border-orange-400/10',
                  i > 2 && 'bg-white/[0.02] border border-white/[0.04]'
                )}
              >
                <div className="text-2xl shrink-0">{citizen.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white/80">#{citizen.rank}</span>
                    <span className="text-sm font-semibold text-gray-200 truncate">{citizen.name}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-[10px] text-gray-500">
                      {citizen.badges.slice(0, 2).join(' · ')}
                    </span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-amber-400">🪙 {citizen.ecoCoins.toLocaleString()}</p>
                  <p className="text-[10px] text-gray-500">eco coins</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions + Fleet Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="glass-card p-5 flex flex-col"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">Quick Actions</h3>
            <p className="text-xs text-gray-500">Frequently used tools</p>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-5">
            {quickActions.map((action, i) => (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.85 + i * 0.05 }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] transition-all cursor-pointer"
              >
                <span className="text-2xl">{action.icon}</span>
                <span className="text-xs font-medium text-gray-300">{action.label}</span>
                <span className="w-full h-0.5 rounded-full mt-1" style={{ background: `${action.color}30` }}>
                  <span className="block h-full rounded-full" style={{ background: action.color, width: '60%' }} />
                </span>
              </motion.button>
            ))}
          </div>

          {/* Fleet Summary */}
          <div>
            <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <span>🚛</span> Fleet Summary
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Active', value: fleetStats.activeVehicles, color: '#10b981' },
                { label: 'Total Trips', value: fleetStats.totalTrips, color: '#06b6d4' },
                { label: 'Distance', value: `${fleetStats.totalDistance} km`, color: '#f59e0b' },
                { label: 'CO₂ Saved', value: `${fleetStats.co2Saved} kg`, color: '#00d4aa' },
              ].map((stat) => (
                <div key={stat.label} className="p-2.5 rounded-lg bg-white/[0.02] text-center">
                  <p className="text-lg font-bold" style={{ color: stat.color }}>{stat.value}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Alerts */}
          <div className="mt-4 p-3 rounded-xl bg-red-500/[0.06] border border-red-500/10">
            <div className="flex items-center gap-2">
              <span className="text-sm">⚠️</span>
              <span className="text-xs font-semibold text-red-400">{pendingReports.length} Pending Alerts</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-1">
              {pendingReports.length} reports awaiting assignment. Highest priority:{' '}
              <span className="text-red-300 font-medium">{pendingReports.find((r) => r.severity === 'critical')?.title?.substring(0, 30) || 'None'}...</span>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="text-center py-4 text-xs text-gray-600"
      >
        <p>EcoRoute AI v2.0 — Smart Waste Management for Chennai · Powered by AI & IoT</p>
      </motion.footer>
    </div>
  );
}
