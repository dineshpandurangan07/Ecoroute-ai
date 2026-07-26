'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import {
  Brain,
  Calendar,
  ChevronDown,
  AlertTriangle,
  Truck,
  TrendingUp,
  TrendingDown,
  Zap,
  Clock,
  Target,
  BarChart3,
  Sparkles,
  ArrowRight,
  Shield,
  Activity,
  CloudRain,
  Sun,
  Snowflake,
  PartyPopper,
} from 'lucide-react';
import {
  overflowPredictions,
  weeklyWasteData,
  monthlyCollectionData,
  hourlyReportData,
} from '@/lib/data';
import { cn, getRiskColor } from '@/lib/utils';

type TabId = 'overflow' | 'waste' | 'seasonal' | 'vehicle' | 'insights';

const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'overflow', label: 'Overflow', icon: <AlertTriangle className="w-4 h-4" /> },
  { id: 'waste', label: 'Waste Trends', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'seasonal', label: 'Seasonal', icon: <CloudRain className="w-4 h-4" /> },
  { id: 'vehicle', label: 'Vehicle Demand', icon: <Truck className="w-4 h-4" /> },
  { id: 'insights', label: 'AI Insights', icon: <Sparkles className="w-4 h-4" /> },
];

const wasteCategoryPieData = [
  { name: 'Organic', value: 368, color: '#10b981' },
  { name: 'Plastic', value: 228, color: '#06b6d4' },
  { name: 'Hazardous', value: 57, color: '#ef4444' },
  { name: 'Mixed', value: 169, color: '#f59e0b' },
  { name: 'E-Waste', value: 43, color: '#8b5cf6' },
  { name: 'Medical', value: 35, color: '#ec4899' },
];

const seasonalRadarData = [
  { season: 'Monsoon', organic: 65, plastic: 45, hazardous: 70, mixed: 55 },
  { season: 'Summer', organic: 85, plastic: 75, hazardous: 50, mixed: 70 },
  { season: 'Winter', organic: 50, plastic: 60, hazardous: 40, mixed: 45 },
  { season: 'Festival', organic: 95, plastic: 85, hazardous: 55, mixed: 90 },
];

const festivalImpactData = [
  { name: 'Diwali', impact: 120, icon: '🪔', color: '#f59e0b', description: 'Massive organic & mixed waste surge' },
  { name: 'Pongal', impact: 80, icon: '🌾', color: '#10b981', description: 'Sugarcane, banana leaf, and clay pot waste' },
  { name: 'Christmas', impact: 60, icon: '🎄', color: '#ef4444', description: 'Gift wrapping, decorations, food waste' },
  { name: 'Eid', impact: 45, icon: '🌙', color: '#8b5cf6', description: 'Food waste and sacrificial material' },
];

const vehicleDemandData = [
  { day: 'Mon', required: 14, available: 12, surplus: -2 },
  { day: 'Tue', required: 12, available: 12, surplus: 0 },
  { day: 'Wed', required: 11, available: 12, surplus: 1 },
  { day: 'Thu', required: 13, available: 12, surplus: -1 },
  { day: 'Fri', required: 15, available: 12, surplus: -3 },
  { day: 'Sat', required: 16, available: 12, surplus: -4 },
  { day: 'Sun', required: 13, available: 12, surplus: -1 },
];

const fleetUtilizationData = [
  { hour: '06:00', utilization: 45, capacity: 90 },
  { hour: '07:00', utilization: 62, capacity: 90 },
  { hour: '08:00', utilization: 78, capacity: 90 },
  { hour: '09:00', utilization: 85, capacity: 90 },
  { hour: '10:00', utilization: 88, capacity: 90 },
  { hour: '11:00', utilization: 82, capacity: 90 },
  { hour: '12:00', utilization: 70, capacity: 90 },
  { hour: '13:00', utilization: 55, capacity: 90 },
  { hour: '14:00', utilization: 48, capacity: 90 },
  { hour: '15:00', utilization: 60, capacity: 90 },
  { hour: '16:00', utilization: 72, capacity: 90 },
  { hour: '17:00', utilization: 80, capacity: 90 },
  { hour: '18:00', utilization: 86, capacity: 90 },
  { hour: '19:00', utilization: 75, capacity: 90 },
  { hour: '20:00', utilization: 58, capacity: 90 },
  { hour: '21:00', utilization: 40, capacity: 90 },
];

