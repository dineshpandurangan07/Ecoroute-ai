'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  Treemap,
} from 'recharts';
import {
  BarChart3,
  Calendar,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Brain,
  Users,
  Truck,
  MapPin,
  Zap,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Route,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Star,
  Filter,
  Download,
  RefreshCw,
  Eye,
  Target,
  Shield,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import {
  analyticsKPIs,
  districtWasteData,
  weeklyWasteData,
  monthlyCollectionData,
  hourlyReportData,
} from '@/lib/data';
import { cn, formatNumber, formatCurrency } from '@/lib/utils';

const tabs = ['Overview', 'Performance', 'Financial', 'Operations', 'Insights'] as const;
type Tab = (typeof tabs)[number];

function useAnimatedNumber(target: number, duration = 1200, decimals = 0) {
  const [value, setValue] = useState(0);
  useState(() => {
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
  });
  return value;
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  return (
    <div className="h-8 w-20">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data.map((v) => ({ v }))}>
          <defs>
            <linearGradient id={`spark-ana-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.4} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#spark-ana-${color.replace('#', '')})`}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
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

const kpiData = [
  {
    label: 'Waste Collection Rate',
    value: 94.2,
    suffix: '%',
    change: 3.2,
    icon: <BarChart3 className="w-5 h-5" />,
    color: '#00d4aa',
    sparkData: [88, 90, 91, 89, 93, 92, 94],
  },
  {
    label: 'SLA Compliance',
    value: 88.5,
    suffix: '%',
    change: 1.8,
    icon: <Shield className="w-5 h-5" />,
    color: '#7c3aed',
    sparkData: [82, 84, 85, 87, 86, 88, 89],
  },
  {
    label: 'Complaint Resolution',
    value: 91.3,
    suffix: '%',
    change: 4.1,
    icon: <CheckCircle className="w-5 h-5" />,
    color: '#10b981',
    sparkData: [84, 86, 87, 89, 88, 90, 91],
  },
  {
    label: 'Vehicle Utilization',
    value: 78.6,
    suffix: '%',
    change: -2.3,
    icon: <Truck className="w-5 h-5" />,
    color: '#f59e0b',
    sparkData: [82, 80, 79, 81, 78, 77, 79],
  },
  {
    label: 'Citizen Satisfaction',
    value: 4.3,
    suffix: '/5',
    change: 5.2,
    icon: <Star className="w-5 h-5" />,
    color: '#ec4899',
    sparkData: [3.8, 3.9, 4.0, 4.1, 4.0, 4.2, 4.3],
  },
  {
    label: 'AI Accuracy',
    value: 94.8,
    suffix: '%',
    change: 2.6,
    icon: <Brain className="w-5 h-5" />,
    color: '#06b6d4',
    sparkData: [90, 91, 92, 93, 93, 94, 95],
  },
];

const collectionTrendsData = [
  { month: 'Apr', collected: 4100, recycled: 2780, organic: 2050, target: 4500 },
  { month: 'May', collected: 4800, recycled: 3260, organic: 2400, target: 5000 },
  { month: 'Jun', collected: 4400, recycled: 3010, organic: 2200, target: 4700 },
  { month: 'Jul', collected: 4950, recycled: 3390, organic: 2475, target: 5100 },
  { month: 'Aug', collected: 4300, recycled: 2930, organic: 2150, target: 4600 },
  { month: 'Sep', collected: 4500, recycled: 3070, organic: 2250, target: 4800 },
  { month: 'Oct', collected: 4700, recycled: 3200, organic: 2350, target: 4900 },
  { month: 'Nov', collected: 4100, recycled: 2790, organic: 2050, target: 4400 },
  { month: 'Dec', collected: 4850, recycled: 3300, organic: 2425, target: 5000 },
  { month: 'Jan', collected: 4200, recycled: 2860, organic: 2100, target: 4500 },
  { month: 'Feb', collected: 3950, recycled: 2690, organic: 1975, target: 4200 },
  { month: 'Mar', collected: 4600, recycled: 3130, organic: 2300, target: 4800 },
];

const zoneEfficiencyData = [
  { zone: 'Central', efficiency: 92, coverage: 88, response: 85 },
  { zone: 'North', efficiency: 87, coverage: 82, response: 80 },
  { zone: 'South', efficiency: 90, coverage: 85, response: 88 },
  { zone: 'East', efficiency: 85, coverage: 80, response: 82 },
  { zone: 'West', efficiency: 88, coverage: 83, response: 86 },
  { zone: 'Metro', efficiency: 94, coverage: 91, response: 90 },
];

const districtTableData = districtWasteData.map((d) => ({
  ...d,
  sla: Math.round(80 + Math.random() * 18),
  rating: (3.5 + Math.random() * 1.5).toFixed(1),
}));

const driverPerformanceData = [
  { name: 'Senthil Kumar', trips: 14, efficiency: 96, rating: 4.8, complaints: 1 },
  { name: 'Ravi Shankar', trips: 6, efficiency: 98, rating: 4.9, complaints: 0 },
  { name: 'Kavitha Devi', trips: 8, efficiency: 94, rating: 4.7, complaints: 1 },
  { name: 'Muruganandan', trips: 9, efficiency: 91, rating: 4.6, complaints: 2 },
  { name: 'Muthu Ramalingam', trips: 11, efficiency: 89, rating: 4.5, complaints: 1 },
  { name: 'Anitha Shankar', trips: 10, efficiency: 95, rating: 4.8, complaints: 0 },
  { name: 'Rajendran P', trips: 7, efficiency: 90, rating: 4.5, complaints: 2 },
  { name: 'Saravanan K', trips: 13, efficiency: 93, rating: 4.6, complaints: 1 },
];

const vehiclePerformanceData = [
  { id: 'VHC-001', trips: 14, fuel: 124, downtime: 0, efficiency: 96 },
  { id: 'VHC-002', trips: 6, fuel: 68, downtime: 0, efficiency: 98 },
  { id: 'VHC-003', trips: 8, fuel: 0, downtime: 45, efficiency: 94 },
  { id: 'VHC-004', trips: 11, fuel: 89, downtime: 0, efficiency: 89 },
  { id: 'VHC-005', trips: 9, fuel: 142, downtime: 0, efficiency: 91 },
  { id: 'VHC-006', trips: 4, fuel: 45, downtime: 0, efficiency: 99 },
  { id: 'VHC-007', trips: 5, fuel: 56, downtime: 120, efficiency: 87 },
  { id: 'VHC-008', trips: 12, fuel: 108, downtime: 960, efficiency: 82 },
  { id: 'VHC-009', trips: 10, fuel: 0, downtime: 0, efficiency: 95 },
  { id: 'VHC-010', trips: 7, fuel: 135, downtime: 0, efficiency: 90 },
  { id: 'VHC-011', trips: 16, fuel: 78, downtime: 30, efficiency: 92 },
  { id: 'VHC-012', trips: 13, fuel: 0, downtime: 0, efficiency: 93 },
];

const revenueVsCostData = monthlyCollectionData.map((m) => ({
  month: m.month,
  revenue: Math.round(m.collected * 1.2),
  cost: Math.round(m.collected * 0.85),
}));

const costBreakdownData = [
  { name: 'Fuel', value: 34, color: '#f59e0b' },
  { name: 'Labor', value: 28, color: '#7c3aed' },
  { name: 'Maintenance', value: 18, color: '#ef4444' },
  { name: 'Technology', value: 12, color: '#00d4aa' },
  { name: 'Other', value: 8, color: '#6b7280' },
];

const budgetUtilizationData = [
  { category: 'Fleet Operations', allocated: 2500000, spent: 2180000, color: '#00d4aa' },
  { category: 'Infrastructure', allocated: 1800000, spent: 1420000, color: '#7c3aed' },
  { category: 'Technology', allocated: 900000, spent: 780000, color: '#06b6d4' },
  { category: 'Personnel', allocated: 3200000, spent: 2980000, color: '#f59e0b' },
  { category: 'Disposal', allocated: 1500000, spent: 1310000, color: '#ec4899' },
];

const roiAnalysisData = [
  { month: 'Jan', roi: 120, savings: 85000 },
  { month: 'Feb', roi: 135, savings: 92000 },
  { month: 'Mar', roi: 148, savings: 105000 },
  { month: 'Apr', roi: 155, savings: 112000 },
  { month: 'May', roi: 172, savings: 128000 },
  { month: 'Jun', roi: 185, savings: 138000 },
  { month: 'Jul', roi: 198, savings: 152000 },
  { month: 'Aug', roi: 210, savings: 165000 },
  { month: 'Sep', roi: 225, savings: 178000 },
  { month: 'Oct', roi: 238, savings: 190000 },
  { month: 'Nov', roi: 250, savings: 205000 },
  { month: 'Dec', roi: 268, savings: 225000 },
];

const costPerCollectionData = monthlyCollectionData.map((m) => ({
  month: m.month,
  costPerTon: Math.round(800 + Math.random() * 400),
  costPerTrip: Math.round(120 + Math.random() * 80),
}));

const heatmapData = (() => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);
  const data: { day: string; hour: string; volume: number }[] = [];
  days.forEach((day) => {
    hours.forEach((hour) => {
      const h = parseInt(hour);
      let base = 20;
      if (h >= 6 && h <= 9) base = 70;
      else if (h >= 17 && h <= 20) base = 80;
      else if (h >= 10 && h <= 16) base = 45;
      else if (h >= 21 || h <= 5) base = 10;
      if (day === 'Sat' || day === 'Sun') base = Math.round(base * 0.7);
      if (day === 'Mon') base = Math.round(base * 1.15);
      const volume = Math.max(0, Math.min(100, base + Math.round((Math.random() - 0.5) * 30)));
      data.push({ day, hour, volume });
    });
  });
  return data;
})();

