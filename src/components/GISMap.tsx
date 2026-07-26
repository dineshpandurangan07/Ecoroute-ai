'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Layers,
  Info,
  X,
  ChevronDown,
  ChevronUp,
  Truck,
  Eye,
  Route,
  Maximize2,
  Minimize2,
  Thermometer,
  Droplets,
  Wind,
  Users,
  AlertTriangle,
  BarChart3,
  Map,
  Navigation,
  Clock,
  TrendingDown,
  Fuel,
  Zap,
  Shield,
} from 'lucide-react';

// --- Data Types ---
interface HeatmapPoint {
  id: number;
  x: number;
  y: number;
  intensity: number;
  size: number;
}

interface VehicleMarker {
  id: number;
  name: string;
  path: { x: number; y: number }[];
  speed: number;
  color: string;
}

interface ReportMarker {
  id: number;
  x: number;
  y: number;
  severity: 'high' | 'medium' | 'low';
  title: string;
  description: string;
}

interface District {
  name: string;
  x: number;
  y: number;
  color: string;
}

// --- Chennai Districts ---
const districts: District[] = [
  { name: 'T.Nagar', x: 280, y: 180, color: 'rgba(0,212,170,0.08)' },
  { name: 'Anna Nagar', x: 200, y: 120, color: 'rgba(100,180,255,0.08)' },
  { name: 'Adyar', x: 370, y: 280, color: 'rgba(0,212,170,0.08)' },
  { name: 'Velachery', x: 340, y: 350, color: 'rgba(180,120,255,0.08)' },
  { name: 'Tidel Park', x: 420, y: 310, color: 'rgba(255,200,60,0.08)' },
  { name: 'Mylapore', x: 320, y: 220, color: 'rgba(255,100,100,0.08)' },
  { name: 'Nungambakkam', x: 250, y: 200, color: 'rgba(100,255,200,0.08)' },
  { name: 'Chromepet', x: 250, y: 400, color: 'rgba(255,180,100,0.08)' },
];

// --- Road Network (SVG Paths) ---
const roads = [
  { name: 'Anna Salai', d: 'M80,180 Q180,175 280,180 Q380,185 480,170', color: '#00d4aa', width: 2.5 },
  { name: 'GST Road', d: 'M200,60 L250,180 L260,300 L250,420', color: '#00d4aa', width: 2 },
  { name: 'OMR', d: 'M420,80 L430,180 L425,280 L435,380 L430,460', color: '#00b894', width: 2 },
  { name: 'ECR', d: 'M480,60 Q490,160 500,260 Q510,360 520,460', color: '#00b894', width: 1.8 },
  { name: 'Mount Road', d: 'M180,200 L280,180 L360,190', color: '#00d4aa', width: 2 },
  { name: 'Velachery Rd', d: 'M280,180 Q310,260 340,350', color: '#009e82', width: 1.8 },
  { name: 'Adyar Bridge', d: 'M330,250 L400,280 L470,290', color: '#00d4aa', width: 1.5 },
  { name: 'Poonamallee High Rd', d: 'M100,120 L180,150 L260,180', color: '#009e82', width: 1.8 },
  { name: 'Marina Beach Rd', d: 'M440,100 Q450,200 460,300 Q465,350 470,400', color: '#1a6b5c', width: 1.5 },
  { name: 'Inner Ring Rd', d: 'M160,250 Q280,240 380,260 Q420,270 440,300', color: '#009e82', width: 1.5 },
  { name: 'Rajiv Gandhi Salai', d: 'M360,190 L420,220 L480,250', color: '#00b894', width: 1.8 },
  { name: 'Kathipara Flyover', d: 'M220,310 Q260,290 300,310', color: '#00d4aa', width: 1.5 },
];

// --- Heatmap Points ---
const heatmapPoints: HeatmapPoint[] = [
  { id: 1, x: 290, y: 175, intensity: 0.95, size: 38 },
  { id: 2, x: 330, y: 215, intensity: 0.82, size: 30 },
  { id: 3, x: 355, y: 340, intensity: 0.78, size: 32 },
  { id: 4, x: 250, y: 195, intensity: 0.6, size: 24 },
  { id: 5, x: 370, y: 275, intensity: 0.55, size: 22 },
  { id: 6, x: 415, y: 305, intensity: 0.88, size: 34 },
  { id: 7, x: 205, y: 130, intensity: 0.4, size: 20 },
  { id: 8, x: 245, y: 395, intensity: 0.72, size: 28 },
  { id: 9, x: 310, y: 260, intensity: 0.65, size: 26 },
  { id: 10, x: 280, y: 130, intensity: 0.35, size: 18 },
  { id: 11, x: 400, y: 350, intensity: 0.5, size: 22 },
  { id: 12, x: 170, y: 160, intensity: 0.3, size: 16 },
  { id: 13, x: 340, y: 160, intensity: 0.45, size: 20 },
  { id: 14, x: 290, y: 380, intensity: 0.68, size: 26 },
  { id: 15, x: 430, y: 240, intensity: 0.42, size: 20 },
];

