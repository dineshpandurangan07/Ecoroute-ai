'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  Route,
  Zap,
  GitCompare,
  Truck,
  Clock,
  Fuel,
  MapPin,
  Target,
  BarChart3,
  SlidersHorizontal,
  Loader2,
  CheckCircle2,
  Circle,
  Play,
  RotateCcw,
  TrendingUp,
  Wind,
  CloudRain,
  Weight,
  Boxes,
  ChevronDown,
} from 'lucide-react';
import { routes, vehicles } from '@/lib/data';
import { cn, getStatusColor } from '@/lib/utils';

// ─── ALGORITHMS ───────────────────────────────────────────────────────────────

const algorithms = [
  { id: 'astar', name: 'A*', color: '#10b981' },
  { id: 'dijkstra', name: 'Dijkstra', color: '#3b82f6' },
  { id: 'genetic', name: 'Genetic Algorithm', color: '#8b5cf6' },
  { id: 'antcolony', name: 'Ant Colony', color: '#f59e0b' },
  { id: 'ortools', name: 'OR-Tools', color: '#ef4444' },
  { id: 'vrp', name: 'VRP', color: '#ec4899' },
];

const algorithmDetails: Record<string, { execTime: string; quality: number; fuelEff: number; timeEff: number; bestFor: string }> = {
  astar: { execTime: '12ms', quality: 88, fuelEff: 85, timeEff: 92, bestFor: 'Shortest path with heuristic guidance' },
  dijkstra: { execTime: '18ms', quality: 91, fuelEff: 87, timeEff: 89, bestFor: 'Guaranteed optimal shortest path' },
  genetic: { execTime: '340ms', quality: 95, fuelEff: 93, timeEff: 86, bestFor: 'Complex multi-stop optimization' },
  antcolony: { execTime: '520ms', quality: 93, fuelEff: 91, timeEff: 84, bestFor: 'Dynamic route adaptation' },
  ortools: { execTime: '280ms', quality: 97, fuelEff: 95, timeEff: 93, bestFor: 'Enterprise-grade constraint solving' },
  vrp: { execTime: '450ms', quality: 96, fuelEff: 94, timeEff: 91, bestFor: 'Multi-vehicle fleet coordination' },
};

// ─── ROUTE VISUALIZATION NODES ────────────────────────────────────────────────

const routeColors = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'];

const nodes = [
  { id: 1, x: 80, y: 60, fill: 85, label: '1' },
  { id: 2, x: 200, y: 90, fill: 72, label: '2' },
  { id: 3, x: 340, y: 55, fill: 95, label: '3' },
  { id: 4, x: 460, y: 110, fill: 40, label: '4' },
  { id: 5, x: 150, y: 180, fill: 68, label: '5' },
  { id: 6, x: 290, y: 165, fill: 30, label: '6' },
  { id: 7, x: 420, y: 190, fill: 88, label: '7' },
  { id: 8, x: 560, y: 75, fill: 55, label: '8' },
  { id: 9, x: 100, y: 290, fill: 78, label: '9' },
  { id: 10, x: 250, y: 275, fill: 42, label: '10' },
  { id: 11, x: 380, y: 295, fill: 91, label: '11' },
  { id: 12, x: 510, y: 240, fill: 60, label: '12' },
  { id: 13, x: 170, y: 360, fill: 35, label: '13' },
  { id: 14, x: 330, y: 380, fill: 70, label: '14' },
  { id: 15, x: 480, y: 355, fill: 82, label: '15' },
];

const routePaths: number[][] = [
  [0, 1, 4, 5, 9, 12],
  [0, 2, 6, 7, 11],
  [3, 5, 6, 10, 13],
  [8, 9, 10, 11, 14],
];

const routeStats = [
  { distance: 15.2, time: 45, stops: 12 },
  { distance: 12.8, time: 38, stops: 10 },
  { distance: 18.1, time: 52, stops: 8 },
  { distance: 11.4, time: 33, stops: 9 },
];