const peakHourData = [
  { hour: '6AM', reports: 8, collections: 5 },
  { hour: '7AM', reports: 18, collections: 12 },
  { hour: '8AM', reports: 35, collections: 22 },
  { hour: '9AM', reports: 32, collections: 28 },
  { hour: '10AM', reports: 25, collections: 30 },
  { hour: '11AM', reports: 22, collections: 25 },
  { hour: '12PM', reports: 20, collections: 18 },
  { hour: '1PM', reports: 15, collections: 12 },
  { hour: '2PM', reports: 12, collections: 10 },
  { hour: '3PM', reports: 18, collections: 14 },
  { hour: '4PM', reports: 22, collections: 20 },
  { hour: '5PM', reports: 30, collections: 24 },
  { hour: '6PM', reports: 38, collections: 30 },
  { hour: '7PM', reports: 34, collections: 28 },
  { hour: '8PM', reports: 26, collections: 20 },
  { hour: '9PM', reports: 18, collections: 12 },
];

const seasonalImpactData = [
  { month: 'Jan', rainfall: 20, waste: 85 },
  { month: 'Feb', rainfall: 15, waste: 80 },
  { month: 'Mar', rainfall: 25, waste: 82 },
  { month: 'Apr', rainfall: 40, waste: 78 },
  { month: 'May', rainfall: 55, waste: 75 },
  { month: 'Jun', rainfall: 80, waste: 70 },
  { month: 'Jul', rainfall: 95, waste: 65 },
  { month: 'Aug', rainfall: 90, waste: 68 },
  { month: 'Sep', rainfall: 75, waste: 72 },
  { month: 'Oct', rainfall: 60, waste: 88 },
  { month: 'Nov', rainfall: 110, waste: 60 },
  { month: 'Dec', rainfall: 50, waste: 90 },
];

const touristSeasonData = [
  { month: 'Jan', tourists: 120, waste: 78 },
  { month: 'Feb', tourists: 110, waste: 72 },
  { month: 'Mar', tourists: 130, waste: 82 },
  { month: 'Apr', tourists: 100, waste: 68 },
  { month: 'May', tourists: 80, waste: 55 },
  { month: 'Jun', tourists: 60, waste: 42 },
  { month: 'Jul', tourists: 70, waste: 48 },
  { month: 'Aug', tourists: 75, waste: 52 },
  { month: 'Sep', tourists: 90, waste: 60 },
  { month: 'Oct', tourists: 140, waste: 88 },
  { month: 'Nov', tourists: 160, waste: 95 },
  { month: 'Dec', tourists: 180, waste: 105 },
];

const aiInsights = [
  {
    id: 1,
    title: 'Waste generation in T.Nagar expected to increase 25% next week due to festival',
    confidence: 94,
    impact: 'high',
    category: 'trend',
    icon: <TrendingUp className="w-5 h-5" />,
    color: '#f59e0b',
    details: 'Based on historical festival patterns and current sensor data',
  },
  {
    id: 2,
    title: 'Route optimization can reduce fuel consumption by 18% in Velachery zone',
    confidence: 87,
    impact: 'medium',
    category: 'optimization',
    icon: <Zap className="w-5 h-5" />,
    color: '#10b981',
    details: 'Neural network analysis of traffic patterns and collection routes',
  },
  {
    id: 3,
    title: 'Recycling rate improved 12% in Anna Nagar - continue current strategy',
    confidence: 91,
    impact: 'positive',
    category: 'performance',
    icon: <TrendingUp className="w-5 h-5" />,
    color: '#06b6d4',
    details: 'ML model confirms sustained improvement in waste segregation',
  },
  {
    id: 4,
    title: 'Medical waste collection needs additional vehicle for Chromepet area',
    confidence: 89,
    impact: 'critical',
    category: 'resource',
    icon: <Truck className="w-5 h-5" />,
    color: '#ef4444',
    details: 'Predictive model detects capacity shortfall in medical waste route',
  },
  {
    id: 5,
    title: 'Recommend deploying 2 extra vehicles on Monday for post-weekend surge',
    confidence: 82,
    impact: 'medium',
    category: 'planning',
    icon: <Calendar className="w-5 h-5" />,
    color: '#8b5cf6',
    details: 'Time-series forecast based on 6 months of weekend-weekday patterns',
  },
];

