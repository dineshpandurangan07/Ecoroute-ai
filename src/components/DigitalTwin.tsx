'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Trash2,
  Truck,
  Thermometer,
  Users,
  AlertTriangle,
  Eye,
  EyeOff,
  RotateCcw,
  Box,
  Layers,
  Info,
  X,
  ChevronDown,
  ChevronRight,
  Maximize2,
  Minimize2,
  Zap,
  Wind,
  Droplets,
  BarChart3,
  Navigation,
  Shield,
  Map,
} from 'lucide-react';



interface BuildingData {
  id: number;
  x: number;
  y: number;
  width: number;
  depth: number;
  height: number;
  color: string;
  type: 'residential' | 'commercial' | 'industrial' | 'park' | 'water';
  name: string;
  population: number;
}

interface BinData {
  id: number;
  x: number;
  y: number;
  fillLevel: number;
  status: 'normal' | 'filling' | 'overflow';
  type: string;
}

interface VehicleData {
  id: number;
  name: string;
  path: { x: number; y: number }[];
  speed: number;
  color: string;
  progress: number;
}

interface ReportData {
  id: number;
  x: number;
  y: number;
  severity: 'high' | 'medium' | 'low';
  title: string;
}

const buildings: BuildingData[] = [
  { id: 1, x: 80, y: 100, width: 50, depth: 40, height: 120, color: '#374151', type: 'residential', name: 'Skyline Tower A', population: 320 },
  { id: 2, x: 160, y: 80, width: 60, depth: 45, height: 180, color: '#4b5563', type: 'commercial', name: 'Metro Plaza', population: 0 },
  { id: 3, x: 250, y: 120, width: 45, depth: 35, height: 90, color: '#6b7280', type: 'residential', name: 'Green Heights', population: 210 },
  { id: 4, x: 340, y: 90, width: 55, depth: 50, height: 150, color: '#374151', type: 'commercial', name: 'Tech Hub', population: 0 },
  { id: 5, x: 420, y: 130, width: 40, depth: 30, height: 70, color: '#9ca3af', type: 'residential', name: 'Sunset Homes', population: 150 },
  { id: 6, x: 100, y: 200, width: 70, depth: 55, height: 200, color: '#1f2937', type: 'industrial', name: 'Factory Complex', population: 0 },
  { id: 7, x: 210, y: 220, width: 50, depth: 40, height: 110, color: '#4b5563', type: 'residential', name: 'Park View', population: 280 },
  { id: 8, x: 310, y: 210, width: 65, depth: 45, height: 160, color: '#374151', type: 'commercial', name: 'Mall Central', population: 0 },
  { id: 9, x: 400, y: 190, width: 45, depth: 35, height: 95, color: '#6b7280', type: 'residential', name: 'Riverside Apt', population: 190 },
  { id: 10, x: 140, y: 320, width: 55, depth: 45, height: 140, color: '#1f2937', type: 'industrial', name: 'Warehouse District', population: 0 },
  { id: 11, x: 260, y: 340, width: 60, depth: 50, height: 170, color: '#4b5563', type: 'commercial', name: 'Innovation Center', population: 0 },
  { id: 12, x: 370, y: 310, width: 45, depth: 35, height: 85, color: '#9ca3af', type: 'residential', name: 'Harbor View', population: 160 },
  { id: 13, x: 180, y: 400, width: 50, depth: 40, height: 100, color: '#374151', type: 'residential', name: 'Garden Suites', population: 240 },
  { id: 14, x: 300, y: 420, width: 60, depth: 50, height: 130, color: '#6b7280', type: 'commercial', name: 'Trade Center', population: 0 },
  { id: 15, x: 420, y: 400, width: 40, depth: 30, height: 75, color: '#4b5563', type: 'residential', name: 'Lakeside', population: 130 },
  { id: 16, x: 60, y: 380, width: 35, depth: 30, height: 60, color: '#059669', type: 'park', name: 'City Park', population: 0 },
  { id: 17, x: 350, y: 250, width: 40, depth: 35, height: 20, color: '#0284c7', type: 'water', name: 'Lake', population: 0 },
  { id: 18, x: 460, y: 260, width: 30, depth: 25, height: 50, color: '#9ca3af', type: 'residential', name: 'Hilltop', population: 90 },
];