const routeEfficiencyData = [
  { route: 'Central Loop', ai: 96, manual: 78 },
  { route: 'North Express', ai: 93, manual: 75 },
  { route: 'South EV', ai: 91, manual: 72 },
  { route: 'Coastal Cleanup', ai: 88, manual: 70 },
  { route: 'Industrial', ai: 94, manual: 76 },
  { route: 'Medical Priority', ai: 99, manual: 82 },
];

const binFillData = [
  { range: '0-20%', count: 45, color: '#10b981' },
  { range: '20-40%', count: 82, color: '#34d399' },
  { range: '40-60%', count: 124, color: '#f59e0b' },
  { range: '60-80%', count: 68, color: '#f97316' },
  { range: '80-100%', count: 31, color: '#ef4444' },
];

const serviceCoverageData = [
  { area: 'Central', residential: 95, commercial: 88, industrial: 82 },
  { area: 'North', residential: 88, commercial: 80, industrial: 75 },
  { area: 'South', residential: 92, commercial: 85, industrial: 78 },
  { area: 'East', residential: 85, commercial: 78, industrial: 72 },
  { area: 'West', residential: 90, commercial: 82, industrial: 80 },
  { area: 'Metro', residential: 96, commercial: 92, industrial: 88 },
];

const aiInsights = [
  {
    title: 'Anna Nagar Recycling Strategy',
    insight: 'Anna Nagar has highest recycling rate (42%) - replicate strategy in Velachery',
    impact: 'high',
    category: 'Recycling',
    icon: <Recycle className="w-5 h-5" />,
  },
  {
    title: 'Monday Collection Alert',
    insight: 'Monday collections have 15% higher failure rate - increase vehicle allocation',
    impact: 'medium',
    category: 'Operations',
    icon: <AlertTriangle className="w-5 h-5" />,
  },
  {
    title: 'T.Nagar Waste Generation',
    insight: 'T.Nagar generates 2x more waste per capita - consider more bins',
    impact: 'high',
    category: 'Infrastructure',
    icon: <MapPin className="w-5 h-5" />,
  },
  {
    title: 'Driver Retention Impact',
    insight: 'Driver retention improved 20% after gamification feature',
    impact: 'low',
    category: 'HR',
    icon: <Users className="w-5 h-5" />,
  },
  {
    title: 'AI Route Savings',
    insight: 'AI route optimization saved ₹2.3L this quarter',
    impact: 'high',
    category: 'Financial',
    icon: <DollarSign className="w-5 h-5" />,
  },
];