const overflowExtendedData = overflowPredictions.map((p, i) => ({
  ...p,
  confidence: 85 + Math.floor(Math.random() * 14),
  predictedTime: ['2h 15m', '3h 30m', '4h 00m', '5h 45m', '1h 30m', '6h 20m', '3h 10m', '7h 00m'][i] || '4h 30m',
}));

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

function RiskBadge({ level }: { level: string }) {
  const colors: Record<string, string> = {
    low: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    high: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
    critical: 'text-red-400 bg-red-400/10 border-red-400/20',
  };
  return (
    <span className={cn('text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider', colors[level] || colors.low)}>
      {level}
    </span>
  );
}

function ImpactBadge({ impact }: { impact: string }) {
  const colors: Record<string, string> = {
    low: 'text-blue-400 bg-blue-400/10',
    medium: 'text-yellow-400 bg-yellow-400/10',
    high: 'text-orange-400 bg-orange-400/10',
    critical: 'text-red-400 bg-red-400/10',
    positive: 'text-green-400 bg-green-400/10',
  };
  return (
    <span className={cn('text-[10px] px-2 py-0.5 rounded-full font-semibold', colors[impact] || colors.low)}>
      {impact.charAt(0).toUpperCase() + impact.slice(1)} Impact
    </span>
  );
}