const comparisonRoutes = [
  { id: 'RT-001', name: 'Chennai Central Organic Loop', color: '#10b981', algorithm: 'A*', distance: '42.5 km', time: '3h 20m', stops: 12, fuel: '18.3 L', efficiency: 94, status: 'active', vehicle: 'VHC-001' },
  { id: 'RT-002', name: 'Coimbatore Hazardous Response', color: '#3b82f6', algorithm: 'Dijkstra', distance: '28.0 km', time: '1h 45m', stops: 4, fuel: '12.1 L', efficiency: 97, status: 'active', vehicle: 'VHC-002' },
  { id: 'RT-003', name: 'South Chennai EV Collection', color: '#8b5cf6', algorithm: 'Genetic', distance: '31.2 km', time: '2h 30m', stops: 8, fuel: '0 L', efficiency: 91, status: 'pending', vehicle: 'VHC-012' },
  { id: 'RT-004', name: 'Madurai Heritage Zone Sweep', color: '#f59e0b', algorithm: 'Ant Colony', distance: '18.7 km', time: '2h 00m', stops: 6, fuel: '7.5 L', efficiency: 88, status: 'active', vehicle: 'VHC-004' },
];

const weightDefaults = {
  distance: 70,
  time: 60,
  fuel: 80,
  traffic: 50,
  weather: 30,
  binPriority: 85,
  vehicleCapacity: 65,
};

// ─── ANIMATED NUMBER HOOK ─────────────────────────────────────────────────────

function useAnimatedNumber(target: number, duration = 1200, decimals = 0) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = 0;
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

// ─── SUB COMPONENTS ───────────────────────────────────────────────────────────

function FillBar({ value }: { value: number }) {
  const color = value > 80 ? '#ef4444' : value > 50 ? '#f59e0b' : value > 25 ? '#06b6d4' : '#10b981';
  return (
    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="h-full rounded-full"
        style={{ background: color, boxShadow: `0 0 6px ${color}50` }}
      />
    </div>
  );
}

function EfficiencyBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="h-full rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}99, ${color})`, boxShadow: `0 0 8px ${color}40` }}
      />
    </div>
  );
}