const bins: BinData[] = [
  { id: 1, x: 120, y: 150, fillLevel: 30, status: 'normal', type: 'Dry Waste' },
  { id: 2, x: 200, y: 160, fillLevel: 72, status: 'filling', type: 'Wet Waste' },
  { id: 3, x: 290, y: 180, fillLevel: 95, status: 'overflow', type: 'Plastic' },
  { id: 4, x: 380, y: 140, fillLevel: 45, status: 'normal', type: 'Dry Waste' },
  { id: 5, x: 150, y: 260, fillLevel: 88, status: 'filling', type: 'E-Waste' },
  { id: 6, x: 250, y: 280, fillLevel: 15, status: 'normal', type: 'Wet Waste' },
  { id: 7, x: 350, y: 270, fillLevel: 100, status: 'overflow', type: 'Hazardous' },
  { id: 8, x: 440, y: 230, fillLevel: 55, status: 'normal', type: 'Dry Waste' },
  { id: 9, x: 180, y: 370, fillLevel: 68, status: 'filling', type: 'Plastic' },
  { id: 10, x: 310, y: 390, fillLevel: 25, status: 'normal', type: 'Wet Waste' },
  { id: 11, x: 400, y: 360, fillLevel: 92, status: 'overflow', type: 'Dry Waste' },
  { id: 12, x: 100, y: 430, fillLevel: 40, status: 'normal', type: 'Recyclable' },
  { id: 13, x: 230, y: 450, fillLevel: 78, status: 'filling', type: 'Wet Waste' },
  { id: 14, x: 360, y: 440, fillLevel: 10, status: 'normal', type: 'Dry Waste' },
  { id: 15, x: 470, y: 420, fillLevel: 60, status: 'normal', type: 'Plastic' },
];

const vehicles: VehicleData[] = [
  { id: 1, name: 'EV-Truck A1', path: [{ x: 50, y: 180 }, { x: 200, y: 180 }, { x: 350, y: 160 }, { x: 480, y: 150 }], speed: 0.003, color: '#00d4aa', progress: 0 },
  { id: 2, name: 'EV-Truck B2', path: [{ x: 80, y: 300 }, { x: 220, y: 290 }, { x: 350, y: 310 }, { x: 450, y: 350 }], speed: 0.002, color: '#8b5cf6', progress: 0 },
  { id: 3, name: 'EV-Truck C3', path: [{ x: 100, y: 400 }, { x: 250, y: 420 }, { x: 380, y: 380 }, { x: 460, y: 400 }], speed: 0.0025, color: '#06b6d4', progress: 0 },
  { id: 4, name: 'EV-Truck D4', path: [{ x: 60, y: 120 }, { x: 180, y: 100 }, { x: 300, y: 130 }, { x: 420, y: 110 }], speed: 0.0018, color: '#f59e0b', progress: 0 },
  { id: 5, name: 'EV-Truck E5', path: [{ x: 450, y: 180 }, { x: 350, y: 220 }, { x: 200, y: 250 }, { x: 80, y: 280 }], speed: 0.0022, color: '#ef4444', progress: 0 },
  { id: 6, name: 'EV-Truck F6', path: [{ x: 150, y: 340 }, { x: 280, y: 350 }, { x: 400, y: 320 }, { x: 480, y: 280 }], speed: 0.0028, color: '#22c55e', progress: 0 },
  { id: 7, name: 'EV-Truck G7', path: [{ x: 50, y: 440 }, { x: 180, y: 450 }, { x: 300, y: 430 }, { x: 420, y: 450 }], speed: 0.002, color: '#3b82f6', progress: 0 },
  { id: 8, name: 'EV-Truck H8', path: [{ x: 460, y: 100 }, { x: 340, y: 90 }, { x: 200, y: 110 }, { x: 60, y: 130 }], speed: 0.0023, color: '#a855f7', progress: 0 },
  { id: 9, name: 'EV-Truck I9', path: [{ x: 100, y: 200 }, { x: 220, y: 220 }, { x: 340, y: 200 }, { x: 440, y: 220 }], speed: 0.0019, color: '#14b8a6', progress: 0 },
  { id: 10, name: 'EV-Truck J10', path: [{ x: 440, y: 340 }, { x: 320, y: 360 }, { x: 180, y: 340 }, { x: 60, y: 360 }], speed: 0.0021, color: '#f97316', progress: 0 },
  { id: 11, name: 'EV-Truck K11', path: [{ x: 80, y: 420 }, { x: 200, y: 400 }, { x: 350, y: 430 }, { x: 470, y: 410 }], speed: 0.0026, color: '#ec4899', progress: 0 },
  { id: 12, name: 'EV-Truck L12', path: [{ x: 300, y: 80 }, { x: 200, y: 90 }, { x: 100, y: 80 }, { x: 50, y: 100 }], speed: 0.0024, color: '#84cc16', progress: 0 },
];

const reports: ReportData[] = [
  { id: 1, x: 290, y: 180, severity: 'high', title: 'Overflow detected' },
  { id: 2, x: 350, y: 270, severity: 'high', title: 'Hazardous waste' },
  { id: 3, x: 400, y: 360, severity: 'high', title: 'Overflow imminent' },
  { id: 4, x: 150, y: 260, severity: 'medium', title: 'E-waste collection' },
  { id: 5, x: 200, y: 160, severity: 'medium', title: 'Schedule pickup' },
  { id: 6, x: 230, y: 450, severity: 'medium', title: 'Bin damaged' },
  { id: 7, x: 120, y: 150, severity: 'low', title: 'Routine check' },
  { id: 8, x: 380, y: 140, severity: 'low', title: 'Sensor offline' },
  { id: 9, x: 440, y: 230, severity: 'low', title: 'Maintenance due' },
  { id: 10, x: 310, y: 390, severity: 'low', title: 'Area clean' },
];