const recommendations = [
  {
    title: 'Deploy additional compactor trucks to T.Nagar zone',
    priority: 'critical',
    expectedImpact: '+12% collection efficiency',
    timeline: '1 week',
    category: 'Infrastructure',
  },
  {
    title: 'Implement Monday-specific route optimization',
    priority: 'high',
    expectedImpact: '-15% failure rate on Mondays',
    timeline: '2 weeks',
    category: 'Operations',
  },
  {
    title: 'Expand gamification to Velachery district',
    priority: 'high',
    expectedImpact: '+25% citizen participation',
    timeline: '1 month',
    category: 'Community',
  },
  {
    title: 'Install 50 additional smart bins in T.Nagar',
    priority: 'medium',
    expectedImpact: '-30% overflow incidents',
    timeline: '3 months',
    category: 'Infrastructure',
  },
  {
    title: 'Cross-train drivers on medical waste protocols',
    priority: 'medium',
    expectedImpact: '+8% medical waste response speed',
    timeline: '2 months',
    category: 'HR',
  },
  {
    title: 'Upgrade EV charging infrastructure at central depot',
    priority: 'low',
    expectedImpact: '+15% EV utilization',
    timeline: '6 months',
    category: 'Technology',
  },
];

function Recycle(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
      <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
      <path d="m14 16-3 3 3 3" />
      <path d="M8.293 13.596 4.875 7.97l5.166-.984" />
      <path d="m17.5 10.5-3.5 6.5" />
      <path d="m6.5 10.5 3.5-6.5" />
    </svg>
  );
}

