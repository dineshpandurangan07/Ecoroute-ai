'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  Eye,
  Zap,
  Check,
  ChevronRight,
  Award,
  Leaf,
  Truck,
  MapPin,
  BarChart3,
  Users,
  Star,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const STEPS = [
  {
    id: 1,
    title: 'Citizen Reports Waste',
    description: 'A citizen spots illegal dumping and reports it via the mobile app.',
    icon: MapPin,
    color: '#00d4aa',
  },
  {
    id: 2,
    title: 'AI Image Analysis',
    description: 'Our AI model analyzes the photo to classify waste type and estimate volume.',
    icon: Eye,
    color: '#8b5cf6',
  },
  {
    id: 3,
    title: 'Severity Assessment',
    description: 'AI determines the urgency and environmental risk of the reported waste.',
    icon: Zap,
    color: '#f59e0b',
  },
  {
    id: 4,
    title: 'Smart Route Generation',
    description: 'Optimal collection route is generated considering traffic and priorities.',
    icon: MapPin,
    color: '#06b6d4',
  },
  {
    id: 5,
    title: 'Vehicle Dispatch',
    description: 'Nearest available vehicle is automatically assigned and dispatched.',
    icon: Truck,
    color: '#10b981',
  },
  {
    id: 6,
    title: 'Real-Time Tracking',
    description: 'Municipality monitors the collection vehicle in real-time on the map.',
    icon: Eye,
    color: '#3b82f6',
  },
  {
    id: 7,
    title: 'Collection Complete',
    description: 'Waste is collected and the bin status is updated to empty.',
    icon: Check,
    color: '#22c55e',
  },
  {
    id: 8,
    title: 'Dashboard Update',
    description: 'All analytics dashboards reflect the latest collection data instantly.',
    icon: BarChart3,
    color: '#8b5cf6',
  },
  {
    id: 9,
    title: 'CO₂ Savings',
    description: 'Environmental impact is calculated: fuel saved and emissions reduced.',
    icon: Leaf,
    color: '#10b981',
  },
  {
    id: 10,
    title: 'Citizen Rewards',
    description: 'The reporting citizen earns eco-coins and unlocks a sustainability badge.',
    icon: Award,
    color: '#f59e0b',
  },
  {
    id: 11,
    title: 'Predictive Analytics',
    description: 'AI predicts future waste generation patterns for proactive planning.',
    icon: Zap,
    color: '#06b6d4',
  },
  {
    id: 12,
    title: 'Sustainability Score',
    description: 'The city\'s overall green score improves from 82 to 87 out of 100.',
    icon: Star,
    color: '#22c55e',
  },
];

const SPEED_OPTIONS = [1, 2, 3] as const;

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