function interpolatePath(path: { x: number; y: number }[], t: number): { x: number; y: number } {
  if (path.length < 2) return path[0] || { x: 0, y: 0 };
  const totalSegments = path.length - 1;
  const segment = Math.min(Math.floor(t * totalSegments), totalSegments - 1);
  const localT = (t * totalSegments) - segment;
  const p1 = path[segment];
  const p2 = path[segment + 1];
  return {
    x: p1.x + (p2.x - p1.x) * localT,
    y: p1.y + (p2.y - p1.y) * localT,
  };
}

function getBinColor(status: string) {
  if (status === 'overflow') return '#ef4444';
  if (status === 'filling') return '#f59e0b';
  return '#22c55e';
}

function getSeverityColor(severity: string) {
  if (severity === 'high') return '#ef4444';
  if (severity === 'medium') return '#f59e0b';
  return '#3b82f6';
}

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

function ThreeScene({ buildingsData, binsData, vehiclesData }: {
  buildingsData: BuildingData[];
  binsData: BinData[];
  vehiclesData: VehicleData[];
}) {
  return (
    <div className="w-full h-full flex items-center justify-center" style={{ perspective: '800px' }}>
      <div
        className="relative"
        style={{
          width: '500px',
          height: '500px',
          transformStyle: 'preserve-3d',
          transform: 'rotateX(45deg) rotateZ(-30deg)',
        }}
      >
        {/* Grid floor */}
        <div className="absolute inset-0 border border-cyan-500/20 rounded" style={{ background: 'rgba(0,212,170,0.03)' }} />

        {/* Buildings */}
        {buildingsData.map((b, i) => {
          const h = Math.max(20, b.height * 0.5);
          return (
            <div
              key={`b3d-${b.id}`}
              className="absolute transition-all duration-500"
              style={{
                left: `${(i % 8) * 60 + 10}px`,
                top: `${Math.floor(i / 8) * 60 + 10}px`,
                width: '40px',
                height: '40px',
                transformStyle: 'preserve-3d',
                transform: `translateZ(${h}px)`,
              }}
            >
              <div
                className="absolute inset-0 rounded-sm"
                style={{
                  background: b.type === 'park' ? '#059669' : b.type === 'water' ? '#0284c7' : b.color,
                  opacity: 0.85,
                  boxShadow: b.type === 'park' ? '0 0 10px rgba(5,150,105,0.4)' : 'none',
                }}
              />
              <div
                className="absolute rounded-sm"
                style={{
                  width: '40px',
                  height: '20px',
                  bottom: '0',
                  left: '0',
                  background: b.type === 'park' ? '#047857' : b.type === 'water' ? '#0369a1' : '#1a2744',
                  transform: 'rotateX(-90deg)',
                  transformOrigin: 'top',
                  opacity: 0.7,
                }}
              />
            </div>
          );
        })}

        {/* Bins */}
        {binsData.map((bin, i) => (
          <div
            key={`bin3d-${bin.id}`}
            className="absolute rounded-full animate-pulse"
            style={{
              left: `${(i % 5) * 100 + 30}px`,
              top: `${Math.floor(i / 5) * 100 + 30}px`,
              width: '10px',
              height: '10px',
              background: getBinColor(bin.status),
              boxShadow: `0 0 8px ${getBinColor(bin.status)}`,
              transform: 'translateZ(60px)',
            }}
          />
        ))}

        {/* Vehicles */}
        {vehiclesData.map((v, i) => (
          <div
            key={`v3d-${v.id}`}
            className="absolute w-4 h-3 rounded-sm animate-pulse"
            style={{
              left: `${50 + i * 120}px`,
              top: `${150 + i * 80}px`,
              background: v.color,
              boxShadow: `0 0 10px ${v.color}`,
              transform: 'translateZ(45px)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function DigitalTwin() {
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [layers, setLayers] = useState({
    buildings: true,
    bins: true,
    vehicles: true,
    heatmap: false,
    reports: true,
    population: false,
    pollution: false,
  });
  const [selectedObject, setSelectedObject] = useState<{ type: string; data: any } | null>(null);
  const [animatedVehicles, setAnimatedVehicles] = useState(vehicles.map(v => ({ ...v, progress: Math.random() })));
  const [hoveredBuilding, setHoveredBuilding] = useState<number | null>(null);
  const [controlPanelOpen, setControlPanelOpen] = useState(true);
  const animFrameRef = useRef<number>(0);

  const totalBins = useAnimatedNumber(2450, 1500);
  const activeVehicles = useAnimatedNumber(12, 800);
  const reportsToday = useAnimatedNumber(47, 1000);
  const aiScore = useAnimatedNumber(87, 1200);

  useEffect(() => {
    let lastTime = performance.now();
    const animate = (time: number) => {
      const delta = (time - lastTime) / 16.67;
      lastTime = time;
      setAnimatedVehicles(prev =>
        prev.map(v => ({
          ...v,
          progress: (v.progress + v.speed * delta) % 1,
        }))
      );
      animFrameRef.current = requestAnimationFrame(animate);
    };
    animFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  const toggleLayer = useCallback((key: keyof typeof layers) => {
    setLayers(prev => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const overflowCount = bins.filter(b => b.status === 'overflow').length;
  const fillingCount = bins.filter(b => b.status === 'filling').length;

  return (
    <div className="relative w-full min-h-[650px] h-[calc(100vh-100px)] rounded-2xl border border-cyan-500/20 bg-[#050a14] overflow-hidden font-sans shadow-2xl">
      {/* Ambient background grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(0,212,170,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,170,0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />

      {/* Scan line effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(transparent 0%, rgba(0,212,170,0.02) 50%, transparent 100%)',
          backgroundSize: '100% 4px',
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-3 bg-gradient-to-b from-[#0a1020] to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-green-500 flex items-center justify-center">
            <Box className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg tracking-wide">DIGITAL TWIN</h1>
            <p className="text-cyan-400/60 text-xs tracking-widest">CITY SIMULATION v2.4</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
            </span>
            <span className="text-cyan-400 text-xs font-medium tracking-wider">LIVE SYNC</span>
          </div>
          <div className="text-right">
            <p className="text-white/40 text-xs">Last Update</p>
            <p className="text-cyan-400 text-xs font-mono">T+{Math.floor(Date.now() / 1000 % 3600)}s</p>
          </div>
        </div>
      </div>

      {/* Main visualization area */}
      <div className="absolute inset-0 pt-16 pb-24 pr-0" style={{ paddingRight: controlPanelOpen ? '280px' : '48px' }}>
        <AnimatePresence mode="wait">
          {viewMode === '2d' ? (
            <motion.div
              key="2d"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="relative w-full h-full"
            >
              <IsometricCityView
                buildings={buildings}
                bins={bins}
                vehicles={animatedVehicles}
                reports={reports}
                layers={layers}
                hoveredBuilding={hoveredBuilding}
                setHoveredBuilding={setHoveredBuilding}
                setSelectedObject={setSelectedObject}
              />
            </motion.div>
          ) : (
            <motion.div
              key="3d"
              initial={{ opacity: 0, rotateX: -10 }}
              animate={{ opacity: 1, rotateX: 0 }}
              exit={{ opacity: 0, rotateX: 10 }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-full"
            >
              <ThreeScene
                buildingsData={layers.buildings ? buildings : []}
                binsData={layers.bins ? bins : []}
                vehiclesData={layers.vehicles ? vehicles : []}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Control Panel - Right Side */}
      <div
        className="absolute top-16 right-0 bottom-24 z-20 flex"
        style={{ width: controlPanelOpen ? '280px' : '48px' }}
      >
        <button
          onClick={() => setControlPanelOpen(!controlPanelOpen)}
          className="absolute left-0 top-4 w-8 h-16 rounded-l-lg bg-[#0c1525] border border-r-0 border-cyan-500/20 flex items-center justify-center text-cyan-400 hover:bg-cyan-500/10 transition-colors z-10"
        >
          {controlPanelOpen ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 rotate-90" />}
        </button>

        <AnimatePresence>
          {controlPanelOpen && (
            <motion.div
              initial={{ x: 280 }}
              animate={{ x: 0 }}
              exit={{ x: 280 }}
              transition={{ duration: 0.3 }}
              className="w-[280px] h-full bg-[#0a1020]/95 backdrop-blur-xl border-l border-cyan-500/10 overflow-y-auto"
            >
              <div className="p-4 pt-12">
                {/* View Mode Toggle */}
                <div className="mb-5">
                  <p className="text-[10px] text-cyan-400/50 tracking-widest uppercase mb-2 font-medium">View Mode</p>
                  <div className="flex rounded-lg overflow-hidden border border-cyan-500/15">
                    <button
                      onClick={() => setViewMode('2d')}
                      className={`flex-1 py-2 text-xs font-medium transition-all ${
                        viewMode === '2d'
                          ? 'bg-cyan-500/20 text-cyan-400 border-r border-cyan-500/15'
                          : 'bg-transparent text-white/40 hover:text-white/60 border-r border-cyan-500/15'
                      }`}
                    >
                      <Map className="w-3.5 h-3.5 inline mr-1.5" />
                      2D Map
                    </button>
                    <button
                      onClick={() => setViewMode('3d')}
                      className={`flex-1 py-2 text-xs font-medium transition-all ${
                        viewMode === '3d'
                          ? 'bg-cyan-500/20 text-cyan-400'
                          : 'bg-transparent text-white/40 hover:text-white/60'
                      }`}
                    >
                      <Box className="w-3.5 h-3.5 inline mr-1.5" />
                      3D Twin
                    </button>
                  </div>
                </div>

                {/* Layer Controls */}
                <div className="mb-5">
                  <p className="text-[10px] text-cyan-400/50 tracking-widest uppercase mb-2 font-medium">Layers</p>
                  <div className="space-y-1">
                    {[
                      { key: 'buildings' as const, label: 'Buildings', icon: Building2, color: '#6b7280' },
                      { key: 'bins' as const, label: 'Waste Bins', icon: Trash2, color: '#22c55e' },
                      { key: 'vehicles' as const, label: 'Vehicles', icon: Truck, color: '#00d4aa' },
                      { key: 'heatmap' as const, label: 'Heatmap', icon: Thermometer, color: '#f59e0b' },
                      { key: 'reports' as const, label: 'Reports', icon: AlertTriangle, color: '#ef4444' },
                      { key: 'population' as const, label: 'Population Density', icon: Users, color: '#8b5cf6' },
                      { key: 'pollution' as const, label: 'Pollution Layer', icon: Wind, color: '#f97316' },
                    ].map(({ key, label, icon: Icon, color }) => (
                      <button
                        key={key}
                        onClick={() => toggleLayer(key)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all ${
                          layers[key]
                            ? 'bg-white/5 text-white/90'
                            : 'bg-transparent text-white/30 hover:bg-white/3 hover:text-white/50'
                        }`}
                      >
                        <div
                          className="w-3 h-3 rounded-sm border flex items-center justify-center transition-all"
                          style={{
                            borderColor: layers[key] ? color : 'rgba(255,255,255,0.15)',
                            backgroundColor: layers[key] ? color + '33' : 'transparent',
                          }}
                        >
                          {layers[key] && <div className="w-1.5 h-1.5 rounded-sm" style={{ backgroundColor: color }} />}
                        </div>
                        <Icon className="w-3.5 h-3.5" style={{ color: layers[key] ? color : undefined }} />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Legend */}
                <div className="mb-5">
                  <p className="text-[10px] text-cyan-400/50 tracking-widest uppercase mb-2 font-medium">Legend</p>
                  <div className="space-y-2 px-1">
                    <div className="flex items-center gap-2 text-[11px] text-white/50">
                      <div className="w-3 h-3 rounded bg-[#374151] border border-white/10" />
                      <span>Building</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-white/50">
                      <div className="w-3 h-3 rounded bg-[#059669] border border-white/10" />
                      <span>Park / Green</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-white/50">
                      <div className="w-3 h-3 rounded bg-[#0284c7] border border-white/10" />
                      <span>Water Body</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-white/50">
                      <div className="w-3 h-3 rounded bg-[#22c55e]" />
                      <span>Bin: Normal</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-white/50">
                      <div className="w-3 h-3 rounded bg-[#f59e0b]" />
                      <span>Bin: Filling</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-white/50">
                      <div className="w-3 h-3 rounded bg-[#ef4444]" />
                      <span>Bin: Overflow</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-white/50">
                      <div className="w-3 h-1 rounded bg-cyan-400" />
                      <span>Vehicle Route</span>
                    </div>
                  </div>
                </div>

                {/* Active Alerts */}
                <div>
                  <p className="text-[10px] text-cyan-400/50 tracking-widest uppercase mb-2 font-medium">Active Alerts</p>
                  <div className="space-y-2">
                    {overflowCount > 0 && (
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                        <span className="text-red-400 text-xs">{overflowCount} overflow alerts</span>
                      </div>
                    )}
                    {fillingCount > 0 && (
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
                        <Trash2 className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-amber-400 text-xs">{fillingCount} bins need attention</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-500/10 border border-green-500/20">
                      <Shield className="w-3.5 h-3.5 text-green-400" />
                      <span className="text-green-400 text-xs">AI optimizing routes</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Info Panel */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div
          className="mx-4 mb-4 rounded-xl bg-[#0a1020]/95 backdrop-blur-xl border border-cyan-500/10"
          style={{ marginRight: controlPanelOpen ? '296px' : '64px' }}
        >
          <div className="p-4">
            {/* City Metrics */}
            <div className="grid grid-cols-4 gap-3 mb-3">
              {[
                { label: 'Total Bins', value: totalBins.toLocaleString(), icon: Trash2, color: '#22c55e', sub: '+12 today' },
                { label: 'Active Vehicles', value: activeVehicles, icon: Truck, color: '#00d4aa', sub: '3 on route' },
                { label: 'Reports Today', value: reportsToday, icon: AlertTriangle, color: '#f59e0b', sub: '5 resolved' },
                { label: 'AI Score', value: `${aiScore}/100`, icon: Zap, color: '#8b5cf6', sub: '+3 this week' },
              ].map(({ label, value, icon: Icon, color, sub }) => (
                <motion.div
                  key={label}
                  className="relative rounded-lg bg-white/[0.03] border border-white/5 p-3 overflow-hidden group hover:border-cyan-500/20 transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="absolute top-0 left-0 w-full h-0.5 opacity-50" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-3.5 h-3.5" style={{ color }} />
                    <span className="text-[10px] text-white/40 uppercase tracking-wider">{label}</span>
                  </div>
                  <p className="text-white font-bold text-xl">{value}</p>
                  <p className="text-[10px] mt-0.5" style={{ color: color + '99' }}>{sub}</p>
                </motion.div>
              ))}
            </div>

            {/* Selected Object Details */}
            <AnimatePresence>
              {selectedObject && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-cyan-500/5 border border-cyan-500/10 mb-2">
                    <div className="flex items-center gap-2">
                      <Info className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="text-cyan-400 text-xs font-medium">
                        {selectedObject.type === 'building' && `Building: ${selectedObject.data.name}`}
                        {selectedObject.type === 'bin' && `Bin #${selectedObject.data.id}: ${selectedObject.data.type}`}
                        {selectedObject.type === 'vehicle' && selectedObject.data.name}
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedObject(null)}
                      className="text-white/30 hover:text-white/60 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2 px-1">
                    {selectedObject.type === 'building' && (
                      <>
                        <div className="text-center">
                          <p className="text-[10px] text-white/30 uppercase">Type</p>
                          <p className="text-white/70 text-xs capitalize">{selectedObject.data.type}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] text-white/30 uppercase">Height</p>
                          <p className="text-white/70 text-xs">{selectedObject.data.height}m</p>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] text-white/30 uppercase">Population</p>
                          <p className="text-white/70 text-xs">{selectedObject.data.population || 'N/A'}</p>
                        </div>
                      </>
                    )}
                    {selectedObject.type === 'bin' && (
                      <>
                        <div className="text-center">
                          <p className="text-[10px] text-white/30 uppercase">Status</p>
                          <p className="text-xs capitalize" style={{ color: getBinColor(selectedObject.data.status) }}>
                            {selectedObject.data.status}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] text-white/30 uppercase">Fill Level</p>
                          <p className="text-white/70 text-xs">{selectedObject.data.fillLevel}%</p>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] text-white/30 uppercase">Type</p>
                          <p className="text-white/70 text-xs">{selectedObject.data.type}</p>
                        </div>
                      </>
                    )}
                    {selectedObject.type === 'vehicle' && (
                      <>
                        <div className="text-center">
                          <p className="text-[10px] text-white/30 uppercase">Speed</p>
                          <p className="text-white/70 text-xs">{(selectedObject.data.speed * 500).toFixed(1)} km/h</p>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] text-white/30 uppercase">Status</p>
                          <p className="text-green-400 text-xs">Active</p>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] text-white/30 uppercase">Route</p>
                          <p className="text-white/70 text-xs">{selectedObject.data.path.length} stops</p>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function IsometricCityView({
  buildings,
  bins,
  vehicles,
  reports,
  layers,
  hoveredBuilding,
  setHoveredBuilding,
  setSelectedObject,
}: {
  buildings: BuildingData[];
  bins: BinData[];
  vehicles: VehicleData[];
  reports: ReportData[];
  layers: any;
  hoveredBuilding: number | null;
  setHoveredBuilding: (id: number | null) => void;
  setSelectedObject: (obj: { type: string; data: any } | null) => void;
}) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div
        className="relative"
        style={{
          width: '700px',
          height: '500px',
          perspective: '1200px',
        }}
      >
        {/* Isometric ground plane */}
        <div
          className="absolute"
          style={{
            width: '600px',
            height: '600px',
            left: '50px',
            top: '50px',
            transform: 'rotateX(55deg) rotateZ(-45deg)',
            transformOrigin: 'center center',
            background: 'linear-gradient(135deg, #0a1520 0%, #0c1a2d 50%, #0a1520 100%)',
            border: '1px solid rgba(0,212,170,0.1)',
            boxShadow: '0 0 60px rgba(0,212,170,0.05), inset 0 0 60px rgba(0,212,170,0.03)',
          }}
        >
          {/* Grid lines */}
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={`grid-${i}`}>
              <div
                className="absolute"
                style={{
                  left: `${(i / 15) * 100}%`,
                  top: 0,
                  width: '1px',
                  height: '100%',
                  background: 'rgba(0,212,170,0.06)',
                }}
              />
              <div
                className="absolute"
                style={{
                  top: `${(i / 15) * 100}%`,
                  left: 0,
                  height: '1px',
                  width: '100%',
                  background: 'rgba(0,212,170,0.06)',
                }}
              />
            </div>
          ))}
        </div>

        {/* Heatmap overlay */}
        {layers.heatmap && (
          <div className="absolute inset-0 pointer-events-none" style={{ transform: 'rotateX(20deg)' }}>
            {[
              { x: 250, y: 150, r: 120, color: 'rgba(239,68,68,0.12)' },
              { x: 400, y: 280, r: 100, color: 'rgba(245,158,11,0.10)' },
              { x: 150, y: 350, r: 90, color: 'rgba(139,92,246,0.08)' },
              { x: 350, y: 180, r: 80, color: 'rgba(239,68,68,0.08)' },
              { x: 200, y: 250, r: 110, color: 'rgba(245,158,11,0.06)' },
            ].map((spot, i) => (
              <motion.div
                key={`heat-${i}`}
                className="absolute rounded-full"
                style={{
                  left: spot.x - spot.r,
                  top: spot.y - spot.r,
                  width: spot.r * 2,
                  height: spot.r * 2,
                  background: `radial-gradient(circle, ${spot.color}, transparent 70%)`,
                }}
                animate={{
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        )}

        {/* Pollution overlay */}
        {layers.pollution && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(249,115,22,0.05) 0%, rgba(234,88,12,0.08) 50%, rgba(249,115,22,0.03) 100%)',
            }}
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* Buildings */}
        {layers.buildings && buildings.map((b) => {
          const scale = b.height / 200;
          const isHovered = hoveredBuilding === b.id;
          const baseColor = b.type === 'park' ? '#059669' : b.type === 'water' ? '#0284c7' : b.color;
          return (
            <motion.div
              key={`building-${b.id}`}
              className="absolute cursor-pointer"
              style={{
                left: b.x,
                top: b.y,
                width: b.width,
                height: b.depth,
                transformStyle: 'preserve-3d',
                zIndex: Math.round(b.y + b.height),
              }}
              onMouseEnter={() => setHoveredBuilding(b.id)}
              onMouseLeave={() => setHoveredBuilding(null)}
              onClick={() => setSelectedObject({ type: 'building', data: b })}
              animate={{
                scale: isHovered ? 1.05 : [1, 1.002, 1],
              }}
              transition={{
                duration: isHovered ? 0.2 : 4 + b.id * 0.3,
                repeat: isHovered ? 0 : Infinity,
                ease: 'easeInOut',
              }}
            >
              {/* Building face - front */}
              <div
                className="absolute rounded-sm"
                style={{
                  width: b.width,
                  height: b.height,
                  bottom: 0,
                  left: 0,
                  transform: `rotateX(-10deg) translateZ(${b.depth / 3}px)`,
                  background: `linear-gradient(180deg, ${baseColor}ee, ${baseColor}99)`,
                  border: `1px solid ${isHovered ? '#00d4aa' : 'rgba(255,255,255,0.08)'}`,
                  boxShadow: isHovered ? `0 0 20px ${baseColor}44, inset 0 0 15px rgba(0,212,170,0.1)` : 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
              >
                {/* Window lights */}
                {b.type !== 'park' && b.type !== 'water' && Array.from({ length: Math.floor(b.height / 18) }).map((_, row) =>
                  Array.from({ length: Math.floor(b.width / 14) }).map((_, col) => (
                    <motion.div
                      key={`window-${b.id}-${row}-${col}`}
                      className="absolute rounded-sm"
                      style={{
                        width: '6px',
                        height: '8px',
                        left: `${col * 14 + 4}px`,
                        top: `${row * 18 + 6}px`,
                        backgroundColor: Math.random() > 0.4 ? 'rgba(255,230,150,0.5)' : 'rgba(0,212,170,0.15)',
                      }}
                      animate={
                        Math.random() > 0.7
                          ? { opacity: [0.3, 1, 0.3] }
                          : {}
                      }
                      transition={{
                        duration: 2 + Math.random() * 3,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))
                )}
              </div>

              {/* Building face - right side */}
              <div
                className="absolute rounded-sm"
                style={{
                  width: b.depth * 0.4,
                  height: b.height,
                  bottom: 0,
                  right: -b.depth * 0.2,
                  transform: 'skewY(-15deg)',
                  background: `linear-gradient(180deg, ${baseColor}bb, ${baseColor}66)`,
                  border: `1px solid ${isHovered ? '#00d4aa' : 'rgba(255,255,255,0.05)'}`,
                  transition: 'border-color 0.2s',
                }}
              />

              {/* Building top */}
              <div
                className="absolute"
                style={{
                  width: b.width,
                  height: b.depth * 0.4,
                  top: -b.depth * 0.15,
                  left: 0,
                  transform: 'skewX(-30deg)',
                  background: baseColor,
                  opacity: 0.6,
                  border: `1px solid rgba(255,255,255,0.1)`,
                }}
              />

              {/* Population density glow for residential */}
              {layers.population && b.type === 'residential' && (
                <motion.div
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    width: b.width * 2,
                    height: b.depth * 2,
                    left: -b.width * 0.5,
                    top: -b.depth * 0.5,
                    background: `radial-gradient(circle, rgba(139,92,246,${0.1 + (b.population / 400) * 0.2}), transparent 70%)`,
                  }}
                  animate={{ opacity: [0.5, 0.9, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              )}

              {/* Label on hover */}
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-12 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#0a1520] border border-cyan-500/30 text-[10px] text-cyan-400 whitespace-nowrap z-50"
                  style={{ pointerEvents: 'none' }}
                >
                  <span className="font-medium">{b.name}</span>
                  {b.population > 0 && <span className="text-white/40 ml-2">Pop: {b.population}</span>}
                </motion.div>
              )}
            </motion.div>
          );
        })}

        {/* Waste Bins */}
        {layers.bins && bins.map((bin) => {
          const color = getBinColor(bin.status);
          const isOverflow = bin.status === 'overflow';
          return (
            <motion.div
              key={`bin-${bin.id}`}
              className="absolute cursor-pointer z-40"
              style={{
                left: bin.x - 6,
                top: bin.y - 6,
                width: '12px',
                height: '12px',
              }}
              onClick={() => setSelectedObject({ type: 'bin', data: bin })}
              animate={
                isOverflow
                  ? { scale: [1, 1.4, 1], boxShadow: [`0 0 4px ${color}`, `0 0 16px ${color}`, `0 0 4px ${color}`] }
                  : bin.status === 'filling'
                  ? { scale: [1, 1.15, 1] }
                  : {}
              }
              transition={{
                duration: isOverflow ? 1.2 : 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div
                className="w-full h-full rounded-sm"
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 8px ${color}88`,
                  border: `1px solid ${color}`,
                }}
              />
              {isOverflow && (
                <motion.div
                  className="absolute -inset-1 rounded-sm border"
                  style={{ borderColor: color }}
                  animate={{ opacity: [1, 0, 1], scale: [1, 1.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </motion.div>
          );
        })}

        {/* Vehicle Routes */}
        {layers.vehicles && vehicles.map((v) => (
          <svg
            key={`route-${v.id}`}
            className="absolute inset-0 pointer-events-none z-10"
            width="100%"
            height="100%"
            viewBox="0 0 700 500"
          >
            <motion.path
              d={`M ${v.path.map(p => `${p.x},${p.y}`).join(' L ')}`}
              fill="none"
              stroke={v.color}
              strokeWidth="1"
              strokeDasharray="4 4"
              strokeOpacity="0.3"
            />
          </svg>
        ))}

        {/* Vehicle markers */}
        {layers.vehicles && vehicles.map((v) => {
          const pos = interpolatePath(v.path, v.progress);
          const prevT = Math.max(0, v.progress - 0.02);
          const prevPos = interpolatePath(v.path, prevT);
          const angle = Math.atan2(pos.y - prevPos.y, pos.x - prevPos.x) * (180 / Math.PI);
          return (
            <motion.div
              key={`vehicle-${v.id}`}
              className="absolute z-30 cursor-pointer"
              style={{
                left: pos.x - 10,
                top: pos.y - 10,
                width: '20px',
                height: '20px',
              }}
              onClick={() => setSelectedObject({ type: 'vehicle', data: v })}
            >
              {/* Vehicle body */}
              <div
                className="w-full h-full rounded-md flex items-center justify-center"
                style={{
                  backgroundColor: v.color + 'cc',
                  transform: `rotate(${angle}deg)`,
                  boxShadow: `0 0 12px ${v.color}66`,
                  border: `1px solid ${v.color}`,
                }}
              >
                <Truck className="w-3 h-3 text-white" style={{ transform: `rotate(-${angle}deg)` }} />
              </div>
              {/* Green trail */}
              <div
                className="absolute top-1/2 -translate-y-1/2 h-0.5 rounded-full"
                style={{
                  width: '24px',
                  right: '14px',
                  background: `linear-gradient(90deg, transparent, ${v.color}66)`,
                  transform: `rotate(${angle}deg) translateY(-50%)`,
                  transformOrigin: 'right center',
                }}
              />
            </motion.div>
          );
        })}

        {/* Report Markers */}
        {layers.reports && reports.map((report) => (
          <motion.div
            key={`report-${report.id}`}
            className="absolute z-50 cursor-pointer"
            style={{
              left: report.x - 12,
              top: report.y - 28,
            }}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="relative">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-bold text-white"
                style={{
                  backgroundColor: getSeverityColor(report.severity),
                  boxShadow: `0 0 12px ${getSeverityColor(report.severity)}66`,
                }}
              >
                {report.id}
              </div>
              <div
                className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0"
                style={{
                  borderLeft: '5px solid transparent',
                  borderRight: '5px solid transparent',
                  borderTop: `6px solid ${getSeverityColor(report.severity)}`,
                }}
              />
              {/* Pulse ring */}
              <motion.div
                className="absolute -inset-1 rounded-full"
                style={{ border: `1px solid ${getSeverityColor(report.severity)}` }}
                animate={{ opacity: [1, 0], scale: [1, 2] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        ))}

        {/* Compass indicator */}
        <div className="absolute top-4 left-4 z-40">
          <div className="w-12 h-12 rounded-full border border-cyan-500/20 bg-[#0a1020]/80 flex items-center justify-center">
            <div className="text-center">
              <div className="text-cyan-400 text-[8px] font-bold">N</div>
              <div className="w-0.5 h-3 bg-cyan-400/50 mx-auto rounded-full" />
            </div>
          </div>
        </div>

        {/* Scale indicator */}
        <div className="absolute bottom-4 left-4 z-40">
          <div className="flex items-center gap-1.5 text-[9px] text-white/30">
            <div className="w-16 h-px bg-white/20" />
            <span>500m</span>
          </div>
        </div>
      </div>
    </div>
  );
}