// --- Vehicle Routes ---
const vehicleRoutes: VehicleMarker[] = [
  {
    id: 1,
    name: 'EV-TRUCK-01',
    path: [
      { x: 280, y: 180 }, { x: 300, y: 200 }, { x: 320, y: 220 },
      { x: 340, y: 250 }, { x: 360, y: 280 }, { x: 370, y: 300 },
      { x: 350, y: 330 }, { x: 340, y: 350 },
    ],
    speed: 0.4,
    color: '#00d4aa',
  },
  {
    id: 2,
    name: 'EV-TRUCK-02',
    path: [
      { x: 200, y: 120 }, { x: 220, y: 140 }, { x: 250, y: 160 },
      { x: 270, y: 180 }, { x: 290, y: 190 }, { x: 320, y: 195 },
    ],
    speed: 0.3,
    color: '#4ade80',
  },
  {
    id: 3,
    name: 'EV-TRUCK-03',
    path: [
      { x: 430, y: 100 }, { x: 435, y: 150 }, { x: 425, y: 200 },
      { x: 430, y: 260 }, { x: 435, y: 320 }, { x: 430, y: 380 },
    ],
    speed: 0.35,
    color: '#34d399',
  },
];

// --- Report Pins ---
const reportPins: ReportMarker[] = [
  { id: 1, x: 285, y: 170, severity: 'high', title: 'Overflow Detected', description: 'Bin at Anna Salai junction full. Overflowing waste detected by AI camera.' },
  { id: 2, x: 335, y: 210, severity: 'medium', title: 'Missed Collection', description: 'Scheduled pickup at Mylapore was missed. Route optimization needed.' },
  { id: 3, x: 350, y: 345, severity: 'high', title: 'Illegal Dumping', description: 'Large-scale illegal dumping reported near Velachery Lake.' },
  { id: 4, x: 410, y: 300, severity: 'low', title: 'Bin Needs Attention', description: 'Smart bin at Tidel Park at 85% capacity. Next collection in 2 hrs.' },
  { id: 5, x: 245, y: 190, severity: 'medium', title: 'Route Delay', description: 'Heavy traffic on Nungambakkam High Road. 15 min delay expected.' },
  { id: 6, x: 380, y: 270, severity: 'high', title: 'Spillage Alert', description: 'Liquid waste spillage on Adyar main road. Cleanup crew dispatched.' },
  { id: 7, x: 248, y: 390, severity: 'low', title: 'Sensor Offline', description: 'IoT sensor at Chromepet Zone C offline. Maintenance team notified.' },
];

// --- Helper: Get intensity color ---
function getHeatColor(intensity: number): string {
  if (intensity > 0.8) return 'rgba(255,50,50,0.7)';
  if (intensity > 0.65) return 'rgba(255,130,30,0.6)';
  if (intensity > 0.5) return 'rgba(255,200,40,0.5)';
  return 'rgba(0,212,170,0.4)';
}

function getSeverityColor(severity: string): string {
  if (severity === 'high') return '#ff4444';
  if (severity === 'medium') return '#ffaa00';
  return '#00d4aa';
}