function Confetti() {
  const particles = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 2,
    duration: Math.random() * 2 + 2,
    size: Math.random() * 6 + 3,
    color: ['#22c55e', '#f59e0b', '#8b5cf6', '#06b6d4', '#ef4444', '#ec4899'][
      Math.floor(Math.random() * 6)
    ],
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-50">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            left: `${p.x}%`,
            top: '-5%',
          }}
          initial={{ y: '-10%', rotate: 0, opacity: 1 }}
          animate={{
            y: '110%',
            rotate: 720,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'linear',
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
}

function GlowOrb({ color, size = 200 }: { color: string; size?: number }) {
  return (
    <motion.div
      className="absolute rounded-full blur-3xl opacity-20 pointer-events-none"
      style={{ width: size, height: size, backgroundColor: color }}
      animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

function StepOneView() {
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <motion.div
        className="w-52 h-96 rounded-3xl border-2 border-white/20 bg-gray-900/80 p-3 flex flex-col relative overflow-hidden"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="h-8 flex items-center justify-center">
          <div className="w-20 h-1.5 rounded-full bg-white/20" />
        </div>
        <div className="flex-1 rounded-xl bg-gray-800/60 p-3 flex flex-col gap-2">
          <div className="text-xs text-gray-400 font-medium">New Waste Report</div>
          <motion.div
            className="w-full h-24 rounded-lg bg-gray-700/40 border border-dashed border-white/20 flex items-center justify-center"
            animate={{ borderColor: ['rgba(255,255,255,0.2)', 'rgba(0,212,170,0.5)', 'rgba(255,255,255,0.2)'] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <motion.div
              className="text-2xl"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-8 h-8 rounded bg-emerald-500/30 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-emerald-400" />
              </div>
            </motion.div>
          </motion.div>
          <div className="text-xs text-gray-500">Photo captured ✓</div>
          <motion.div
            className="flex items-center gap-2 text-xs text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="w-3 h-3 rounded-full bg-emerald-500/40" />
            GPS: 12.9716° N, 77.5946° E
          </motion.div>
          <motion.div
            className="mt-auto w-full h-9 rounded-lg bg-emerald-500 flex items-center justify-center text-xs font-semibold text-white"
            initial={{ scale: 0.8 }}
            animate={{ scale: [0.8, 1.05, 1] }}
            transition={{ delay: 0.8, duration: 0.4 }}
          >
            Submit Report
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function StepTwoView() {
  const confidence = useAnimatedNumber(94, 1800);
  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <motion.div
        className="w-64 h-64 rounded-2xl bg-gray-800/60 border border-white/10 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded bg-gray-700/60 flex items-center justify-center">
            <MapPin className="w-10 h-10 text-gray-500" />
          </div>
        </div>
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-violet-500/30 to-transparent"
          initial={{ y: '-100%' }}
          animate={{ y: '100%' }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute top-3 left-3 text-xs font-mono text-violet-400 bg-violet-500/20 px-2 py-1 rounded">
          SCANNING...
        </div>
      </motion.div>
      <div className="w-full max-w-xs space-y-3">
        <div className="text-sm font-semibold text-gray-200">Detection Results</div>
        {['Plastic Waste', 'Volume: ~15kg', 'Hazard Level: Low'].map((text, i) => (
          <motion.div
            key={text}
            className="flex items-center gap-2 text-xs text-gray-400"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.2 }}
          >
            <Check className="w-3 h-3 text-violet-400" />
            {text}
          </motion.div>
        ))}
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-400">Confidence</span>
            <span className="text-violet-400 font-semibold">{confidence}%</span>
          </div>
          <div className="h-2 bg-gray-700/60 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-400"
              initial={{ width: '0%' }}
              animate={{ width: `${confidence}%` }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StepThreeView() {
  const [gaugeAngle, setGaugeAngle] = useState(-90);
  useEffect(() => {
    const timer = setTimeout(() => setGaugeAngle(60), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <motion.div
        className="relative w-48 h-28 overflow-hidden"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <svg viewBox="0 0 200 110" className="w-full h-full">
          <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" strokeLinecap="round" />
          <path d="M 10 100 A 90 90 0 0 1 70 25" fill="none" stroke="#22c55e" strokeWidth="12" strokeLinecap="round" />
          <path d="M 70 25 A 90 90 0 0 1 130 25" fill="none" stroke="#f59e0b" strokeWidth="12" strokeLinecap="round" />
          <path d="M 130 25 A 90 90 0 0 1 190 100" fill="none" stroke="#ef4444" strokeWidth="12" strokeLinecap="round" />
          <motion.line
            x1="100"
            y1="100"
            x2="100"
            y2="20"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ rotate: -90 }}
            animate={{ rotate: gaugeAngle }}
            style={{ transformOrigin: '100px 100px' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
          <circle cx="100" cy="100" r="5" fill="white" />
        </svg>
        <div className="absolute bottom-0 left-0 text-xs text-green-400 font-medium">Low</div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-xs text-amber-400 font-medium">Med</div>
        <div className="absolute bottom-0 right-0 text-xs text-red-400 font-medium">High</div>
      </motion.div>
      <motion.div
        className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 rounded-xl px-5 py-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <Zap className="w-5 h-5 text-amber-400" />
        <div>
          <div className="text-sm font-bold text-amber-300">Priority: HIGH</div>
          <div className="text-xs text-amber-400/60">Environmental Risk Detected</div>
        </div>
      </motion.div>
    </div>
  );
}

function StepFourView() {
  const stops = [
    { x: 20, y: 70 },
    { x: 35, y: 30 },
    { x: 55, y: 55 },
    { x: 75, y: 25 },
    { x: 90, y: 60 },
  ];

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="w-full max-w-md h-56 rounded-2xl bg-gray-800/60 border border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute h-px bg-white/30"
              style={{ top: `${12 + i * 12}%`, left: 0, right: 0 }}
            />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-px bg-white/30"
              style={{ left: `${15 + i * 14}%`, top: 0, bottom: 0 }}
            />
          ))}
        </div>
        <svg className="absolute inset-0 w-full h-full">
          <motion.path
            d={`M ${stops.map((s) => `${s.x}% ${s.y}%`).join(' L ')}`}
            fill="none"
            stroke="#00d4aa"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1000"
            initial={{ strokeDashoffset: 1000 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2.5, ease: 'easeInOut' }}
          />
        </svg>
        {stops.map((stop, i) => (
          <motion.div
            key={i}
            className="absolute w-5 h-5 -ml-2.5 -mt-2.5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[8px] font-bold text-white"
            style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 + i * 0.4, type: 'spring' }}
          >
            {i + 1}
          </motion.div>
        ))}
      </div>
      <div className="flex items-center gap-2 text-xs text-emerald-400">
        <Route className="w-4 h-4" />
        <span>5 stops · 12.3 km · Est. 45 min</span>
      </div>
    </div>
  );
}

function Route({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="6" cy="19" r="3" />
      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
      <circle cx="18" cy="5" r="3" />
    </svg>
  );
}

function StepFiveView() {
  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <motion.div
        className="w-full max-w-sm rounded-2xl bg-gray-800/60 border border-white/10 p-5 space-y-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
            <Truck className="w-7 h-7 text-emerald-400" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">Vehicle #EV-07</div>
            <div className="text-xs text-gray-400">Electric Collection Truck</div>
          </div>
          <motion.div
            className="ml-auto px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-xs font-semibold text-emerald-400"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: 'spring' }}
          >
            Active
          </motion.div>
        </div>
        <div className="h-px bg-white/10" />
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <div className="text-gray-500">Driver</div>
            <motion.div
              className="text-gray-200 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Rajesh K.
            </motion.div>
          </div>
          <div>
            <div className="text-gray-500">ETA to Site</div>
            <motion.div
              className="text-gray-200 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              12 min
            </motion.div>
          </div>
          <div>
            <div className="text-gray-500">Battery</div>
            <div className="flex items-center gap-1.5">
              <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-emerald-500 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '87%' }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                />
              </div>
              <span className="text-gray-200 font-medium">87%</span>
            </div>
          </div>
          <div>
            <div className="text-gray-500">Capacity</div>
            <div className="text-gray-200 font-medium">2.5 tons</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function StepSixView() {
  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="w-full max-w-md h-56 rounded-2xl bg-gray-800/60 border border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="absolute h-px bg-white/20" style={{ top: `${20 + i * 15}%`, left: 0, right: 0 }} />
          ))}
        </div>
        <motion.div
          className="absolute w-8 h-8 -ml-4 -mt-4 z-10"
          initial={{ left: '10%', top: '50%' }}
          animate={{ left: '85%', top: '35%' }}
          transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity }}
        >
          <div className="w-full h-full rounded-full bg-emerald-500/30 flex items-center justify-center">
            <Truck className="w-4 h-4 text-emerald-300" />
          </div>
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-emerald-400/50"
            animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
        <motion.div
          className="absolute left-[85%] top-[35%] -ml-2.5 -mt-2.5 w-5 h-5 rounded-full bg-red-500 border-2 border-white z-10"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1, 1.1, 1] }}
          transition={{ delay: 0.3, duration: 0.5 }}
        />
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-gray-300">Live Tracking · 3.2 km remaining</span>
        </div>
      </div>
    </div>
  );
}