function WeightSlider({
  label,
  icon,
  value,
  onChange,
}: {
  label: string;
  icon: React.ReactNode;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
          {icon}
          <span>{label}</span>
        </div>
        <span className="text-[11px] font-semibold text-white/70">{value}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(90deg, #00d4aa ${value}%, rgba(255,255,255,0.05) ${value}%)`,
        }}
      />
    </div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

export default function RouteOptimization() {
  const [selectedAlgo, setSelectedAlgo] = useState('astar');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isOptimized, setIsOptimized] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [animPhase, setAnimPhase] = useState(0);
  const [weights, setWeights] = useState(weightDefaults);
  const svgRef = useRef<SVGSVGElement>(null);
  const [vehicleProgress, setVehicleProgress] = useState<number[]>([0, 0, 0, 0]);

  const handleOptimize = useCallback(() => {
    setIsOptimizing(true);
    setIsOptimized(false);
    setAnimPhase(0);
    setVehicleProgress([0, 0, 0, 0]);

    setTimeout(() => setAnimPhase(1), 600);
    setTimeout(() => setAnimPhase(2), 1400);
    setTimeout(() => {
      setIsOptimizing(false);
      setIsOptimized(true);
      setAnimPhase(3);
    }, 2200);
  }, []);

  useEffect(() => {
    if (animPhase < 3) return;
    let frame: number;
    const startTime = Date.now();
    const duration = 4000;
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const t = Math.min(elapsed / duration, 1);
      setVehicleProgress(routePaths.map(() => t));
      if (t < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [animPhase]);

  const handleCompare = useCallback(() => {
    setShowCompare((p) => !p);
  }, []);

  const algo = algorithmDetails[selectedAlgo];

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8 space-y-6 bg-mesh">
      {/* ─── HEADER ─────────────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-card p-5 md:p-6"
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center w-12 h-12 rounded-xl"
              style={{
                background: 'linear-gradient(135deg, #00d4aa, #7c3aed)',
                boxShadow: '0 4px 20px rgba(0, 212, 170, 0.3)',
              }}
            >
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold gradient-text">AI Route Optimization</h1>
              <p className="text-gray-400 text-sm mt-0.5">Intelligent multi-algorithm route planning</p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleOptimize}
              disabled={isOptimizing}
              className={cn(
                'flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300',
                isOptimizing
                  ? 'bg-purple-500/20 text-purple-300 cursor-wait'
                  : 'text-black hover:shadow-lg hover:shadow-green-500/20'
              )}
              style={
                !isOptimizing
                  ? { background: 'linear-gradient(135deg, #00d4aa, #00b894)' }
                  : undefined
              }
            >
              {isOptimizing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Calculating...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  Optimize Now
                </>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleCompare}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm border border-white/10 text-gray-300 hover:bg-white/[0.04] transition-all"
            >
              <GitCompare className="w-4 h-4" />
              Compare All
            </motion.button>
          </div>
        </div>

        {/* Algorithm Selector Pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          {algorithms.map((a) => (
            <motion.button
              key={a.id}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedAlgo(a.id)}
              className={cn(
                'px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 border',
                selectedAlgo === a.id
                  ? 'text-white border-transparent'
                  : 'text-gray-400 border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05]'
              )}
              style={
                selectedAlgo === a.id
                  ? { background: `${a.color}25`, borderColor: `${a.color}50`, color: a.color, boxShadow: `0 0 12px ${a.color}20` }
                  : undefined
              }
            >
              {a.name}
            </motion.button>
          ))}
        </div>
      </motion.header>

      {/* ─── MAIN LAYOUT: MAP + PARAMS ──────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* ─── VISUALIZATION MAP ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="glass-card p-5 xl:col-span-3 flex flex-col"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold flex items-center gap-2">
                <MapPin className="w-4 h-4 text-green-400" />
                Route Visualization
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">Waste collection city grid — 15 collection points</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] text-gray-500">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400" /> Low Fill</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-400" /> Medium</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400" /> High</span>
            </div>
          </div>

          <div className="relative flex-1 rounded-2xl overflow-hidden border border-white/[0.04]" style={{ background: 'rgba(0,8,20,0.8)' }}>
            <svg
              ref={svgRef}
              viewBox="0 0 620 420"
              className="w-full h-auto"
              style={{ minHeight: 320 }}
            >
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="nodeGlow">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                {algorithms.map((a) => (
                  <linearGradient key={a.id} id={`routeGrad-${a.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={a.color} stopOpacity={0.6} />
                    <stop offset="100%" stopColor={a.color} stopOpacity={1} />
                  </linearGradient>
                ))}
                <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                </pattern>
              </defs>

              {/* Grid Background */}
              <rect width="620" height="420" fill="url(#gridPattern)" />
              {/* Street grid lines */}
              {[70, 140, 210, 280, 350].map((y) => (
                <line key={`h${y}`} x1="0" y1={y} x2="620" y2={y} stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
              ))}
              {[120, 240, 360, 480].map((x) => (
                <line key={`v${x}`} x1={x} y1="0" x2={x} y2="420" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
              ))}

              {/* Route Lines */}
              {routePaths.map((path, ri) => {
                const color = algorithms.find((a) => a.id === selectedAlgo)?.color || routeColors[ri];
                const pts = path.map((idx) => nodes[idx]);
                const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
                const pathLen = pts.reduce((acc, p, i) => {
                  if (i === 0) return 0;
                  const prev = pts[i - 1];
                  return acc + Math.sqrt((p.x - prev.x) ** 2 + (p.y - prev.y) ** 2);
                }, 0);

                return (
                  <g key={ri}>
                    {/* Shadow */}
                    <path
                      d={pathD}
                      fill="none"
                      stroke={color}
                      strokeWidth={4}
                      strokeOpacity={0.1}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Main animated path */}
                    <motion.path
                      d={pathD}
                      fill="none"
                      stroke={color}
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={pathLen}
                      initial={{ strokeDashoffset: pathLen }}
                      animate={
                        animPhase >= 1
                          ? { strokeDashoffset: animPhase >= 3 ? 0 : 0 }
                          : { strokeDashoffset: pathLen }
                      }
                      transition={{
                        duration: animPhase >= 3 ? 2 : 1.5,
                        ease: 'easeInOut',
                        delay: ri * 0.3,
                      }}
                      filter="url(#glow)"
                      opacity={animPhase >= 1 ? 0.9 : 0.2}
                    />
                    {/* Dashed overlay */}
                    <motion.path
                      d={pathD}
                      fill="none"
                      stroke={color}
                      strokeWidth={1}
                      strokeOpacity={0.3}
                      strokeDasharray="6 8"
                      initial={{ strokeDashoffset: 0 }}
                      animate={{ strokeDashoffset: -100 }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    />

                    {/* Vehicle icon moving along route */}
                    {animPhase >= 2 && (
                      <motion.circle
                        r={5}
                        fill={color}
                        filter="url(#nodeGlow)"
                        initial={{
                          cx: pts[0].x,
                          cy: pts[0].y,
                        }}
                        animate={{
                          cx: pts.map((p) => p.x),
                          cy: pts.map((p) => p.y),
                        }}
                        transition={{
                          duration: animPhase >= 3 ? 4 : 2,
                          ease: 'linear',
                          repeat: Infinity,
                          delay: ri * 0.5,
                        }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {nodes.map((node) => {
                const fillColor = node.fill > 80 ? '#ef4444' : node.fill > 50 ? '#f59e0b' : node.fill > 25 ? '#06b6d4' : '#10b981';
                const nodeColor = animPhase >= 1 ? fillColor : 'rgba(255,255,255,0.15)';
                return (
                  <g key={node.id}>
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={18}
                      fill={`${nodeColor}15`}
                      stroke={nodeColor}
                      strokeWidth={1.5}
                      strokeOpacity={0.4}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4, delay: node.id * 0.05 }}
                    />
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={11}
                      fill={`${nodeColor}30`}
                      stroke={nodeColor}
                      strokeWidth={2}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: node.id * 0.05 + 0.1, type: 'spring' }}
                      filter="url(#nodeGlow)"
                    />
                    <text
                      x={node.x}
                      y={node.y + 1}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize="9"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      {node.label}
                    </text>
                    {/* Fill level indicator */}
                    <motion.text
                      x={node.x}
                      y={node.y + 26}
                      textAnchor="middle"
                      fill={nodeColor}
                      fontSize="8"
                      fontFamily="monospace"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: animPhase >= 1 ? 1 : 0 }}
                      transition={{ delay: 0.5 + node.id * 0.03 }}
                    >
                      {node.fill}%
                    </motion.text>
                  </g>
                );
              })}

              {/* Stats Overlay */}
              {animPhase >= 2 && (
                <g>
                  {routeStats.map((stat, i) => {
                    const color = routeColors[i];
                    const yBase = 20 + i * 22;
                    return (
                      <motion.g
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.15 }}
                      >
                        <rect
                          x={10}
                          y={yBase}
                          width={220}
                          height={18}
                          rx={4}
                          fill="rgba(0,0,0,0.6)"
                          stroke={color}
                          strokeWidth={0.5}
                          strokeOpacity={0.3}
                        />
                        <circle cx={22} cy={yBase + 9} r={3} fill={color} />
                        <text x={30} y={yBase + 13} fill="white" fontSize="9" fontFamily="monospace" opacity={0.9}>
                          Route {i + 1}: {stat.distance} km | {stat.time} min | {stat.stops} stops
                        </text>
                      </motion.g>
                    );
                  })}
                </g>
              )}
            </svg>

            {/* Optimization loading overlay */}
            <AnimatePresence>
              {isOptimizing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm"
                >
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 className="w-10 h-10 text-green-400 animate-spin" />
                    <div className="text-sm font-semibold text-white/80">Running {algorithms.find((a) => a.id === selectedAlgo)?.name} algorithm...</div>
                    <div className="flex gap-1.5 mt-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 rounded-full bg-green-400"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Success badge */}
            <AnimatePresence>
              {isOptimized && !isOptimizing && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute top-3 right-3 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', color: '#10b981' }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Routes Optimized
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ─── OPTIMIZATION PARAMETERS ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="glass-card p-5 xl:col-span-1 flex flex-col"
        >
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="w-4 h-4 text-purple-400" />
            <h3 className="text-base font-semibold">Parameters</h3>
          </div>

          <div className="space-y-4 flex-1">
            <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Optimization Weights</div>
            <WeightSlider label="Distance" icon={<MapPin className="w-3 h-3" />} value={weights.distance} onChange={(v) => setWeights((w) => ({ ...w, distance: v }))} />
            <WeightSlider label="Time" icon={<Clock className="w-3 h-3" />} value={weights.time} onChange={(v) => setWeights((w) => ({ ...w, time: v }))} />
            <WeightSlider label="Fuel" icon={<Fuel className="w-3 h-3" />} value={weights.fuel} onChange={(v) => setWeights((w) => ({ ...w, fuel: v }))} />

            <div className="h-px bg-white/5 my-2" />

            <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">External Factors</div>
            <WeightSlider label="Traffic Weight" icon={<TrendingUp className="w-3 h-3" />} value={weights.traffic} onChange={(v) => setWeights((w) => ({ ...w, traffic: v }))} />
            <WeightSlider label="Weather Weight" icon={<CloudRain className="w-3 h-3" />} value={weights.weather} onChange={(v) => setWeights((w) => ({ ...w, weather: v }))} />
            <WeightSlider label="Bin Priority" icon={<Boxes className="w-3 h-3" />} value={weights.binPriority} onChange={(v) => setWeights((w) => ({ ...w, binPriority: v }))} />
            <WeightSlider label="Vehicle Capacity" icon={<Truck className="w-3 h-3" />} value={weights.vehicleCapacity} onChange={(v) => setWeights((w) => ({ ...w, vehicleCapacity: v }))} />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleOptimize}
            className="mt-4 w-full py-2.5 rounded-xl text-sm font-semibold text-black flex items-center justify-center gap-2"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)' }}
          >
            <Play className="w-3.5 h-3.5" />
            Apply Weights
          </motion.button>

          {/* Quick Stats */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-lg bg-white/[0.02] text-center">
              <p className="text-lg font-bold text-green-400">{algo.quality}</p>
              <p className="text-[9px] text-gray-500">Quality Score</p>
            </div>
            <div className="p-2.5 rounded-lg bg-white/[0.02] text-center">
              <p className="text-lg font-bold text-purple-400">{algo.execTime}</p>
              <p className="text-[9px] text-gray-500">Exec Time</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ─── ROUTE COMPARISON TABLE ─────────────────────────────────── */}
      <AnimatePresence>
        {showCompare && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden"
          >
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-semibold flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-cyan-400" />
                    Route Comparison
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">Side-by-side performance analysis of all optimized routes</p>
                </div>
              </div>

              <div className="overflow-x-auto -mx-5 px-5">
                <table className="w-full text-xs min-w-[700px]">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-left py-3 px-3 text-gray-500 font-semibold">Route</th>
                      <th className="text-left py-3 px-3 text-gray-500 font-semibold">Algorithm</th>
                      <th className="text-left py-3 px-3 text-gray-500 font-semibold">Distance</th>
                      <th className="text-left py-3 px-3 text-gray-500 font-semibold">Time</th>
                      <th className="text-left py-3 px-3 text-gray-500 font-semibold">Stops</th>
                      <th className="text-left py-3 px-3 text-gray-500 font-semibold">Fuel</th>
                      <th className="text-left py-3 px-3 text-gray-500 font-semibold">Efficiency</th>
                      <th className="text-left py-3 px-3 text-gray-500 font-semibold">Status</th>
                      <th className="text-left py-3 px-3 text-gray-500 font-semibold">Vehicle</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRoutes.map((r, i) => (
                      <motion.tr
                        key={r.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: r.color }} />
                            <div>
                              <span className="font-semibold text-gray-200 block">{r.id}</span>
                              <span className="text-[10px] text-gray-500">{r.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-gray-300">{r.algorithm}</td>
                        <td className="py-3 px-3 text-gray-300 font-mono">{r.distance}</td>
                        <td className="py-3 px-3 text-gray-300 font-mono">{r.time}</td>
                        <td className="py-3 px-3 text-gray-300 text-center">{r.stops}</td>
                        <td className="py-3 px-3 text-gray-300 font-mono">{r.fuel}</td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <EfficiencyBar value={r.efficiency} color={r.color} />
                            <span className="text-gray-300 font-mono w-8 text-right">{r.efficiency}</span>
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={cn(
                              'text-[10px] px-2 py-0.5 rounded-full font-medium capitalize',
                              getStatusColor(r.status)
                            )}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-gray-400 font-mono">{r.vehicle}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── ALGORITHM PERFORMANCE PANEL ───────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="glass-card p-5"
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-semibold flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              Algorithm Performance
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">Comparative analysis of all routing algorithms</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {algorithms.map((a, i) => {
            const d = algorithmDetails[a.id];
            const isSelected = selectedAlgo === a.id;
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                onClick={() => setSelectedAlgo(a.id)}
                className={cn(
                  'p-4 rounded-xl border cursor-pointer transition-all duration-300',
                  isSelected
                    ? 'border-white/10 bg-white/[0.04]'
                    : 'border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03]'
                )}
                style={isSelected ? { boxShadow: `0 0 20px ${a.color}10` } : undefined}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: a.color }} />
                  <span className="text-xs font-bold text-gray-200">{a.name}</span>
                </div>

                <div className="space-y-2.5">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-gray-500">Route Quality</span>
                      <span className="text-[10px] font-semibold text-gray-300">{d.quality}/100</span>
                    </div>
                    <EfficiencyBar value={d.quality} color={a.color} />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-gray-500">Fuel Efficiency</span>
                      <span className="text-[10px] font-semibold text-gray-300">{d.fuelEff}/100</span>
                    </div>
                    <EfficiencyBar value={d.fuelEff} color="#10b981" />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-gray-500">Time Efficiency</span>
                      <span className="text-[10px] font-semibold text-gray-300">{d.timeEff}/100</span>
                    </div>
                    <EfficiencyBar value={d.timeEff} color="#3b82f6" />
                  </div>

                  <div className="pt-2 border-t border-white/5">
                    <div className="flex items-center gap-1 mb-1">
                      <Zap className="w-2.5 h-2.5 text-gray-500" />
                      <span className="text-[10px] text-gray-500">Exec: {d.execTime}</span>
                    </div>
                    <p className="text-[9px] text-gray-500 leading-relaxed">{d.bestFor}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Cross-algorithm comparison bars */}
        <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
          <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold mb-3">Cross-Algorithm Quality Comparison</div>
          <div className="space-y-2">
            {algorithms.map((a) => {
              const d = algorithmDetails[a.id];
              return (
                <div key={a.id} className="flex items-center gap-3">
                  <span className="text-[10px] text-gray-400 w-24 shrink-0 text-right">{a.name}</span>
                  <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${d.quality}%` }}
                      transition={{ duration: 1.2, delay: 0.5 }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${a.color}80, ${a.color})` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono font-bold w-8 text-right" style={{ color: a.color }}>
                    {d.quality}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* ─── FOOTER ────────────────────────────────────────────────── */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center py-4 text-xs text-gray-600"
      >
        <p>EcoRoute AI Route Optimizer — Multi-algorithm intelligent routing engine</p>
      </motion.footer>
    </div>
  );
}