// =============================
//      COMPONENT START
// =============================
const GISMap: React.FC = () => {
  const [layers, setLayers] = useState({
    heatmap: true,
    reports: true,
    vehicles: true,
    traffic: false,
    populationDensity: false,
    rainfall: false,
    floodZones: false,
    pollution: false,
  });

  const [selectedReport, setSelectedReport] = useState<ReportMarker | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [vehiclePositions, setVehiclePositions] = useState<number[]>(
    vehicleRoutes.map(() => 0)
  );
  const [selectedVehicle, setSelectedVehicle] = useState<string>('EV-TRUCK-01');
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showGrid, setShowGrid] = useState(true);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // --- Animate vehicles ---
  useEffect(() => {
    const interval = setInterval(() => {
      setVehiclePositions((prev) =>
        prev.map((pos, i) => {
          const route = vehicleRoutes[i];
          const nextPos = pos + route.speed;
          return nextPos >= route.path.length - 1 ? 0 : nextPos;
        })
      );
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // --- Update time ---
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // --- Zoom handling ---
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.08 : 0.08;
    setZoom((prev) => Math.max(0.5, Math.min(3, prev + delta)));
  }, []);

  // --- Pan handling ---
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return;
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    },
    [pan]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isPanning) return;
      setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
    },
    [isPanning, panStart]
  );

  const handleMouseUp = useCallback(() => setIsPanning(false), []);

  // --- Toggle layer ---
  const toggleLayer = (layer: keyof typeof layers) => {
    setLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  // --- Interpolate vehicle position ---
  const getVehiclePosition = (vehicleIdx: number) => {
    const route = vehicleRoutes[vehicleIdx];
    const pos = vehiclePositions[vehicleIdx];
    const idx = Math.floor(pos);
    const frac = pos - idx;
    const p1 = route.path[Math.min(idx, route.path.length - 1)];
    const p2 = route.path[Math.min(idx + 1, route.path.length - 1)];
    return {
      x: p1.x + (p2.x - p1.x) * frac,
      y: p1.y + (p2.y - p1.y) * frac,
      angle: Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI),
    };
  };

  const timeString = currentTime.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const dateString = currentTime.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const containerStyle: React.CSSProperties = {
    width: '100%',
    height: '100vh',
    backgroundColor: '#0a0e1a',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'Inter', 'SF Pro', system-ui, sans-serif",
    cursor: isPanning ? 'grabbing' : 'grab',
  };

  const glassPanel: React.CSSProperties = {
    background: 'rgba(10,14,26,0.75)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(0,212,170,0.15)',
    borderRadius: 12,
    color: '#e0e8f0',
  };

  return (
    <div style={containerStyle} ref={mapContainerRef}>
      {/* ============ SVG MAP ============ */}
      <div
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
          transformOrigin: 'center center',
          transition: isPanning ? 'none' : 'transform 0.15s ease-out',
        }}
      >
        <svg
          ref={svgRef}
          viewBox="0 0 600 500"
          style={{ width: '100%', height: '100%' }}
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            {/* Grid pattern */}
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path
                d="M 30 0 L 0 0 0 30"
                fill="none"
                stroke="rgba(0,212,170,0.06)"
                strokeWidth="0.5"
              />
            </pattern>
            <pattern id="grid-fine" width="10" height="10" patternUnits="userSpaceOnUse">
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="rgba(0,212,170,0.025)"
                strokeWidth="0.3"
              />
            </pattern>
            {/* Glow filter */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glow-strong">
              <feGaussianBlur stdDeviation="8" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="soft-glow">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Vehicle marker */}
            <marker
              id="vehicle-marker"
              markerWidth="12"
              markerHeight="12"
              refX="6"
              refY="6"
              orient="auto"
            >
              <polygon points="0,0 12,6 0,12" fill="#00d4aa" />
            </marker>
            {/* Water area gradient */}
            <radialGradient id="water-gradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(20,60,120,0.3)" />
              <stop offset="100%" stopColor="rgba(10,30,60,0.1)" />
            </radialGradient>
          </defs>

          {/* Background */}
          <rect width="600" height="500" fill="#0a0e1a" />
          {showGrid && (
            <>
              <rect width="600" height="500" fill="url(#grid-fine)" />
              <rect width="600" height="500" fill="url(#grid)" />
            </>
          )}

          {/* Water bodies (Adyar River / Buckingham Canal approximation) */}
          <path
            d="M350,0 Q360,80 340,160 Q320,220 350,280 Q380,340 360,420 Q340,480 360,500"
            fill="none"
            stroke="rgba(30,80,160,0.35)"
            strokeWidth="20"
            strokeLinecap="round"
            style={{ filter: 'url(#soft-glow)' }}
          />
          <path
            d="M350,0 Q360,80 340,160 Q320,220 350,280 Q380,340 360,420 Q340,480 360,500"
            fill="none"
            stroke="rgba(40,120,220,0.15)"
            strokeWidth="40"
            strokeLinecap="round"
          />

          {/* Bay of Bengal (right side) */}
          <rect x="520" y="0" width="80" height="500" fill="rgba(15,40,80,0.3)" />
          <text
            x="555"
            y="250"
            fill="rgba(60,140,220,0.3)"
            fontSize="11"
            textAnchor="middle"
            transform="rotate(90,555,250)"
            fontFamily="monospace"
          >
            BAY OF BENGAL
          </text>

          {/* District regions */}
          {districts.map((d) => (
            <g key={d.name}>
              <ellipse
                cx={d.x}
                cy={d.y}
                rx={55}
                ry={35}
                fill={d.color}
                stroke="rgba(0,212,170,0.08)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </g>
          ))}

          {/* Road network */}
          {roads.map((road, i) => (
            <g key={i}>
              {/* Road glow */}
              <path
                d={road.d}
                fill="none"
                stroke={road.color}
                strokeWidth={road.width + 2}
                strokeLinecap="round"
                opacity={0.15}
                style={{ filter: 'url(#soft-glow)' }}
              />
              {/* Road line */}
              <path
                d={road.d}
                fill="none"
                stroke={road.color}
                strokeWidth={road.width}
                strokeLinecap="round"
                opacity={0.6}
                strokeDasharray={i % 3 === 0 ? '8 4' : 'none'}
              />
            </g>
          ))}

          {/* District labels */}
          {districts.map((d) => (
            <text
              key={d.name}
              x={d.x}
              y={d.y - 40}
              fill="rgba(200,220,240,0.5)"
              fontSize="8"
              textAnchor="middle"
              fontFamily="monospace"
              letterSpacing="1.5"
            >
              {d.name.toUpperCase()}
            </text>
          ))}

          {/* Road labels */}
          {roads.map((road, i) => {
            const parts = road.d.split(/[MLQ]/).filter(Boolean);
            const midpoint = parts[Math.floor(parts.length / 2)];
            const coords = midpoint
              ?.replace(/[A-Z]/g, '')
              .trim()
              .split(/[\s,]+/)
              .map(Number);
            if (!coords || coords.length < 2) return null;
            return (
              <text
                key={`label-${i}`}
                x={coords[0]}
                y={coords[1] - 6}
                fill="rgba(0,212,170,0.35)"
                fontSize="5"
                fontFamily="monospace"
                textAnchor="middle"
              >
                {road.name.toUpperCase()}
              </text>
            );
          })}

          {/* Coordinate labels along edges */}
          {Array.from({ length: 12 }, (_, i) => (
            <g key={`coord-x-${i}`}>
              <text
                x={i * 50 + 25}
                y={12}
                fill="rgba(0,212,170,0.2)"
                fontSize="5"
                fontFamily="monospace"
                textAnchor="middle"
              >
                {(13.0 + i * 0.005).toFixed(3)}
              </text>
            </g>
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <g key={`coord-y-${i}`}>
              <text
                x={8}
                y={i * 50 + 30}
                fill="rgba(0,212,170,0.2)"
                fontSize="5"
                fontFamily="monospace"
                textAnchor="start"
              >
                {(80.2 + i * 0.003).toFixed(3)}
              </text>
            </g>
          ))}

          {/* ===== HEATMAP LAYER ===== */}
          <AnimatePresence>
            {layers.heatmap &&
              heatmapPoints.map((pt) => (
                <motion.circle
                  key={`heat-${pt.id}`}
                  cx={pt.x}
                  cy={pt.y}
                  r={pt.size}
                  fill={getHeatColor(pt.intensity)}
                  style={{ filter: 'url(#glow-strong)' }}
                  initial={{ r: 0, opacity: 0 }}
                  animate={{
                    r: [pt.size * 0.85, pt.size * 1.15, pt.size * 0.85],
                    opacity: [0.6, 0.9, 0.6],
                  }}
                  exit={{ r: 0, opacity: 0 }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
          </AnimatePresence>

          {/* ===== VEHICLE LAYER ===== */}
          <AnimatePresence>
            {layers.vehicles &&
              vehicleRoutes.map((vehicle, vIdx) => {
                const pos = getVehiclePosition(vIdx);
                return (
                  <motion.g
                    key={`vehicle-${vehicle.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Vehicle trail */}
                    <path
                      d={vehicle.path
                        .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`)
                        .join(' ')}
                      fill="none"
                      stroke={vehicle.color}
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                      opacity={0.3}
                    />
                    {/* Vehicle glow */}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={14}
                      fill={vehicle.color}
                      opacity={0.15}
                      style={{ filter: 'url(#glow)' }}
                    />
                    {/* Vehicle body (triangle pointing in direction) */}
                    <g transform={`translate(${pos.x},${pos.y}) rotate(${pos.angle})`}>
                      <polygon
                        points="-8,-5 8,0 -8,5"
                        fill={vehicle.color}
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="0.5"
                        style={{ filter: 'url(#glow)' }}
                      />
                    </g>
                    {/* Vehicle label */}
                    <text
                      x={pos.x}
                      y={pos.y - 12}
                      fill={vehicle.color}
                      fontSize="5"
                      fontFamily="monospace"
                      textAnchor="middle"
                      opacity={0.7}
                    >
                      {vehicle.name}
                    </text>
                  </motion.g>
                );
              })}
          </AnimatePresence>

          {/* ===== REPORT LAYER ===== */}
          <AnimatePresence>
            {layers.reports &&
              reportPins.map((pin) => (
                <motion.g
                  key={`report-${pin.id}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onClick={() => setSelectedReport(pin)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Pulse ring */}
                  <motion.circle
                    cx={pin.x}
                    cy={pin.y}
                    r={12}
                    fill="none"
                    stroke={getSeverityColor(pin.severity)}
                    strokeWidth="1"
                    animate={{
                      r: [8, 18],
                      opacity: [0.6, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                  />
                  {/* Pin body */}
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r={5}
                    fill={getSeverityColor(pin.severity)}
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1"
                    style={{ filter: 'url(#glow)' }}
                  />
                  {/* Inner dot */}
                  <circle cx={pin.x} cy={pin.y} r={2} fill="rgba(255,255,255,0.8)" />
                  {/* Pin label */}
                  <text
                    x={pin.x}
                    y={pin.y + 14}
                    fill="rgba(200,220,240,0.5)"
                    fontSize="4.5"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    {pin.title}
                  </text>
                </motion.g>
              ))}
          </AnimatePresence>

          {/* ===== CLUSTER INDICATORS ===== */}
          {layers.reports && (
            <>
              <motion.g
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <circle
                  cx={310}
                  cy={210}
                  r={22}
                  fill="rgba(255,70,70,0.12)"
                  stroke="rgba(255,70,70,0.35)"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <text
                  x={310}
                  y={208}
                  fill="#ff6666"
                  fontSize="7"
                  fontFamily="monospace"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  12
                </text>
                <text
                  x={310}
                  y={217}
                  fill="rgba(255,100,100,0.5)"
                  fontSize="4"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  reports
                </text>
              </motion.g>

              <motion.g
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              >
                <circle
                  cx={370}
                  cy={290}
                  r={18}
                  fill="rgba(255,170,0,0.1)"
                  stroke="rgba(255,170,0,0.3)"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <text
                  x={370}
                  y={289}
                  fill="#ffaa00"
                  fontSize="6.5"
                  fontFamily="monospace"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  8
                </text>
                <text
                  x={370}
                  y={297}
                  fill="rgba(255,180,50,0.5)"
                  fontSize="4"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  reports
                </text>
              </motion.g>
            </>
          )}

          {/* ===== TRAFFIC LAYER (overlay) ===== */}
          {layers.traffic && (
            <>
              <path
                d="M80,180 Q180,175 280,180 Q380,185 480,170"
                fill="none"
                stroke="rgba(255,60,60,0.3)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M200,60 L250,180 L260,300 L250,420"
                fill="none"
                stroke="rgba(255,160,0,0.3)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <text x={150} y={170} fill="rgba(255,100,80,0.5)" fontSize="5" fontFamily="monospace">
                HEAVY
              </text>
              <text x={260} y={240} fill="rgba(255,180,50,0.5)" fontSize="5" fontFamily="monospace">
                MODERATE
              </text>
            </>
          )}

          {/* ===== POPULATION DENSITY (overlay) ===== */}
          {layers.populationDensity && (
            <>
              {[
                { x: 280, y: 180, r: 50, density: 'Very High' },
                { x: 200, y: 120, r: 35, density: 'High' },
                { x: 350, y: 330, r: 40, density: 'High' },
                { x: 420, y: 300, r: 30, density: 'Medium' },
                { x: 250, y: 390, r: 25, density: 'Medium' },
              ].map((zone, i) => (
                <g key={`pop-${i}`}>
                  <circle
                    cx={zone.x}
                    cy={zone.y}
                    r={zone.r}
                    fill="rgba(100,120,255,0.08)"
                    stroke="rgba(100,120,255,0.2)"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                  <text
                    x={zone.x}
                    y={zone.y}
                    fill="rgba(120,140,255,0.5)"
                    fontSize="5"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    {zone.density}
                  </text>
                </g>
              ))}
            </>
          )}

          {/* ===== RAINFALL LAYER ===== */}
          {layers.rainfall && (
            <>
              {Array.from({ length: 30 }, (_, i) => (
                <motion.line
                  key={`rain-${i}`}
                  x1={20 + Math.random() * 560}
                  y1={Math.random() * 100}
                  x2={15 + Math.random() * 560}
                  y2={20 + Math.random() * 100}
                  stroke="rgba(100,180,255,0.25)"
                  strokeWidth="0.5"
                  animate={{ y1: [0, 500], y2: [20, 520] }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: Math.random() * 3,
                  }}
                />
              ))}
              <text x={300} y={480} fill="rgba(100,180,255,0.4)" fontSize="7" fontFamily="monospace" textAnchor="middle">
                CHENNAI RAINFALL: 12.4mm/hr
              </text>
            </>
          )}

          {/* ===== FLOOD ZONES ===== */}
          {layers.floodZones && (
            <>
              {[
                { d: 'M320,240 Q360,260 380,300 Q400,340 360,370 Q320,350 310,300 Z', risk: 'HIGH' },
                { d: 'M180,300 Q220,320 240,360 Q250,380 220,390 Q180,370 170,340 Z', risk: 'MEDIUM' },
              ].map((flood, i) => (
                <g key={`flood-${i}`}>
                  <path
                    d={flood.d}
                    fill={
                      flood.risk === 'HIGH'
                        ? 'rgba(60,140,255,0.15)'
                        : 'rgba(60,140,255,0.08)'
                    }
                    stroke={
                      flood.risk === 'HIGH'
                        ? 'rgba(60,140,255,0.4)'
                        : 'rgba(60,140,255,0.2)'
                    }
                    strokeWidth="1"
                    strokeDasharray="4 2"
                  />
                </g>
              ))}
              <text
                x={350}
                y={310}
                fill="rgba(60,140,255,0.5)"
                fontSize="5"
                fontFamily="monospace"
                textAnchor="middle"
              >
                FLOOD RISK
              </text>
            </>
          )}

          {/* ===== POLLUTION LAYER ===== */}
          {layers.pollution && (
            <>
              {[
                { x: 280, y: 180, level: 85 },
                { x: 350, y: 280, level: 62 },
                { x: 420, y: 300, level: 78 },
                { x: 200, y: 130, level: 45 },
                { x: 300, y: 370, level: 55 },
              ].map((point, i) => (
                <g key={`poll-${i}`}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={20}
                    fill={`rgba(${point.level > 70 ? '255,100,50' : '255,200,50'},0.1)`}
                    stroke={`rgba(${point.level > 70 ? '255,100,50' : '255,200,50'},0.3)`}
                    strokeWidth="1"
                  />
                  <text
                    x={point.x}
                    y={point.y + 2}
                    fill={point.level > 70 ? 'rgba(255,100,50,0.7)' : 'rgba(255,200,50,0.7)'}
                    fontSize="6"
                    fontFamily="monospace"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    AQI {point.level}
                  </text>
                </g>
              ))}
            </>
          )}

          {/* Center crosshair */}
          <g opacity={0.15}>
            <line x1="295" y1="240" x2="305" y2="240" stroke="#00d4aa" strokeWidth="0.5" />
            <line x1="300" y1="235" x2="300" y2="245" stroke="#00d4aa" strokeWidth="0.5" />
            <circle cx="300" cy="240" r="8" fill="none" stroke="#00d4aa" strokeWidth="0.3" />
          </g>
        </svg>
      </div>

      {/* ============ TOP BAR ============ */}
      <motion.div
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        style={{
          ...glassPanel,
          position: 'absolute',
          top: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 16px',
          zIndex: 100,
          borderRadius: 16,
        }}
      >
        {/* Search */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(0,212,170,0.06)',
            border: '1px solid rgba(0,212,170,0.12)',
            borderRadius: 10,
            padding: '6px 12px',
            minWidth: 220,
          }}
        >
          <Search size={14} color="#00d4aa" />
          <span
            style={{
              color: 'rgba(200,220,240,0.4)',
              fontSize: 12,
              fontFamily: 'monospace',
            }}
          >
            Search location...
          </span>
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 24, background: 'rgba(0,212,170,0.15)' }} />

        {/* Date/Time */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ color: '#00d4aa', fontSize: 11, fontFamily: 'monospace', fontWeight: 600 }}>
            {timeString}
          </span>
          <span style={{ color: 'rgba(200,220,240,0.4)', fontSize: 8, fontFamily: 'monospace' }}>
            {dateString}
          </span>
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 24, background: 'rgba(0,212,170,0.15)' }} />

        {/* Action buttons */}
        {[
          { icon: Eye, label: 'Street View' },
          { icon: Route, label: 'Route Replay' },
          { icon: isFullscreen ? Minimize2 : Maximize2, label: isFullscreen ? 'Exit FS' : 'Full Screen' },
        ].map((btn) => (
          <motion.button
            key={btn.label}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (btn.label === 'Full Screen' || btn.label === 'Exit FS') {
                setIsFullscreen(!isFullscreen);
              }
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              background: 'rgba(0,212,170,0.08)',
              border: '1px solid rgba(0,212,170,0.12)',
              borderRadius: 8,
              padding: '5px 10px',
              color: '#00d4aa',
              fontSize: 10,
              fontFamily: 'monospace',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            <btn.icon size={12} />
            {btn.label}
          </motion.button>
        ))}
      </motion.div>

      {/* ============ LEFT PANEL - LAYER TOGGLES ============ */}
      <motion.div
        initial={{ x: -260 }}
        animate={{ x: leftPanelOpen ? 12 : -248 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        style={{
          ...glassPanel,
          position: 'absolute',
          top: 72,
          left: 0,
          width: 240,
          padding: 12,
          zIndex: 90,
          maxHeight: 'calc(100vh - 170px)',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Layers size={14} color="#00d4aa" />
            <span style={{ color: '#00d4aa', fontSize: 11, fontFamily: 'monospace', fontWeight: 700, letterSpacing: 1 }}>
              LAYERS
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setLeftPanelOpen(!leftPanelOpen)}
            style={{
              background: 'rgba(0,212,170,0.1)',
              border: 'none',
              borderRadius: 6,
              color: '#00d4aa',
              cursor: 'pointer',
              padding: 4,
              display: 'flex',
            }}
          >
            {leftPanelOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </motion.button>
        </div>

        <AnimatePresence>
          {leftPanelOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              {(
                Object.keys(layers) as (keyof typeof layers)[]
              ).map((layer) => {
                const icons: Record<string, React.ReactNode> = {
                  heatmap: <Thermometer size={12} />,
                  reports: <MapPin size={12} />,
                  vehicles: <Truck size={12} />,
                  traffic: <AlertTriangle size={12} />,
                  populationDensity: <Users size={12} />,
                  rainfall: <Droplets size={12} />,
                  floodZones: <Zap size={12} />,
                  pollution: <Wind size={12} />,
                };
                const labels: Record<string, string> = {
                  heatmap: 'Heatmap',
                  reports: 'Reports',
                  vehicles: 'Vehicles',
                  traffic: 'Traffic',
                  populationDensity: 'Population Density',
                  rainfall: 'Rainfall',
                  floodZones: 'Flood Zones',
                  pollution: 'Pollution',
                };
                return (
                  <motion.div
                    key={layer}
                    whileHover={{ x: 2 }}
                    onClick={() => toggleLayer(layer)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '7px 8px',
                      borderRadius: 8,
                      cursor: 'pointer',
                      marginBottom: 2,
                      background: layers[layer]
                        ? 'rgba(0,212,170,0.08)'
                        : 'transparent',
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: layers[layer] ? '#00d4aa' : 'rgba(200,220,240,0.4)' }}>
                        {icons[layer]}
                      </span>
                      <span
                        style={{
                          color: layers[layer] ? '#e0e8f0' : 'rgba(200,220,240,0.4)',
                          fontSize: 10,
                          fontFamily: 'monospace',
                        }}
                      >
                        {labels[layer]}
                      </span>
                    </div>
                    {/* Toggle switch */}
                    <div
                      style={{
                        width: 32,
                        height: 16,
                        borderRadius: 8,
                        background: layers[layer]
                          ? 'rgba(0,212,170,0.3)'
                          : 'rgba(200,220,240,0.1)',
                        position: 'relative',
                        transition: 'all 0.3s',
                        border: `1px solid ${layers[layer] ? 'rgba(0,212,170,0.4)' : 'rgba(200,220,240,0.1)'}`,
                      }}
                    >
                      <motion.div
                        animate={{
                          x: layers[layer] ? 16 : 0,
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: 6,
                          background: layers[layer] ? '#00d4aa' : 'rgba(200,220,240,0.3)',
                          position: 'absolute',
                          top: 1,
                          left: 1,
                        }}
                      />
                    </div>
                  </motion.div>
                );
              })}

              {/* Grid toggle */}
              <div
                style={{
                  borderTop: '1px solid rgba(0,212,170,0.1)',
                  marginTop: 6,
                  paddingTop: 8,
                }}
              >
                <motion.div
                  whileHover={{ x: 2 }}
                  onClick={() => setShowGrid(!showGrid)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '7px 8px',
                    borderRadius: 8,
                    cursor: 'pointer',
                    background: showGrid ? 'rgba(0,212,170,0.08)' : 'transparent',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Map size={12} color={showGrid ? '#00d4aa' : 'rgba(200,220,240,0.4)'} />
                    <span
                      style={{
                        color: showGrid ? '#e0e8f0' : 'rgba(200,220,240,0.4)',
                        fontSize: 10,
                        fontFamily: 'monospace',
                      }}
                    >
                      Grid Overlay
                    </span>
                  </div>
                  <div
                    style={{
                      width: 32,
                      height: 16,
                      borderRadius: 8,
                      background: showGrid ? 'rgba(0,212,170,0.3)' : 'rgba(200,220,240,0.1)',
                      position: 'relative',
                      border: `1px solid ${showGrid ? 'rgba(0,212,170,0.4)' : 'rgba(200,220,240,0.1)'}`,
                    }}
                  >
                    <motion.div
                      animate={{ x: showGrid ? 16 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: 6,
                        background: showGrid ? '#00d4aa' : 'rgba(200,220,240,0.3)',
                        position: 'absolute',
                        top: 1,
                        left: 1,
                      }}
                    />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ============ RIGHT PANEL - LEGEND ============ */}
      <motion.div
        initial={{ x: 260 }}
        animate={{ x: rightPanelOpen ? -248 : 12 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        style={{
          ...glassPanel,
          position: 'absolute',
          top: 72,
          right: 0,
          width: 220,
          padding: 12,
          zIndex: 90,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Info size={14} color="#00d4aa" />
            <span style={{ color: '#00d4aa', fontSize: 11, fontFamily: 'monospace', fontWeight: 700, letterSpacing: 1 }}>
              LEGEND
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setRightPanelOpen(!rightPanelOpen)}
            style={{
              background: 'rgba(0,212,170,0.1)',
              border: 'none',
              borderRadius: 6,
              color: '#00d4aa',
              cursor: 'pointer',
              padding: 4,
              display: 'flex',
            }}
          >
            {rightPanelOpen ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
          </motion.button>
        </div>

        <AnimatePresence>
          {rightPanelOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              {/* Heatmap Legend */}
              <div style={{ marginBottom: 12 }}>
                <span style={{ color: 'rgba(200,220,240,0.5)', fontSize: 8, fontFamily: 'monospace', letterSpacing: 1 }}>
                  WASTE DENSITY
                </span>
                <div
                  style={{
                    height: 8,
                    borderRadius: 4,
                    background: 'linear-gradient(to right, #00d4aa, #ffcc28, #ff8820, #ff3232)',
                    marginTop: 4,
                    marginBottom: 3,
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'rgba(0,212,170,0.6)', fontSize: 7, fontFamily: 'monospace' }}>LOW</span>
                  <span style={{ color: 'rgba(255,200,40,0.6)', fontSize: 7, fontFamily: 'monospace' }}>MED</span>
                  <span style={{ color: 'rgba(255,50,50,0.6)', fontSize: 7, fontFamily: 'monospace' }}>HIGH</span>
                </div>
              </div>

              {/* Marker types */}
              <div style={{ marginBottom: 12 }}>
                <span style={{ color: 'rgba(200,220,240,0.5)', fontSize: 8, fontFamily: 'monospace', letterSpacing: 1 }}>
                  MARKER TYPES
                </span>
                {[
                  { color: '#ff4444', label: 'Critical Report' },
                  { color: '#ffaa00', label: 'Warning Report' },
                  { color: '#00d4aa', label: 'Normal Report' },
                ].map((m) => (
                  <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: m.color,
                        boxShadow: `0 0 6px ${m.color}40`,
                      }}
                    />
                    <span style={{ color: 'rgba(200,220,240,0.5)', fontSize: 8, fontFamily: 'monospace' }}>
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Vehicle Legend */}
              <div style={{ marginBottom: 12 }}>
                <span style={{ color: 'rgba(200,220,240,0.5)', fontSize: 8, fontFamily: 'monospace', letterSpacing: 1 }}>
                  VEHICLES
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                  <svg width="16" height="10" viewBox="0 0 16 10">
                    <polygon points="0,0 16,5 0,10" fill="#00d4aa" />
                  </svg>
                  <span style={{ color: 'rgba(200,220,240,0.5)', fontSize: 8, fontFamily: 'monospace' }}>
                    EV Collection Truck
                  </span>
                </div>
              </div>

              {/* Map info */}
              <div
                style={{
                  borderTop: '1px solid rgba(0,212,170,0.1)',
                  paddingTop: 8,
                  marginTop: 4,
                }}
              >
                <span style={{ color: 'rgba(200,220,240,0.5)', fontSize: 8, fontFamily: 'monospace', letterSpacing: 1 }}>
                  MAP INFO
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginTop: 4 }}>
                  {[
                    { label: 'Zoom', value: `${(zoom * 100).toFixed(0)}%` },
                    { label: 'Districts', value: '8' },
                    { label: 'Active Routes', value: '3' },
                    { label: 'Reports', value: `${reportPins.length}` },
                  ].map((item) => (
                    <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'rgba(200,220,240,0.35)', fontSize: 8, fontFamily: 'monospace' }}>
                        {item.label}
                      </span>
                      <span style={{ color: 'rgba(0,212,170,0.6)', fontSize: 8, fontFamily: 'monospace' }}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ============ BOTTOM PANEL ============ */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.2 }}
        style={{
          ...glassPanel,
          position: 'absolute',
          bottom: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '10px 20px',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          borderRadius: 16,
        }}
      >
        {/* Route info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: 'rgba(0,212,170,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Navigation size={14} color="#00d4aa" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'nowrap' }}>
              {['T.Nagar', 'Mylapore', 'Adyar', 'Velachery'].map((place, i) => (
                <React.Fragment key={place}>
                  <span style={{ color: '#e0e8f0', fontSize: 10, fontFamily: 'monospace', fontWeight: 600 }}>
                    {place}
                  </span>
                  {i < 3 && (
                    <span style={{ color: '#00d4aa', fontSize: 8 }}>→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 2 }}>
              {[
                { icon: Route, label: '12.5 km' },
                { icon: Clock, label: '45 min' },
                { icon: Fuel, label: '15% saved' },
              ].map((stat) => (
                <div key={stat.label} style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <stat.icon size={9} color="rgba(0,212,170,0.5)" />
                  <span style={{ color: 'rgba(0,212,170,0.7)', fontSize: 8, fontFamily: 'monospace' }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 30, background: 'rgba(0,212,170,0.15)' }} />

        {/* Vehicle selector */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Truck size={12} color="#00d4aa" />
          <div
            style={{
              background: 'rgba(0,212,170,0.06)',
              border: '1px solid rgba(0,212,170,0.12)',
              borderRadius: 8,
              padding: '5px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              cursor: 'pointer',
            }}
          >
            <span style={{ color: '#e0e8f0', fontSize: 10, fontFamily: 'monospace' }}>
              {selectedVehicle}
            </span>
            <ChevronDown size={10} color="#00d4aa" />
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {[
            { icon: TrendingDown, value: '92%', label: 'Efficiency' },
            { icon: Shield, value: 'Safe', label: 'Status' },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                background: 'rgba(0,212,170,0.06)',
                borderRadius: 6,
                padding: '3px 8px',
              }}
            >
              <stat.icon size={10} color="#00d4aa" />
              <span style={{ color: '#e0e8f0', fontSize: 9, fontFamily: 'monospace', fontWeight: 600 }}>
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ============ INFO POPUP ============ */}
      <AnimatePresence>
        {selectedReport && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            style={{
              ...glassPanel,
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 320,
              padding: 16,
              zIndex: 200,
              borderRadius: 16,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: getSeverityColor(selectedReport.severity),
                    boxShadow: `0 0 10px ${getSeverityColor(selectedReport.severity)}50`,
                  }}
                />
                <span
                  style={{
                    color: '#e0e8f0',
                    fontSize: 13,
                    fontFamily: 'monospace',
                    fontWeight: 700,
                  }}
                >
                  {selectedReport.title}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedReport(null)}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 8,
                  color: 'rgba(200,220,240,0.6)',
                  cursor: 'pointer',
                  padding: 4,
                  display: 'flex',
                }}
              >
                <X size={14} />
              </motion.button>
            </div>

            <div
              style={{
                background: 'rgba(0,0,0,0.2)',
                borderRadius: 10,
                padding: 10,
                marginBottom: 10,
              }}
            >
              <p
                style={{
                  color: 'rgba(200,220,240,0.6)',
                  fontSize: 10,
                  fontFamily: 'monospace',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {selectedReport.description}
              </p>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { label: 'Severity', value: selectedReport.severity.toUpperCase(), color: getSeverityColor(selectedReport.severity) },
                { label: 'Location', value: `${selectedReport.x}°N, ${selectedReport.y}°E` },
                { label: 'Time', value: '2 min ago' },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    flex: 1,
                    background: 'rgba(0,212,170,0.04)',
                    borderRadius: 6,
                    padding: '5px 6px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ color: 'rgba(200,220,240,0.35)', fontSize: 7, fontFamily: 'monospace', marginBottom: 2 }}>
                    {item.label}
                  </div>
                  <div
                    style={{
                      color: item.color || 'rgba(0,212,170,0.7)',
                      fontSize: 9,
                      fontFamily: 'monospace',
                      fontWeight: 600,
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  flex: 1,
                  background: 'rgba(0,212,170,0.15)',
                  border: '1px solid rgba(0,212,170,0.3)',
                  borderRadius: 8,
                  padding: '6px 0',
                  color: '#00d4aa',
                  fontSize: 9,
                  fontFamily: 'monospace',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Dispatch Vehicle
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  flex: 1,
                  background: 'rgba(200,220,240,0.05)',
                  border: '1px solid rgba(200,220,240,0.1)',
                  borderRadius: 8,
                  padding: '6px 0',
                  color: 'rgba(200,220,240,0.5)',
                  fontSize: 9,
                  fontFamily: 'monospace',
                  cursor: 'pointer',
                }}
              >
                View Details
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ ZOOM INDICATOR ============ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          position: 'absolute',
          bottom: 70,
          right: 12,
          ...glassPanel,
          padding: '6px 10px',
          borderRadius: 8,
          zIndex: 80,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setZoom((z) => Math.min(3, z + 0.2))}
            style={{
              background: 'none',
              border: 'none',
              color: '#00d4aa',
              fontSize: 16,
              cursor: 'pointer',
              fontFamily: 'monospace',
            }}
          >
            +
          </motion.button>
          <div
            style={{
              width: 30,
              height: 1,
              background: 'rgba(0,212,170,0.2)',
            }}
          />
          <span style={{ color: 'rgba(0,212,170,0.5)', fontSize: 8, fontFamily: 'monospace' }}>
            {(zoom * 100).toFixed(0)}%
          </span>
          <div
            style={{
              width: 30,
              height: 1,
              background: 'rgba(0,212,170,0.2)',
            }}
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setZoom((z) => Math.max(0.5, z - 0.2))}
            style={{
              background: 'none',
              border: 'none',
              color: '#00d4aa',
              fontSize: 16,
              cursor: 'pointer',
              fontFamily: 'monospace',
            }}
          >
            −
          </motion.button>
        </div>
      </motion.div>

      {/* ============ COMPASS ============ */}
      <motion.div
        initial={{ opacity: 0, rotate: -90 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ delay: 0.4, type: 'spring' }}
        style={{
          position: 'absolute',
          bottom: 70,
          left: 12,
          ...glassPanel,
          width: 40,
          height: 40,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 80,
        }}
      >
        <div style={{ position: 'relative', width: 24, height: 24 }}>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 0,
              height: 0,
              borderLeft: '4px solid transparent',
              borderRight: '4px solid transparent',
              borderBottom: '10px solid #ff4444',
            }}
          />
          <span
            style={{
              position: 'absolute',
              top: -2,
              left: '50%',
              transform: 'translateX(-50%)',
              color: '#ff4444',
              fontSize: 6,
              fontFamily: 'monospace',
              fontWeight: 700,
            }}
          >
            N
          </span>
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 0,
              height: 0,
              borderLeft: '4px solid transparent',
              borderRight: '4px solid transparent',
              borderTop: '10px solid rgba(200,220,240,0.3)',
            }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default GISMap;