function StepSevenView() {
  const level = useAnimatedNumber(0, 2000);

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <motion.div
        className="flex items-end gap-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="text-xs text-gray-500 font-medium">Before</div>
          <div className="w-16 h-28 rounded-lg bg-gray-800/60 border border-white/10 relative overflow-hidden">
            <motion.div
              className="absolute bottom-0 left-0 right-0 bg-amber-500/40"
              initial={{ height: '80%' }}
              animate={{ height: '80%' }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-amber-300">
              80%
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <ChevronRight className="w-6 h-6 text-emerald-400" />
        </motion.div>
        <div className="flex flex-col items-center gap-2">
          <div className="text-xs text-gray-500 font-medium">After</div>
          <div className="w-16 h-28 rounded-lg bg-gray-800/60 border border-white/10 relative overflow-hidden">
            <div className="absolute bottom-0 left-0 right-0 h-0 bg-emerald-500/40" />
          </div>
        </div>
      </motion.div>
      <motion.div
        className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-5 py-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 1.5, type: 'spring' }}
        >
          <Check className="w-6 h-6 text-emerald-400" />
        </motion.div>
        <div>
          <div className="text-sm font-bold text-emerald-300">Collection Successful</div>
          <div className="text-xs text-emerald-400/60">Bin emptied · Status updated</div>
        </div>
      </motion.div>
    </div>
  );
}