export default function PredictiveAnalytics() {
  const [activeTab, setActiveTab] = useState<TabId>('overflow');
  const [dateRange, setDateRange] = useState('This Week');
  const [showDateDropdown, setShowDateDropdown] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateRanges = ['Today', 'This Week', 'This Month', 'Last 3 Months', 'Custom'];

  const binsAtRisk = overflowExtendedData.filter((p) => p.riskLevel === 'high' || p.riskLevel === 'critical').length;
  const dispatchedToday = 18;
  const preventedToday = 7;

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8 space-y-6 bg-mesh">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-card p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500/20 to-green-500/20 border border-purple-500/10">
            <Brain className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold gradient-text">Predictive Analytics</h1>
            <p className="text-gray-400 text-sm mt-1">AI-powered waste management forecasting</p>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-gradient-to-r from-purple-500/15 to-green-500/15 text-green-400 border border-green-500/10">
            <Sparkles className="w-3.5 h-3.5" />
            Powered by AI/ML Models
          </span>
          <div className="relative">
            <button
              onClick={() => setShowDateDropdown(!showDateDropdown)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-gray-300 border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
            >
              <Calendar className="w-4 h-4 text-gray-400" />
              {dateRange}
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>
            <AnimatePresence>
              {showDateDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute right-0 mt-2 w-44 glass-card border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden"
                >
                  {dateRanges.map((range) => (
                    <button
                      key={range}
                      onClick={() => { setDateRange(range); setShowDateDropdown(false); }}
                      className={cn(
                        'w-full text-left px-4 py-2.5 text-sm transition-colors',
                        dateRange === range ? 'bg-green-500/10 text-green-400' : 'text-gray-300 hover:bg-white/[0.05]'
                      )}
                    >
                      {range}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="text-sm text-gray-400 font-mono">
            {currentTime.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
          </div>
        </div>
      </motion.header>

      {/* Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="glass-card p-1.5 flex flex-wrap gap-1"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
              activeTab === tab.id
                ? 'bg-gradient-to-r from-green-500/20 to-purple-500/20 text-white border border-green-500/15 shadow-lg shadow-green-500/5'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.03]'
            )}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </motion.div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {/* ── OVERFLOW PREDICTION ─────────────────────────── */}
        {activeTab === 'overflow' && (
          <motion.div
            key="overflow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            {/* Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Bins at Risk', value: binsAtRisk, color: '#ef4444', icon: <AlertTriangle className="w-5 h-5" /> },
                { label: 'Dispatched Today', value: dispatchedToday, color: '#10b981', icon: <Truck className="w-5 h-5" /> },
                { label: 'Overflow Prevented', value: preventedToday, color: '#8b5cf6', icon: <Shield className="w-5 h-5" /> },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="glass-card p-4 flex items-center gap-4"
                >
                  <div className="p-2.5 rounded-xl" style={{ background: `${stat.color}15` }}>
                    <span style={{ color: stat.color }}>{stat.icon}</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">{stat.label}</p>
                    <p className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Section Title */}
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-400" />
              <h2 className="text-lg font-semibold">Overflow Probability Forecast</h2>
            </div>

            {/* Prediction Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {overflowExtendedData.map((pred, i) => {
                const riskColor = getRiskColor(pred.riskLevel);
                const fillPercent = Math.round((pred.currentLevel / pred.binCapacity) * 100);
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.06 }}
                    className="glass-card p-4 hover:bg-white/[0.04] transition-colors group"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <p className="text-sm font-semibold text-gray-200">{pred.location}</p>
                      <RiskBadge level={pred.riskLevel} />
                    </div>

                    {/* Probability Bar */}
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] text-gray-500">Overflow Probability</span>
                        <span className="text-sm font-bold" style={{ color: riskColor }}>{pred.probability}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pred.probability}%` }}
                          transition={{ duration: 1, delay: 0.3 + i * 0.06 }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${riskColor}99, ${riskColor})`,
                            boxShadow: `0 0 10px ${riskColor}40`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Bin Level */}
                    <div className="flex items-center justify-between text-[11px] text-gray-400 mb-2">
                      <span>Bin Level: <span className="text-gray-300 font-medium">{pred.currentLevel}L / {pred.binCapacity}L</span></span>
                      <span className="font-medium" style={{ color: fillPercent > 90 ? '#ef4444' : fillPercent > 70 ? '#f59e0b' : '#10b981' }}>
                        {fillPercent}% full
                      </span>
                    </div>

                    {/* Details Row */}
                    <div className="flex items-center gap-3 text-[11px] text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        <span className="text-green-400 font-medium">{pred.confidence}% confidence</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>ETA: <span className="text-gray-300">{pred.predictedTime}</span></span>
                      </span>
                    </div>

                    {/* Dispatch Button for high/critical */}
                    {(pred.riskLevel === 'high' || pred.riskLevel === 'critical') && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-orange-500/20 to-red-500/20 text-orange-400 border border-orange-500/15 hover:from-orange-500/30 hover:to-red-500/30 transition-all flex items-center justify-center gap-2"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        Dispatch Now
                        <ArrowRight className="w-3.5 h-3.5" />
                      </motion.button>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ── WASTE TRENDS ───────────────────────────────── */}
        {activeTab === 'waste' && (
          <motion.div
            key="waste"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            {/* Weekly Waste Trend Line Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-semibold">Waste Generation Trends</h3>
                  <p className="text-xs text-gray-500">Weekly breakdown by waste category (tons)</p>
                </div>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400" /> Organic</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-400" /> Plastic</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400" /> Hazardous</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400" /> Mixed</span>
                </div>
              </div>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyWasteData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="organic" name="Organic" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4, strokeWidth: 2, fill: '#0a0a0f' }} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="plastic" name="Plastic" stroke="#06b6d4" strokeWidth={2.5} dot={{ r: 4, strokeWidth: 2, fill: '#0a0a0f' }} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="hazardous" name="Hazardous" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 4, strokeWidth: 2, fill: '#0a0a0f' }} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="mixed" name="Mixed" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4, strokeWidth: 2, fill: '#0a0a0f' }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Hourly Report Distribution */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-5"
              >
                <div className="mb-4">
                  <h3 className="text-base font-semibold">Hourly Report Distribution</h3>
                  <p className="text-xs text-gray-500">Reports received per hour over 24h</p>
                </div>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={hourlyReportData}>
                      <defs>
                        <linearGradient id="gHourly" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.35} />
                          <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="hour" tick={{ fill: '#6b7280', fontSize: 9 }} axisLine={false} tickLine={false} interval={2} />
                      <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="reports" name="Reports" stroke="#8b5cf6" strokeWidth={2} fill="url(#gHourly)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Monthly Collection Performance */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="glass-card p-5"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold">Monthly Collection Performance</h3>
                    <p className="text-xs text-gray-500">Collected vs Target (tons)</p>
                  </div>
                  <div className="flex items-center gap-3 text-[10px]">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400" /> Collected</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-400" /> Target</span>
                  </div>
                </div>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyCollectionData} barGap={2}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="collected" name="Collected" fill="#00d4aa" radius={[4, 4, 0, 0]} maxBarSize={24} />
                      <Bar dataKey="target" name="Target" fill="#7c3aed" radius={[4, 4, 0, 0]} maxBarSize={24} opacity={0.6} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </div>

            {/* Waste Category Distribution Pie */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-5"
            >
              <div className="mb-4">
                <h3 className="text-base font-semibold">Waste Category Distribution</h3>
                <p className="text-xs text-gray-500">Overall waste composition by type</p>
              </div>
              <div className="flex flex-col lg:flex-row items-center gap-6">
                <div className="h-[280px] flex-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={wasteCategoryPieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={110}
                        paddingAngle={3}
                        dataKey="value"
                        strokeWidth={0}
                      >
                        {wasteCategoryPieData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-3">
                  {wasteCategoryPieData.map((d) => (
                    <div key={d.name} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ background: d.color }} />
                      <div>
                        <p className="text-sm font-medium text-gray-200">{d.name}</p>
                        <p className="text-xs text-gray-500">{d.value} tons</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* ── SEASONAL ANALYSIS ──────────────────────────── */}
        {activeTab === 'seasonal' && (
          <motion.div
            key="seasonal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Seasonal Radar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card p-5"
              >
                <div className="mb-4">
                  <h3 className="text-base font-semibold">Seasonal Waste Patterns</h3>
                  <p className="text-xs text-gray-500">Waste generation intensity by season</p>
                </div>
                <div className="h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={seasonalRadarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.08)" />
                      <PolarAngleAxis dataKey="season" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                      <PolarRadiusAxis tick={{ fill: '#6b7280', fontSize: 10 }} domain={[0, 100]} />
                      <Radar name="Organic" dataKey="organic" stroke="#10b981" fill="#10b981" fillOpacity={0.15} strokeWidth={2} />
                      <Radar name="Plastic" dataKey="plastic" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.1} strokeWidth={2} />
                      <Radar name="Hazardous" dataKey="hazardous" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} strokeWidth={2} />
                      <Radar name="Mixed" dataKey="mixed" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} strokeWidth={2} />
                      <Tooltip content={<CustomTooltip />} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Festival Impact Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="glass-card p-5"
              >
                <div className="mb-4">
                  <h3 className="text-base font-semibold">Festival Impact Cards</h3>
                  <p className="text-xs text-gray-500">Predicted waste surge during major festivals</p>
                </div>
                <div className="space-y-3">
                  {festivalImpactData.map((festival, i) => (
                    <motion.div
                      key={festival.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.08 }}
                      className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{festival.icon}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-gray-200">{festival.name}</p>
                            <span className="text-lg font-bold" style={{ color: festival.color }}>
                              +{festival.impact}%
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-500 mt-0.5">{festival.description}</p>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(festival.impact, 100)}%` }}
                          transition={{ duration: 1, delay: 0.4 + i * 0.1 }}
                          className="h-full rounded-full"
                          style={{ background: `linear-gradient(90deg, ${festival.color}66, ${festival.color})` }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Rain Impact Analysis */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="glass-card p-5"
              >
                <div className="mb-4">
                  <h3 className="text-base font-semibold">Rain Impact Analysis</h3>
                  <p className="text-xs text-gray-500">Rainfall vs waste collection efficiency</p>
                </div>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={seasonalImpactData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Line type="monotone" dataKey="rainfall" name="Rainfall (mm)" stroke="#06b6d4" strokeWidth={2} dot={{ r: 3, fill: '#0a0a0f' }} />
                      <Line type="monotone" dataKey="waste" name="Waste Index" stroke="#10b981" strokeWidth={2} dot={{ r: 3, fill: '#0a0a0f' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Tourist Season Effect */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card p-5"
              >
                <div className="mb-4">
                  <h3 className="text-base font-semibold">Tourist Season Effect</h3>
                  <p className="text-xs text-gray-500">Tourist footfall vs waste generation</p>
                </div>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={touristSeasonData}>
                      <defs>
                        <linearGradient id="gTourists" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="gTouristWaste" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.25} />
                          <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="tourists" name="Tourists (K)" stroke="#8b5cf6" strokeWidth={2} fill="url(#gTourists)" dot={{ r: 3, fill: '#0a0a0f' }} />
                      <Area type="monotone" dataKey="waste" name="Waste Index" stroke="#f59e0b" strokeWidth={2} fill="url(#gTouristWaste)" dot={{ r: 3, fill: '#0a0a0f' }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* ── VEHICLE DEMAND ─────────────────────────────── */}
        {activeTab === 'vehicle' && (
          <motion.div
            key="vehicle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            {/* Vehicle Requirement Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {vehicleDemandData.map((d, i) => (
                <motion.div
                  key={d.day}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className={cn(
                    'glass-card p-4 text-center',
                    d.surplus < 0 && 'border-red-500/20 bg-red-500/[0.03]'
                  )}
                >
                  <p className="text-sm font-semibold text-gray-200 mb-2">{d.day}</p>
                  <p className="text-2xl font-bold text-purple-400">{d.required}</p>
                  <p className="text-[10px] text-gray-500 mt-1">vehicles needed</p>
                  {d.surplus < 0 && (
                    <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-red-400/10 text-red-400 font-semibold">
                      Shortfall: {Math.abs(d.surplus)}
                    </span>
                  )}
                  {d.surplus >= 0 && (
                    <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-green-400/10 text-green-400 font-semibold">
                      Surplus: {d.surplus}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Required Vehicles Bar Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-5"
              >
                <div className="mb-4">
                  <h3 className="text-base font-semibold">Required Vehicles by Day</h3>
                  <p className="text-xs text-gray-500">Predicted demand vs available fleet (next 7 days)</p>
                </div>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={vehicleDemandData} barGap={2}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="required" name="Required" radius={[4, 4, 0, 0]} maxBarSize={28}>
                        {vehicleDemandData.map((d, i) => (
                          <Cell key={i} fill={d.surplus < 0 ? '#ef4444' : '#8b5cf6'} />
                        ))}
                      </Bar>
                      <Bar dataKey="available" name="Available" fill="#374151" radius={[4, 4, 0, 0]} maxBarSize={28} opacity={0.5} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Fleet Utilization Forecast */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="glass-card p-5"
              >
                <div className="mb-4">
                  <h3 className="text-base font-semibold">Fleet Utilization Forecast</h3>
                  <p className="text-xs text-gray-500">Hourly utilization vs capacity threshold</p>
                </div>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={fleetUtilizationData}>
                      <defs>
                        <linearGradient id="gUtil" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="hour" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="capacity" name="Capacity Limit" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="6 3" fill="none" />
                      <Area type="monotone" dataKey="utilization" name="Utilization %" stroke="#10b981" strokeWidth={2.5} fill="url(#gUtil)" dot={{ r: 3, fill: '#0a0a0f' }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </div>

            {/* Peak Hour Analysis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-semibold">Peak Hour Analysis</h3>
                  <p className="text-xs text-gray-500">Reports generated vs collections completed per hour</p>
                </div>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-400" /> Reports</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400" /> Collections</span>
                </div>
              </div>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={peakHourData} barGap={1}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="hour" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="reports" name="Reports" fill="#8b5cf6" radius={[3, 3, 0, 0]} maxBarSize={20} opacity={0.8} />
                    <Bar dataKey="collections" name="Collections" fill="#10b981" radius={[3, 3, 0, 0]} maxBarSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* ── AI INSIGHTS ────────────────────────────────── */}
        {activeTab === 'insights' && (
          <motion.div
            key="insights"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            {/* AI Engine Status */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Activity className="w-5 h-5 text-green-400" />
                  <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-200">AI Engine Active</p>
                  <p className="text-[11px] text-gray-500">Models trained on 2.4M data points · Last updated 2h ago</p>
                </div>
              </div>
              <div className="flex items-center gap-4 sm:ml-auto text-[11px]">
                <span className="text-gray-400">Accuracy: <span className="text-green-400 font-semibold">96.8%</span></span>
                <span className="text-gray-400">Latency: <span className="text-blue-400 font-semibold">12ms</span></span>
                <span className="text-gray-400">Insights: <span className="text-purple-400 font-semibold">{aiInsights.length} new</span></span>
              </div>
            </motion.div>

            {/* Insight Cards */}
            <div className="space-y-4">
              {aiInsights.map((insight, i) => (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="glass-card p-5 hover:bg-white/[0.04] transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="p-3 rounded-xl shrink-0 mt-0.5"
                      style={{ background: `${insight.color}15`, border: `1px solid ${insight.color}20` }}
                    >
                      <span style={{ color: insight.color }}>{insight.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-200 leading-relaxed">{insight.title}</p>
                      <p className="text-[11px] text-gray-500 mt-1">{insight.details}</p>
                      <div className="flex items-center gap-3 mt-3">
                        <ImpactBadge impact={insight.impact} />
                        <span className="flex items-center gap-1 text-[11px] text-gray-500">
                          <Sparkles className="w-3 h-3" />
                          Confidence: <span className="text-green-400 font-semibold">{insight.confidence}%</span>
                        </span>
                      </div>
                      {/* Confidence Bar */}
                      <div className="mt-3 flex items-center gap-2">
                        <span className="text-[10px] text-gray-600 w-16">AI Score</span>
                        <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden max-w-[200px]">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${insight.confidence}%` }}
                            transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                            className="h-full rounded-full"
                            style={{
                              background: `linear-gradient(90deg, ${insight.color}80, ${insight.color})`,
                            }}
                          />
                        </div>
                        <span className="text-[10px] font-bold" style={{ color: insight.color }}>{insight.confidence}%</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Model Performance Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="glass-card p-5"
            >
              <div className="mb-4">
                <h3 className="text-base font-semibold">Model Performance Summary</h3>
                <p className="text-xs text-gray-500">Key metrics from deployed AI/ML models</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Overflow Prediction', value: '94.2%', change: '+2.1%', icon: <AlertTriangle className="w-4 h-4" />, color: '#ef4444' },
                  { label: 'Waste Classification', value: '96.8%', change: '+2.6%', icon: <Target className="w-4 h-4" />, color: '#10b981' },
                  { label: 'Route Optimization', value: '91.3%', change: '+4.1%', icon: <TrendingUp className="w-4 h-4" />, color: '#8b5cf6' },
                  { label: 'Demand Forecasting', value: '88.5%', change: '+1.8%', icon: <BarChart3 className="w-4 h-4" />, color: '#06b6d4' },
                ].map((model, i) => (
                  <motion.div
                    key={model.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.06 }}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center"
                  >
                    <span style={{ color: model.color }} className="inline-block mb-2">{model.icon}</span>
                    <p className="text-xl font-bold" style={{ color: model.color }}>{model.value}</p>
                    <p className="text-[11px] text-gray-400 mt-1">{model.label}</p>
                    <p className="text-[10px] text-green-400 mt-1 font-medium">{model.change} this month</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-center py-4 text-xs text-gray-600"
      >
        <p>EcoRoute AI Predictive Analytics — Powered by Machine Learning &amp; IoT Sensor Networks</p>
      </motion.footer>
    </div>
  );
}