const treemapData = districtWasteData.map((d) => ({
  name: d.name,
  size: d.waste,
  efficiency: d.efficiency,
}));

const CustomTreemapContent = (props: any) => {
  const { x, y, width, height, name, efficiency } = props;
  const color = efficiency > 70 ? '#10b981' : efficiency > 65 ? '#f59e0b' : '#ef4444';
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={color}
        fillOpacity={0.7}
        stroke="rgba(0,0,0,0.3)"
        strokeWidth={2}
        rx={4}
      />
      {width > 60 && height > 30 && (
        <>
          <text
            x={x + width / 2}
            y={y + height / 2 - 6}
            textAnchor="middle"
            fill="white"
            fontSize={11}
            fontWeight="bold"
          >
            {name}
          </text>
          <text
            x={x + width / 2}
            y={y + height / 2 + 10}
            textAnchor="middle"
            fill="rgba(255,255,255,0.8)"
            fontSize={10}
          >
            {efficiency}%
          </text>
        </>
      )}
    </g>
  );
};

function OverviewTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-5"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">Collection Trends</h3>
            <p className="text-xs text-gray-500">Monthly waste collection vs target (tons)</p>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={collectionTrendsData}>
                <defs>
                  <linearGradient id="gCollected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00d4aa" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#00d4aa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="collected" name="Collected" stroke="#00d4aa" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="recycled" name="Recycled" stroke="#7c3aed" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="organic" name="Organic" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="target" name="Target" stroke="#6b7280" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card p-5"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">Waste by District</h3>
            <p className="text-xs text-gray-500">Treemap visualization of waste volume</p>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <Treemap
                data={treemapData}
                dataKey="size"
                aspectRatio={4 / 3}
                content={<CustomTreemapContent />}
              />
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-4 mt-2 text-[10px]">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-emerald-500" /> High Efficiency</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-amber-500" /> Medium</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-red-500" /> Low</span>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card p-5"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">Efficiency by Zone</h3>
            <p className="text-xs text-gray-500">Radar comparison across 6 zones</p>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={zoneEfficiencyData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="zone" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                <PolarRadiusAxis tick={{ fill: '#6b7280', fontSize: 10 }} domain={[0, 100]} />
                <Radar name="Efficiency" dataKey="efficiency" stroke="#00d4aa" fill="#00d4aa" fillOpacity={0.2} strokeWidth={2} />
                <Radar name="Coverage" dataKey="coverage" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.15} strokeWidth={2} />
                <Radar name="Response" dataKey="response" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.1} strokeWidth={2} />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-4 mt-2 text-[10px]">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400" /> Efficiency</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-400" /> Coverage</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-400" /> Response</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card p-5"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">Daily Patterns</h3>
            <p className="text-xs text-gray-500">Hourly report volume throughout the day</p>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyReportData}>
                <defs>
                  <linearGradient id="gHourly" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00d4aa" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#00d4aa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="hour" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="reports" name="Reports" stroke="#00d4aa" strokeWidth={2} fill="url(#gHourly)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function SortableTableHeader({ columns, sortConfig, onSort }: { columns: { key: string; label: string }[]; sortConfig: { key: string; direction: 'asc' | 'desc' } | null; onSort: (key: string) => void }) {
  return (
    <thead>
      <tr className="border-b border-white/[0.06]">
        {columns.map((col) => (
          <th
            key={col.key}
            onClick={() => onSort(col.key)}
            className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider py-3 px-3 cursor-pointer hover:text-gray-300 transition-colors select-none"
          >
            <span className="flex items-center gap-1">
              {col.label}
              {sortConfig?.key === col.key && (
                <span className="text-emerald-400">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
              )}
            </span>
          </th>
        ))}
      </tr>
    </thead>
  );
}

