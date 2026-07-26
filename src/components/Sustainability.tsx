'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadialBarChart,
  RadialBar,
} from 'recharts';
import {
  Leaf,
  TreePine,
  Fuel,
  Recycle,
  Droplets,
  Zap,
  Mountain,
  Cpu,
  Share2,
  Users,
  Calendar,
  Clock,
  Target,
  TrendingUp,
  Award,
  Globe,
  HandHeart,
  BarChart3,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react';
import { sustainability, monthlyCollectionData } from '@/lib/data';
import { cn, formatNumber, formatCurrency } from '@/lib/utils';

function useAnimatedNumber(target: number, duration = 1200, decimals = 0) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const startTime = Date.now();
    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Number((eased * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, decimals]);
  return value;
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

function ParticleEffect() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-emerald-400/30"
          initial={{
            x: Math.random() * 100 + '%',
            y: '110%',
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: '-10%',
            x: `${Math.random() * 100}%`,
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: Math.random() * 4 + 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}

function CircularScoreRing({ score, size = 160, strokeWidth = 10 }: { score: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const animatedScore = useAnimatedNumber(score, 1500);

  return (
    <div className="relative" style={{ width: size, height: size }}>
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
          stroke="url(#scoreGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d4aa" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-white">{animatedScore}</span>
        <span className="text-xs text-gray-400">/100</span>
        <div className="flex items-center gap-0.5 mt-1">
          <Leaf className="w-3 h-3 text-emerald-400" />
          <span className="text-[10px] text-emerald-400 font-medium">Green Index</span>
        </div>
      </div>
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          boxShadow: '0 0 40px rgba(0, 212, 170, 0.15), 0 0 80px rgba(16, 185, 129, 0.08)',
        }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </div>
  );
}

const sdgGoals = [
  {
    number: 11,
    title: 'Sustainable Cities',
    color: '#FD9D24',
    progress: 82,
    description: 'Make cities inclusive, safe, resilient and sustainable',
  },
  {
    number: 12,
    title: 'Responsible Consumption',
    color: '#BF8B2E',
    progress: 76,
    description: 'Ensure sustainable consumption and production patterns',
  },
  {
    number: 13,
    title: 'Climate Action',
    color: '#3F7E44',
    progress: 88,
    description: 'Take urgent action to combat climate change',
  },
  {
    number: 14,
    title: 'Life Below Water',
    color: '#0A97D9',
    progress: 64,
    description: 'Conserve and sustainably use the oceans and marine resources',
  },
];

const impactMetrics = [
  { label: 'Trees Saved', value: 142, icon: TreePine, color: '#10b981', suffix: '', decimals: 0 },
  { label: 'Plastic Recycled', value: 450, icon: Recycle, color: '#06b6d4', suffix: ' kg', decimals: 0 },
  { label: 'Water Protected', value: 8500, icon: Droplets, color: '#3b82f6', suffix: ' L', decimals: 0 },
  { label: 'Energy Saved', value: 3200, icon: Zap, color: '#f59e0b', suffix: ' kWh', decimals: 0 },
  { label: 'Landfill Diverted', value: 1200, icon: Mountain, color: '#8b5cf6', suffix: ' kg', decimals: 0 },
  { label: 'E-Waste Recovered', value: 85, icon: Cpu, color: '#ec4899', suffix: ' kg', decimals: 0 },
];

const esgMetrics = [
  { label: 'Environmental', score: 87, color: '#10b981', description: 'Carbon reduction, waste diversion, energy efficiency' },
  { label: 'Social', score: 72, color: '#06b6d4', description: 'Community engagement, citizen participation, equity' },
  { label: 'Governance', score: 91, color: '#8b5cf6', description: 'Transparency, data integrity, policy compliance' },
];

const smartCitySubMetrics = [
  { label: 'Cleanliness', score: 92, change: 5.3 },
  { label: 'Efficiency', score: 88, change: 7.1 },
  { label: 'Innovation', score: 79, change: 12.4 },
  { label: 'Citizen Engagement', score: 84, change: 9.8 },
];

const cityComparisons = [
  { name: 'Chennai', score: 87, color: '#00d4aa' },
  { name: 'Mumbai', score: 78, color: '#f59e0b' },
  { name: 'Delhi', score: 71, color: '#f97316' },
  { name: 'Bangalore', score: 83, color: '#06b6d4' },
];

const co2MonthlyData = monthlyCollectionData.map((d) => ({
  month: d.month,
  co2Reduction: Math.round(d.collected * 0.07),
  treesEquivalent: Math.round(d.collected * 0.005),
}));

const trendData = [
  { month: 'Jan', score: 72, carbon: 210, waste: 3800 },
  { month: 'Feb', score: 74, carbon: 225, waste: 3650 },
  { month: 'Mar', score: 76, carbon: 248, waste: 3900 },
  { month: 'Apr', score: 78, carbon: 262, waste: 3750 },
  { month: 'May', score: 80, carbon: 285, waste: 4100 },
  { month: 'Jun', score: 81, carbon: 295, waste: 3950 },
  { month: 'Jul', score: 83, carbon: 310, waste: 4200 },
  { month: 'Aug', score: 82, carbon: 305, waste: 3850 },
  { month: 'Sep', score: 84, carbon: 318, waste: 4050 },
  { month: 'Oct', score: 85, carbon: 328, waste: 4150 },
  { month: 'Nov', score: 86, carbon: 335, waste: 3900 },
  { month: 'Dec', score: 87, carbon: 342, waste: 4300 },
];

export default function Sustainability() {
  const [carbonTons, setCarbonTons] = useState(5);
  const [sliderValue, setSliderValue] = useState(5);
  const [showShareModal, setShowShareModal] = useState(false);

  const carbonAnimated = useAnimatedNumber(2847, 1800);
  const fuelAnimated = useAnimatedNumber(1250, 1500);
  const scoreAnimated = useAnimatedNumber(87, 1600);

  const co2FromSlider = sliderValue * 285;
  const treesFromSlider = Math.round(sliderValue * 7.1);
  const moneyFromSlider = sliderValue * 90000;

  const handleSliderChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderValue(Number(e.target.value));
  }, []);

  const avgCityScore = Math.round(cityComparisons.reduce((a, c) => a + c.score, 0) / cityComparisons.length);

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
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold gradient-text">Sustainability Dashboard</h1>
            <p className="text-gray-400 text-sm mt-1">Environmental Impact & Green City Metrics</p>
          </div>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <Award className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-bold text-emerald-400">Green City Index</span>
            <span className="text-lg font-bold text-white">87</span>
          </div>
          <div className="text-sm text-gray-400 font-mono px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.05]">
            FY {new Date().getFullYear()}–{new Date().getFullYear() + 1}
          </div>
        </div>
      </motion.header>

      {/* Hero Section - 3 Large Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Carbon Footprint Reduced */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card p-6 relative overflow-hidden group"
        >
          <ParticleEffect />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                <TreePine className="w-6 h-6 text-emerald-400" />
              </div>
              <motion.div
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                <span className="text-[10px] font-bold text-emerald-400">+12.4%</span>
              </motion.div>
            </div>
            <p className="text-sm text-gray-400 mb-1">Carbon Footprint Reduced</p>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold text-white">{carbonAnimated.toLocaleString()}</span>
              <span className="text-lg text-gray-400 font-medium">kg CO₂</span>
            </div>
            <div className="flex items-center gap-1.5 mt-3 px-3 py-1.5 rounded-lg bg-emerald-500/[0.06] border border-emerald-500/10 w-fit">
              <TreePine className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs text-emerald-400 font-medium">Equivalent to planting 142 trees</span>
            </div>
          </div>
          <motion.div
            className="absolute -bottom-6 -right-6 opacity-[0.04]"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            <TreePine className="w-40 h-40 text-emerald-500" />
          </motion.div>
        </motion.div>

        {/* Fuel Saved */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card p-6 relative overflow-hidden group"
        >
          <ParticleEffect />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/15 flex items-center justify-center">
                <Fuel className="w-6 h-6 text-cyan-400" />
              </div>
              <motion.div
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              >
                <ArrowUpRight className="w-3 h-3 text-cyan-400" />
                <span className="text-[10px] font-bold text-cyan-400">+8.7%</span>
              </motion.div>
            </div>
            <p className="text-sm text-gray-400 mb-1">Fuel Saved</p>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold text-white">{fuelAnimated.toLocaleString()}</span>
              <span className="text-lg text-gray-400 font-medium">liters</span>
            </div>
            <div className="flex items-center gap-1.5 mt-3 px-3 py-1.5 rounded-lg bg-cyan-500/[0.06] border border-cyan-500/10 w-fit">
              <span className="text-xs text-cyan-400 font-medium">{formatCurrency(112500)} saved</span>
            </div>
          </div>
          <motion.div
            className="absolute -bottom-6 -right-6 opacity-[0.04]"
            animate={{ rotate: [0, -360] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          >
            <Fuel className="w-40 h-40 text-cyan-500" />
          </motion.div>
        </motion.div>

        {/* Green Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card p-6 relative overflow-hidden flex flex-col items-center justify-center"
        >
          <ParticleEffect />
          <div className="relative z-10 flex flex-col items-center">
            <CircularScoreRing score={87} size={160} strokeWidth={10} />
            <div className="flex items-center gap-1.5 mt-3 px-3 py-1.5 rounded-lg bg-emerald-500/[0.06] border border-emerald-500/10">
              <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              </motion.div>
              <span className="text-xs text-emerald-400 font-medium">Sustainability Score</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* SDG Goals Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="glass-card p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-semibold">UN Sustainable Development Goals</h3>
          </div>
          <span className="text-xs text-gray-500">Aligned with waste management targets</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {sdgGoals.map((goal, i) => (
            <motion.div
              key={goal.number}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="relative rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 hover:bg-white/[0.04] transition-colors overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 w-1 h-full rounded-r"
                style={{ background: goal.color }}
              />
              <div className="flex items-center gap-2.5 mb-2">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                  style={{ background: `${goal.color}cc` }}
                >
                  {goal.number}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-200">{goal.title}</p>
                </div>
              </div>
              <p className="text-[11px] text-gray-500 mb-3 line-clamp-2">{goal.description}</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${goal.progress}%` }}
                    transition={{ duration: 1.2, delay: 0.5 + i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: goal.color }}
                  />
                </div>
                <span className="text-[11px] font-bold" style={{ color: goal.color }}>
                  {goal.progress}%
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Impact Metrics Grid (2x3) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="glass-card p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-semibold">Impact Metrics</h3>
          </div>
          <span className="text-xs text-gray-500">Cumulative impact since launch</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {impactMetrics.map((metric, i) => {
            const Icon = metric.icon;
            const animatedVal = useAnimatedNumber(metric.value, 1200 + i * 200, metric.decimals);
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.45 + i * 0.06 }}
                whileHover={{ y: -2 }}
                className="p-4 rounded-xl border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] transition-all"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: `${metric.color}15` }}
                  >
                    <Icon className="w-4.5 h-4.5" style={{ color: metric.color }} />
                  </div>
                  <span className="text-xs text-gray-400 font-medium">{metric.label}</span>
                </div>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-2xl font-bold text-white">
                    {metric.value >= 1000 ? formatNumber(animatedVal) : animatedVal}
                  </span>
                  <span className="text-sm text-gray-400">{metric.suffix}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Monthly Progress Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="glass-card p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold">Monthly CO₂ Reduction Progress</h3>
            <p className="text-xs text-gray-500">Carbon offset over 12 months (tonnes)</p>
          </div>
          <div className="flex items-center gap-3 text-[10px]">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> CO₂ Reduced
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-400/50" /> Trees Equivalent
            </span>
          </div>
        </div>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={co2MonthlyData}>
              <defs>
                <linearGradient id="co2Grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="treeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="co2Reduction"
                name="CO₂ Reduced (t)"
                stroke="#10b981"
                strokeWidth={2}
                fill="url(#co2Grad)"
                dot={{ r: 3, strokeWidth: 2, fill: '#10b981' }}
              />
              <Area
                type="monotone"
                dataKey="treesEquivalent"
                name="Trees Equivalent"
                stroke="#34d399"
                strokeWidth={2}
                fill="url(#treeGrad)"
                dot={{ r: 2, strokeWidth: 2, fill: '#34d399' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* ESG Metrics Panel + Smart City Index */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* ESG Metrics */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="glass-card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-semibold">ESG Metrics</h3>
          </div>
          <div className="space-y-4">
            {esgMetrics.map((metric, i) => (
              <div key={metric.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <div>
                    <span className="text-sm font-medium text-gray-200">{metric.label}</span>
                    <p className="text-[10px] text-gray-500">{metric.description}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-lg font-bold" style={{ color: metric.color }}>
                      {metric.score}
                    </span>
                    <span className="text-xs text-gray-500">/100</span>
                  </div>
                </div>
                <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${metric.score}%` }}
                    transition={{ duration: 1.2, delay: 0.6 + i * 0.15 }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${metric.color}aa, ${metric.color})`,
                      boxShadow: `0 0 10px ${metric.color}30`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-emerald-500/[0.06] to-purple-500/[0.06] border border-emerald-500/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-semibold text-gray-200">Combined ESG Rating</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-2xl font-bold gradient-text">
                  {Math.round((87 + 72 + 91) / 3)}
                </span>
                <span className="text-xs text-gray-500">/100</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-semibold">
                AA Rating
              </div>
              <span className="text-[11px] text-gray-400">
                Top 5% among Indian smart cities
              </span>
            </div>
          </div>
        </motion.div>

        {/* Smart City Index */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="glass-card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-semibold">Smart City Index</h3>
          </div>
          <div className="flex items-center gap-4 mb-5">
            <div className="text-center">
              <span className="text-4xl font-bold gradient-text">#3</span>
              <p className="text-xs text-gray-500 mt-1">National Rank</p>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div className="text-center">
              <span className="text-4xl font-bold text-white">{scoreAnimated}</span>
              <p className="text-xs text-gray-500 mt-1">Overall Score</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            {smartCitySubMetrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.08 }}
                className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-400">{m.label}</span>
                  <span className="text-[10px] text-emerald-400 font-semibold">+{m.change}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${m.score}%` }}
                      transition={{ duration: 1, delay: 0.7 + i * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-400"
                    />
                  </div>
                  <span className="text-sm font-bold text-white">{m.score}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-2 font-medium">City Comparison</p>
            <div className="h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cityComparisons} barSize={20}>
                  <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[60, 100]} tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="score" name="Green Score" radius={[4, 4, 0, 0]}>
                    {cityComparisons.map((entry, idx) => (
                      <motion.rect key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Green Ambassador Program */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="glass-card p-5"
      >
        <div className="flex items-center gap-2 mb-4">
          <HandHeart className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-semibold">Green Ambassador Program</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Active Ambassadors', value: 342, icon: Users, color: '#10b981', suffix: '' },
            { label: 'Community Events', value: 56, icon: Calendar, color: '#06b6d4', suffix: '' },
            { label: 'Volunteer Hours', value: 8750, icon: Clock, color: '#f59e0b', suffix: 'h' },
            { label: 'Impact Created', value: 12400, icon: Target, color: '#8b5cf6', suffix: 'kg' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            const animatedVal = useAnimatedNumber(stat.value, 1200 + i * 150);
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.65 + i * 0.08 }}
                whileHover={{ y: -3 }}
                className="p-4 rounded-xl border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] transition-all text-center"
              >
                <div className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center" style={{ background: `${stat.color}15` }}>
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <span className="text-xl font-bold text-white block">
                  {stat.value >= 1000 ? formatNumber(animatedVal) : animatedVal}
                  {stat.suffix}
                </span>
                <span className="text-[11px] text-gray-400 mt-0.5 block">{stat.label}</span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Carbon Offset Calculator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.65 }}
        className="glass-card p-5"
      >
        <div className="flex items-center gap-2 mb-5">
          <Calculator />
          <h3 className="text-base font-semibold">Carbon Offset Calculator</h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-400 mb-3 block">
              If we collect <span className="text-white font-bold">{sliderValue}</span> more tons of waste...
            </label>
            <div className="relative mt-2">
              <input
                type="range"
                min={1}
                max={20}
                value={sliderValue}
                onChange={handleSliderChange}
                className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-400
                  [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-emerald-400/30
                  [&::-webkit-slider-thumb]:cursor-pointer"
              />
              <div className="flex justify-between mt-1.5">
                <span className="text-[10px] text-gray-500">1 ton</span>
                <span className="text-[10px] text-gray-500">20 tons</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/10 text-center">
              <TreePine className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" />
              <span className="text-lg font-bold text-emerald-400 block">{co2FromSlider.toLocaleString()}</span>
              <span className="text-[10px] text-gray-500">kg CO₂ saved</span>
            </div>
            <div className="p-3 rounded-xl bg-green-500/[0.06] border border-green-500/10 text-center">
              <TreePine className="w-5 h-5 text-green-400 mx-auto mb-1.5" />
              <span className="text-lg font-bold text-green-400 block">{treesFromSlider}</span>
              <span className="text-[10px] text-gray-500">trees equivalent</span>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/[0.06] border border-amber-500/10 text-center">
              <span className="text-lg font-bold text-amber-400 block">{formatCurrency(moneyFromSlider)}</span>
              <span className="text-[10px] text-gray-500">money saved</span>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowShareModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white text-sm font-semibold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-shadow cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            Share Impact
          </motion.button>
        </div>
      </motion.div>

      {/* Share Impact Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 max-w-md w-full border border-white/10"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Share Your Impact</h3>
                <button onClick={() => setShowShareModal(false)} className="text-gray-400 hover:text-white transition-colors">
                  ✕
                </button>
              </div>
              <div className="p-4 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/10 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Leaf className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-bold text-emerald-400">EcoRoute AI Impact Report</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Collecting {sliderValue} more tons of waste prevents {co2FromSlider.toLocaleString()} kg of CO₂
                  emissions — equivalent to planting {treesFromSlider} trees and saving {formatCurrency(moneyFromSlider)}.
                </p>
              </div>
              <div className="flex gap-2">
                {['Twitter', 'LinkedIn', 'WhatsApp'].map((platform) => (
                  <motion.button
                    key={platform}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-xs font-medium text-gray-300 hover:bg-white/[0.08] transition-colors cursor-pointer"
                  >
                    {platform}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sustainability Trends Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="glass-card p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold">Sustainability Trends</h3>
            <p className="text-xs text-gray-500">Green score & carbon reduction over time</p>
          </div>
          <div className="flex items-center gap-3 text-[10px]">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> Green Score
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-cyan-400" /> CO₂ Reduced (t)
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-purple-400" /> Waste Handled (t)
            </span>
          </div>
        </div>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="score"
                name="Green Score"
                stroke="#10b981"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#10b981' }}
                activeDot={{ r: 5 }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="carbon"
                name="CO₂ Reduced (t)"
                stroke="#06b6d4"
                strokeWidth={2}
                dot={{ r: 2, fill: '#06b6d4' }}
                strokeDasharray="5 5"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="waste"
                name="Waste Handled (t)"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={{ r: 2, fill: '#8b5cf6' }}
                strokeDasharray="3 3"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-center py-4 text-xs text-gray-600"
      >
        <p>EcoRoute AI v2.0 — Sustainability Module · Green City Initiative · Powered by AI & IoT</p>
      </motion.footer>
    </div>
  );
}

function Calculator() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-emerald-400"
    >
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="8" y1="10" x2="10" y2="10" />
      <line x1="14" y1="10" x2="16" y2="10" />
      <line x1="8" y1="14" x2="10" y2="14" />
      <line x1="14" y1="14" x2="16" y2="14" />
      <line x1="8" y1="18" x2="16" y2="18" />
    </svg>
  );
}