function StepEightView() {
  const collected = useAnimatedNumber(247, 1500);
  const routes = useAnimatedNumber(15, 1200);
  const efficiency = useAnimatedNumber(94, 1400);

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="grid grid-cols-3 gap-3 w-full max-w-md">
        {[
          { label: 'Today Collected', value: collected, suffix: '', color: 'emerald' },
          { label: 'Active Routes', value: routes, suffix: '', color: 'blue' },
          { label: 'Efficiency', value: efficiency, suffix: '%', color: 'violet' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="rounded-xl bg-gray-800/60 border border-white/10 p-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <motion.div
              className={cn('text-2xl font-bold', {
                'text-emerald-400': stat.color === 'emerald',
                'text-blue-400': stat.color === 'blue',
                'text-violet-400': stat.color === 'violet',
              })}
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + i * 0.2, type: 'spring' }}
            >
              {stat.value}{stat.suffix}
            </motion.div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>
      <div className="w-full max-w-md h-24 rounded-xl bg-gray-800/60 border border-white/10 p-3 flex items-end gap-1">
        {Array.from({ length: 12 }).map((_, i) => {
          const height = Math.random() * 60 + 20;
          return (
            <motion.div
              key={i}
              className="flex-1 rounded-t bg-emerald-500/50"
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: 'easeOut' }}
            />
          );
        })}
      </div>
    </div>
  );
}

function StepNineView() {
  const fuel = useAnimatedNumber(120, 1800);
  const co2 = useAnimatedNumber(450, 2000);

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        <motion.div
          className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-5 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Leaf className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
          <div className="text-3xl font-bold text-emerald-300">{fuel}</div>
          <div className="text-xs text-emerald-400/60 mt-1">Liters Fuel Saved</div>
        </motion.div>
        <motion.div
          className="rounded-xl bg-blue-500/10 border border-blue-500/20 p-5 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Zap className="w-8 h-8 text-blue-400 mx-auto mb-2" />
          <div className="text-3xl font-bold text-blue-300">{co2}</div>
          <div className="text-xs text-blue-400/60 mt-1">kg CO₂ Reduced</div>
        </motion.div>
      </div>
      <motion.div
        className="w-full max-w-sm h-10 rounded-full bg-gray-800/60 border border-white/10 overflow-hidden relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500/60 to-emerald-400/60 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: '72%' }}
          transition={{ delay: 0.8, duration: 1.5, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white">
          72% more efficient than traditional routes
        </div>
      </motion.div>
    </div>
  );
}

function StepTenView() {
  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <motion.div
        className="flex items-center gap-4 bg-amber-500/10 border border-amber-500/20 rounded-xl px-6 py-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div
          className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Star className="w-7 h-7 text-amber-400" />
        </motion.div>
        <div>
          <div className="text-sm font-bold text-amber-300">+50 Eco Coins Earned!</div>
          <div className="text-xs text-amber-400/60">For responsible waste reporting</div>
        </div>
      </motion.div>
      <motion.div
        className="flex items-center gap-3 bg-violet-500/10 border border-violet-500/20 rounded-xl px-5 py-3"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Award className="w-6 h-6 text-violet-400" />
        <div>
          <div className="text-sm font-bold text-violet-300">Badge Unlocked!</div>
          <div className="text-xs text-violet-400/60">Eco Warrior Level 3</div>
        </div>
      </motion.div>
      <div className="flex items-center gap-3 text-xs text-gray-400">
        <Users className="w-4 h-4" />
        <span>1,250 citizens engaged this month</span>
      </div>
    </div>
  );
}