function PerformanceTab() {
  const [districtSort, setDistrictSort] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const [driverSort, setDriverSort] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const [vehicleSort, setVehicleSort] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

  const handleSort = (
    key: string,
    setter: React.Dispatch<React.SetStateAction<{ key: string; direction: 'asc' | 'desc' } | null>>
  ) => {
    setter((prev) => {
      if (prev?.key === key) {
        return prev.direction === 'asc' ? { key, direction: 'desc' } : null;
      }
      return { key, direction: 'asc' };
    });
  };

  const sortData = <T extends Record<string, any>>(data: T[], config: { key: string; direction: 'asc' | 'desc' } | null): T[] => {
    if (!config) return data;
    return [...data].sort((a, b) => {
      const aVal = a[config.key];
      const bVal = b[config.key];
      const diff = typeof aVal === 'string' ? aVal.localeCompare(bVal) : aVal - bVal;
      return config.direction === 'asc' ? diff : -diff;
    });
  };

  const sortedDistricts = sortData(districtTableData, districtSort);
  const sortedDrivers = sortData(driverPerformanceData, driverSort);
  const sortedVehicles = sortData(vehiclePerformanceData, vehicleSort);

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-5"
      >
        <h3 className="text-base font-semibold mb-4">District Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <SortableTableHeader
              columns={[
                { key: 'name', label: 'Name' },
                { key: 'waste', label: 'Waste Collected' },
                { key: 'recycled', label: 'Recycled' },
                { key: 'efficiency', label: 'Efficiency %' },
                { key: 'sla', label: 'SLA %' },
                { key: 'rating', label: 'Rating' },
              ]}
              sortConfig={districtSort}
              onSort={(k) => handleSort(k, setDistrictSort)}
            />
            <tbody>
              {sortedDistricts.map((d, i) => (
                <motion.tr
                  key={d.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-3 px-3 text-sm font-medium text-gray-200">{d.name}</td>
                  <td className="py-3 px-3 text-sm text-gray-300">{d.waste.toLocaleString()} t</td>
                  <td className="py-3 px-3 text-sm text-emerald-400">{d.recycled.toLocaleString()} t</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${d.efficiency}%`,
                            background: d.efficiency > 70 ? '#10b981' : d.efficiency > 65 ? '#f59e0b' : '#ef4444',
                          }}
                        />
                      </div>
                      <span className="text-xs text-gray-300">{d.efficiency}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-sm text-gray-300">{d.sla}%</td>
                  <td className="py-3 px-3">
                    <span className="flex items-center gap-1 text-sm text-amber-400">
                      <Star className="w-3 h-3 fill-amber-400" /> {d.rating}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-5"
        >
          <h3 className="text-base font-semibold mb-4">Driver Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <SortableTableHeader
                columns={[
                  { key: 'name', label: 'Name' },
                  { key: 'trips', label: 'Trips' },
                  { key: 'efficiency', label: 'Efficiency' },
                  { key: 'rating', label: 'Rating' },
                  { key: 'complaints', label: 'Complaints' },
                ]}
                sortConfig={driverSort}
                onSort={(k) => handleSort(k, setDriverSort)}
              />
              <tbody>
                {sortedDrivers.map((d, i) => (
                  <motion.tr
                    key={d.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-2.5 px-3 text-sm text-gray-200">{d.name}</td>
                    <td className="py-2.5 px-3 text-sm text-gray-300">{d.trips}</td>
                    <td className="py-2.5 px-3 text-sm text-emerald-400">{d.efficiency}%</td>
                    <td className="py-2.5 px-3">
                      <span className="flex items-center gap-1 text-sm text-amber-400">
                        <Star className="w-3 h-3 fill-amber-400" /> {d.rating}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={cn('text-sm', d.complaints === 0 ? 'text-emerald-400' : d.complaints <= 1 ? 'text-amber-400' : 'text-red-400')}>
                        {d.complaints}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5"
        >
          <h3 className="text-base font-semibold mb-4">Vehicle Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <SortableTableHeader
                columns={[
                  { key: 'id', label: 'ID' },
                  { key: 'trips', label: 'Trips' },
                  { key: 'fuel', label: 'Fuel Used (L)' },
                  { key: 'downtime', label: 'Downtime (min)' },
                  { key: 'efficiency', label: 'Efficiency' },
                ]}
                sortConfig={vehicleSort}
                onSort={(k) => handleSort(k, setVehicleSort)}
              />
              <tbody>
                {sortedVehicles.map((v, i) => (
                  <motion.tr
                    key={v.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-2.5 px-3 text-sm font-mono text-gray-200">{v.id}</td>
                    <td className="py-2.5 px-3 text-sm text-gray-300">{v.trips}</td>
                    <td className="py-2.5 px-3 text-sm text-gray-300">{v.fuel === 0 ? 'EV' : v.fuel}</td>
                    <td className="py-2.5 px-3">
                      <span className={cn('text-sm', v.downtime === 0 ? 'text-emerald-400' : v.downtime < 100 ? 'text-amber-400' : 'text-red-400')}>
                        {v.downtime}m
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-sm text-emerald-400">{v.efficiency}%</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function FinancialTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-5"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">Revenue vs Cost</h3>
            <p className="text-xs text-gray-500">Monthly comparison (₹ thousands)</p>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueVsCostData} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" name="Revenue" fill="#00d4aa" radius={[4, 4, 0, 0]} maxBarSize={24} />
                <Bar dataKey="cost" name="Cost" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={24} opacity={0.7} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-5"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">Cost Breakdown</h3>
            <p className="text-xs text-gray-500">Distribution of operational costs</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="h-[240px] flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={costBreakdownData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {costBreakdownData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 min-w-[120px]">
              {costBreakdownData.map((d) => (
                <div key={d.name} className="flex items-center gap-2 text-sm">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ background: d.color }} />
                  <span className="text-gray-400">{d.name}</span>
                  <span className="font-semibold ml-auto">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-card p-5 lg:col-span-1"
        >
          <h3 className="text-base font-semibold mb-4">Budget Utilization</h3>
          <div className="space-y-4">
            {budgetUtilizationData.map((b, i) => {
              const pct = Math.round((b.spent / b.allocated) * 100);
              return (
                <motion.div
                  key={b.category}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400">{b.category}</span>
                    <span className="text-xs text-gray-300 font-medium">{pct}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.05 }}
                      className="h-full rounded-full"
                      style={{ background: b.color }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-[10px] text-gray-500">₹{(b.spent / 100000).toFixed(1)}L / ₹{(b.allocated / 100000).toFixed(1)}L</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5 lg:col-span-1"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">ROI Analysis</h3>
            <p className="text-xs text-gray-500">Return on investment trend</p>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={roiAnalysisData}>
                <defs>
                  <linearGradient id="gROI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="roi" name="ROI %" stroke="#10b981" strokeWidth={2} dot={{ r: 3, fill: '#10b981' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card p-5 lg:col-span-1"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">Cost per Collection</h3>
            <p className="text-xs text-gray-500">Trend in cost efficiency</p>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={costPerCollectionData}>
                <defs>
                  <linearGradient id="gCostTon" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="costPerTon" name="Cost/Ton" stroke="#f59e0b" strokeWidth={2} fill="url(#gCostTon)" dot={{ r: 2 }} />
                <Area type="monotone" dataKey="costPerTrip" name="Cost/Trip" stroke="#7c3aed" strokeWidth={2} fill="none" dot={{ r: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function OperationsTab() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);
  const uniqueHours = hours.filter((_, i) => i % 2 === 0);

  const getHeatColor = (volume: number) => {
    if (volume >= 80) return 'bg-red-500';
    if (volume >= 60) return 'bg-orange-500';
    if (volume >= 40) return 'bg-amber-400';
    if (volume >= 20) return 'bg-emerald-400';
    return 'bg-emerald-900';
  };

  const getHeatOpacity = (volume: number) => {
    return 0.3 + (volume / 100) * 0.7;
  };

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-5"
      >
        <div className="mb-4">
          <h3 className="text-base font-semibold">Collection Heatmap</h3>
          <p className="text-xs text-gray-500">Hourly collection volume by day of week</p>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[700px]">
            <div className="grid gap-1" style={{ gridTemplateColumns: `60px repeat(${uniqueHours.length}, 1fr)` }}>
              <div />
              {uniqueHours.map((h) => (
                <div key={h} className="text-[9px] text-gray-500 text-center">{h}</div>
              ))}
              {days.map((day) => (
                <>
                  <div key={`${day}-label`} className="text-[11px] text-gray-400 flex items-center">{day}</div>
                  {uniqueHours.map((h) => {
                    const entry = heatmapData.find((d) => d.day === day && d.hour === h);
                    const vol = entry?.volume || 0;
                    return (
                      <motion.div
                        key={`${day}-${h}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: getHeatOpacity(vol), scale: 1 }}
                        transition={{ delay: Math.random() * 0.3 }}
                        className={cn('rounded-sm aspect-square', getHeatColor(vol))}
                        style={{ opacity: getHeatOpacity(vol) }}
                        title={`${day} ${h}: ${vol}% capacity`}
                      />
                    );
                  })}
                </>
              ))}
            </div>
            <div className="flex items-center justify-center gap-3 mt-3 text-[10px] text-gray-500">
              <span>Low</span>
              <div className="flex gap-0.5">
                <span className="w-4 h-3 rounded-sm bg-emerald-900" />
                <span className="w-4 h-3 rounded-sm bg-emerald-400" />
                <span className="w-4 h-3 rounded-sm bg-amber-400" />
                <span className="w-4 h-3 rounded-sm bg-orange-500" />
                <span className="w-4 h-3 rounded-sm bg-red-500" />
              </div>
              <span>High</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-5"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">Route Efficiency</h3>
            <p className="text-xs text-gray-500">AI-optimized vs manual routing</p>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={routeEfficiencyData} layout="vertical" barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <YAxis dataKey="route" type="category" tick={{ fill: '#9ca3af', fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="ai" name="AI Optimized" fill="#00d4aa" radius={[0, 4, 4, 0]} barSize={10} />
                <Bar dataKey="manual" name="Manual" fill="#6b7280" radius={[0, 4, 4, 0]} barSize={10} opacity={0.5} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5"
        >
          <div className="mb-4">
            <h3 className="text-base font-semibold">Bin Fill Level Distribution</h3>
            <p className="text-xs text-gray-500">Current status of all monitored bins</p>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={binFillData} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="range" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Bins" radius={[4, 4, 0, 0]} maxBarSize={40}>
                  {binFillData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-5"
      >
        <div className="mb-4">
          <h3 className="text-base font-semibold">Service Coverage</h3>
          <p className="text-xs text-gray-500">Coverage percentage by area type</p>
        </div>
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={serviceCoverageData}>
              <defs>
                <linearGradient id="gRes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00d4aa" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#00d4aa" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gCom" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gInd" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="area" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} domain={[60, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="residential" name="Residential" stroke="#00d4aa" strokeWidth={2} fill="url(#gRes)" dot={{ r: 3 }} />
              <Area type="monotone" dataKey="commercial" name="Commercial" stroke="#7c3aed" strokeWidth={2} fill="url(#gCom)" dot={{ r: 3 }} />
              <Area type="monotone" dataKey="industrial" name="Industrial" stroke="#06b6d4" strokeWidth={2} fill="url(#gInd)" dot={{ r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-4 mt-2 text-[10px]">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400" /> Residential</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-400" /> Commercial</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-400" /> Industrial</span>
        </div>
      </motion.div>
    </div>
  );
}

function InsightsTab() {
  const impactColor = { high: 'text-red-400 bg-red-400/10 border-red-400/20', medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20', low: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' };
  const priorityColor = { critical: '#ef4444', high: '#f59e0b', medium: '#06b6d4', low: '#10b981' };

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-5"
      >
        <div className="flex items-center gap-2 mb-5">
          <Sparkles className="w-5 h-5 text-purple-400" />
          <h3 className="text-base font-semibold">AI-Generated Insights</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {aiInsights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              whileHover={{ scale: 1.02, y: -2 }}
              className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                  {item.icon}
                </div>
                <span className={cn('text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase border', impactColor[item.impact as keyof typeof impactColor])}>
                  {item.impact}
                </span>
              </div>
              <h4 className="text-sm font-semibold text-gray-200 mb-1.5">{item.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{item.insight}</p>
              <div className="mt-3 flex items-center gap-1">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] text-gray-400">{item.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-5"
      >
        <div className="flex items-center gap-2 mb-5">
          <Lightbulb className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-semibold">Recommendations</h3>
        </div>
        <div className="space-y-3">
          {recommendations.map((rec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.06 }}
              whileHover={{ x: 4 }}
              className="flex items-start gap-4 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-all"
            >
              <div
                className="w-1.5 h-full min-h-[60px] rounded-full shrink-0"
                style={{ background: priorityColor[rec.priority as keyof typeof priorityColor] }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-sm font-semibold text-gray-200">{rec.title}</h4>
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase shrink-0"
                    style={{
                      color: priorityColor[rec.priority as keyof typeof priorityColor],
                      background: `${priorityColor[rec.priority as keyof typeof priorityColor]}15`,
                      border: `1px solid ${priorityColor[rec.priority as keyof typeof priorityColor]}30`,
                    }}
                  >
                    {rec.priority}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                    {rec.expectedImpact}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-cyan-400" />
                    {rec.timeline}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05]">{rec.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function MunicipalityAnalytics() {
  const [activeTab, setActiveTab] = useState<Tab>('Overview');
  const [dateRange] = useState('Apr 2025 – Mar 2026');

  const tabContent: Record<Tab, React.ReactNode> = {
    Overview: <OverviewTab />,
    Performance: <PerformanceTab />,
    Financial: <FinancialTab />,
    Operations: <OperationsTab />,
    Insights: <InsightsTab />,
  };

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
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-green-500/20 to-purple-500/20 border border-green-500/20">
            <BarChart3 className="w-6 h-6 text-green-400" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold gradient-text">Municipality Analytics</h1>
            <p className="text-gray-400 text-sm mt-0.5">Chennai Corporation — Performance Dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/[0.08] bg-white/[0.03] text-sm text-gray-300 hover:bg-white/[0.06] transition-colors">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span>{dateRange}</span>
            <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
          </button>
          <button className="p-2 rounded-xl border border-white/[0.08] bg-white/[0.03] text-gray-400 hover:text-gray-200 hover:bg-white/[0.06] transition-colors">
            <Download className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-xl border border-white/[0.08] bg-white/[0.03] text-gray-400 hover:text-gray-200 hover:bg-white/[0.06] transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </motion.header>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {kpiData.map((kpi, i) => {
          const isPositive = kpi.change >= 0;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
              className="glass-card p-4 flex flex-col justify-between min-h-[150px] hover:bg-white/[0.04] transition-colors cursor-default group"
            >
              <div className="flex items-start justify-between">
                <div className="p-2 rounded-lg" style={{ background: `${kpi.color}15`, color: kpi.color }}>
                  {kpi.icon}
                </div>
                <Sparkline data={kpi.sparkData} color={kpi.color} />
              </div>
              <div>
                <div className="text-[11px] text-gray-400 mb-1 font-medium">{kpi.label}</div>
                <div className="flex items-end gap-1">
                  <span className="text-2xl font-bold tracking-tight" style={{ color: kpi.color }}>
                    {kpi.value}
                  </span>
                  <span className="text-sm text-gray-500 mb-0.5">{kpi.suffix}</span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  {isPositive ? (
                    <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3 text-red-400" />
                  )}
                  <span className={cn('text-[11px] font-semibold', isPositive ? 'text-emerald-400' : 'text-red-400')}>
                    {Math.abs(kpi.change)}%
                  </span>
                  <span className="text-[10px] text-gray-500">vs prev period</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="glass-card p-1.5 flex gap-1 overflow-x-auto"
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap flex-1 text-center',
              activeTab === tab
                ? 'bg-gradient-to-r from-green-500/20 to-purple-500/20 text-white border border-green-500/20 shadow-lg shadow-green-500/5'
                : 'text-gray-400 hover:text-gray-300 hover:bg-white/[0.03]'
            )}
          >
            {tab}
          </button>
        ))}
      </motion.div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {tabContent[activeTab]}
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-center py-4 text-xs text-gray-600"
      >
        <p>EcoRoute AI v2.0 — Municipality Analytics for Chennai Corporation · Powered by AI & IoT</p>
      </motion.footer>
    </div>
  );
}