function StepElevenView() {
  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="w-full max-w-md h-44 rounded-xl bg-gray-800/60 border border-white/10 p-4 relative overflow-hidden">
        <div className="text-xs text-gray-400 mb-2 font-medium">7-Day Waste Forecast</div>
        <svg className="w-full h-full" viewBox="0 0 300 100">
          <motion.path
            d="M 0 80 Q 40 60 75 50 T 150 35 T 225 45 T 300 25"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2"
            strokeDasharray="500"
            initial={{ strokeDashoffset: 500 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
          <motion.path
            d="M 0 80 Q 40 60 75 50 T 150 35 T 225 45 T 300 25 L 300 100 L 0 100 Z"
            fill="url(#forecastGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 1.5 }}
          />
          <defs>
            <linearGradient id="forecastGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-2 w-full max-w-md">
        {[
          { day: 'Mon', value: '4.2t', trend: '+5%' },
          { day: 'Wed', value: '3.8t', trend: '-8%' },
          { day: 'Fri', value: '5.1t', trend: '+12%' },
        ].map((pred, i) => (
          <motion.div
            key={pred.day}
            className="rounded-lg bg-cyan-500/10 border border-cyan-500/20 p-3 text-center"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 0.15 }}
          >
            <div className="text-xs text-cyan-400/60">{pred.day}</div>
            <div className="text-sm font-bold text-cyan-300">{pred.value}</div>
            <div className={cn('text-xs font-medium', pred.trend.startsWith('+') ? 'text-amber-400' : 'text-emerald-400')}>
              {pred.trend}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function StepTwelveView() {
  const [score, setScore] = useState(82);
  useEffect(() => {
    const timer = setTimeout(() => setScore(87), 600);
    return () => clearTimeout(timer);
  }, []);

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const oldOffset = circumference - (82 / 100) * circumference;
  const newOffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-5 w-full relative">
      <Confetti />
      <div className="relative" style={{ width: 180, height: 180 }}>
        <svg width={180} height={180} className="-rotate-90">
          <circle cx={90} cy={90} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={12} />
          <motion.circle
            cx={90}
            cy={90}
            r={radius}
            fill="none"
            stroke="url(#greenGrad)"
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: oldOffset }}
            animate={{ strokeDashoffset: newOffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#00d4aa" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            className="text-4xl font-bold text-emerald-300"
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
          >
            {score}
          </motion.div>
          <div className="text-xs text-gray-400">/100</div>
        </div>
      </div>
      <motion.div
        className="flex items-center gap-2 text-sm text-emerald-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <TrendingUp className="w-4 h-4" />
        <span className="font-semibold">+5 points improvement</span>
      </motion.div>
    </div>
  );
}

function TrendingUp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

const STEP_VIEWS: Record<number, () => React.JSX.Element> = {
  1: StepOneView,
  2: StepTwoView,
  3: StepThreeView,
  4: StepFourView,
  5: StepFiveView,
  6: StepSixView,
  7: StepSevenView,
  8: StepEightView,
  9: StepNineView,
  10: StepTenView,
  11: StepElevenView,
  12: StepTwelveView,
};

export default function DemoMode() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [speed, setSpeed] = useState<1 | 2 | 3>(1);
  const [showImpact, setShowImpact] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const intervalMs = 5000 / speed;

  const goToStep = useCallback((step: number) => {
    setCurrentStep(step);
    setShowImpact(step > 12);
  }, []);

  const nextStep = useCallback(() => {
    if (currentStep >= 12) {
      setShowImpact(true);
      setIsPlaying(false);
    } else {
      setCurrentStep((s) => s + 1);
    }
  }, [currentStep]);

  const restart = useCallback(() => {
    setCurrentStep(1);
    setShowImpact(false);
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (isPlaying && !showImpact) {
      timerRef.current = setInterval(nextStep, intervalMs);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, nextStep, intervalMs, showImpact]);

  const progress = showImpact ? 100 : ((currentStep - 1) / 12) * 100;
  const currentStepData = STEPS[currentStep - 1];
  const StepView = currentStepData ? STEP_VIEWS[currentStepData.id] : null;

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-white relative overflow-hidden">
      <GlowOrb color="#00d4aa" size={400} />
      <GlowOrb color="#8b5cf6" size={300} />

      <motion.div
        className="fixed top-0 left-0 right-0 z-40 bg-[#0d1424]/90 backdrop-blur-xl border-b border-white/5"
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={() => { nextStep(); }}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
              disabled={showImpact}
            >
              <SkipForward className="w-4 h-4" />
            </button>
            <button
              onClick={restart}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 flex items-center gap-4">
            <div className="text-sm text-gray-400 whitespace-nowrap">
              Step {showImpact ? 12 : currentStep} of 12
            </div>
            <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div className="text-sm font-medium text-emerald-400 whitespace-nowrap">
              {showImpact ? 'Demo Complete' : currentStepData?.title}
            </div>
          </div>

          <div className="flex items-center gap-1">
            {SPEED_OPTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                  speed === s
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'text-gray-500 hover:text-gray-300 border border-transparent'
                )}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="flex pt-20 min-h-screen">
        <div className="flex-1 flex items-center justify-center p-8">
          <AnimatePresence mode="wait">
            {showImpact ? (
              <motion.div
                key="impact"
                className="w-full max-w-2xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Confetti />
                <div className="text-center mb-8">
                  <motion.div
                    className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-5 py-2 mb-4"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Award className="w-5 h-5 text-emerald-400" />
                    <span className="text-sm font-semibold text-emerald-300">Hackathon Demo Complete!</span>
                  </motion.div>
                  <motion.h2
                    className="text-3xl font-bold text-white mb-2"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Impact Summary
                  </motion.h2>
                  <motion.p
                    className="text-gray-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    Everything the AI handled in a single waste report lifecycle
                  </motion.p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: Truck, label: 'Waste Collected', value: '2.5 tons', color: 'emerald' },
                    { icon: Leaf, label: 'CO₂ Reduced', value: '450 kg', color: 'green' },
                    { icon: Zap, label: 'Fuel Saved', value: '120 liters', color: 'amber' },
                    { icon: Users, label: 'Citizens Engaged', value: '1,250', color: 'blue' },
                    { icon: MapPin, label: 'Routes Optimized', value: '15', color: 'cyan' },
                    { icon: BarChart3, label: 'Time Saved', value: '8.5 hours', color: 'violet' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      className="rounded-xl bg-white/5 border border-white/10 p-4 text-center"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                    >
                      <item.icon className={cn('w-6 h-6 mx-auto mb-2', {
                        'text-emerald-400': item.color === 'emerald' || item.color === 'green',
                        'text-amber-400': item.color === 'amber',
                        'text-blue-400': item.color === 'blue',
                        'text-cyan-400': item.color === 'cyan',
                        'text-violet-400': item.color === 'violet',
                      })} />
                      <div className="text-lg font-bold text-white">{item.value}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{item.label}</div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="mt-8 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.8 }}
                >
                  <button
                    onClick={restart}
                    className="px-6 py-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-semibold hover:bg-emerald-500/30 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4 inline mr-2" />
                    Restart Demo
                  </button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key={currentStep}
                className="w-full max-w-xl"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
              >
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${currentStepData?.color}20` }}
                    >
                      {currentStepData && <currentStepData.icon className="w-5 h-5" style={{ color: currentStepData.color }} />}
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-medium">Step {currentStep}</div>
                      <h2 className="text-xl font-bold text-white">{currentStepData?.title}</h2>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 ml-13">{currentStepData?.description}</p>
                </div>

                <div className="rounded-2xl bg-white/[0.02] border border-white/5 p-6 min-h-[320px] flex items-center justify-center">
                  {StepView && <StepView />}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-72 border-l border-white/5 bg-white/[0.01] p-5 flex flex-col gap-2 overflow-y-auto max-h-screen pt-20">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Demo Timeline</div>
          {STEPS.map((step) => {
            const isCompleted = step.id < currentStep || showImpact;
            const isCurrent = step.id === currentStep && !showImpact;
            const isUpcoming = step.id > currentStep && !showImpact;

            return (
              <button
                key={step.id}
                onClick={() => goToStep(step.id)}
                className={cn(
                  'flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200',
                  isCurrent && 'bg-emerald-500/10 border border-emerald-500/30 shadow-[0_0_20px_rgba(0,212,170,0.1)]',
                  isCompleted && 'bg-white/[0.02]',
                  isUpcoming && 'opacity-40'
                )}
              >
                <div
                  className={cn(
                    'w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold',
                    isCompleted && 'bg-emerald-500/20 text-emerald-400',
                    isCurrent && 'bg-emerald-500/30 text-emerald-300',
                    isUpcoming && 'bg-white/5 text-gray-500'
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    step.id
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div
                    className={cn(
                      'text-xs font-medium truncate',
                      isCurrent ? 'text-emerald-300' : isCompleted ? 'text-gray-300' : 'text-gray-500'
                    )}
                  >
                    {step.title}
                  </div>
                </div>
                {isCurrent && (
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"
                    animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
