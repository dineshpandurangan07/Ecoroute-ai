export interface Report {
  id: string;
  title: string;
  description: string;
  category: 'organic' | 'plastic' | 'hazardous' | 'medical' | 'ewaste' | 'construction' | 'mixed';
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'assigned' | 'in_progress' | 'collected' | 'resolved';
  location: { lat: number; lng: number; address: string };
  imageUrl: string;
  aiAnalysis: {
    wastePercentage: number;
    wasteCategory: string;
    confidence: number;
    estimatedVolume: string;
    priority: number;
    recommendedVehicle: string;
    estimatedPickup: string;
  };
  citizenId: string;
  citizenName: string;
  reportedAt: string;
  collectedAt?: string;
  municipalityId: string;
}

export interface Vehicle {
  id: string;
  name: string;
  type: 'compactor' | 'dumper' | 'tipper' | 'ev' | 'mini';
  status: 'active' | 'idle' | 'maintenance' | 'charging';
  location: { lat: number; lng: number };
  driver: { name: string; rating: number; phone: string; avatar: string };
  fuelLevel: number;
  batteryLevel?: number;
  capacity: number;
  currentLoad: number;
  route: string[];
  speed: number;
  idleTime: number;
  completedPickups: number;
  totalDistance: number;
  co2Saved: number;
}

export interface Route {
  id: string;
  name: string;
  algorithm: string;
  vehicles: string[];
  stops: number;
  estimatedTime: string;
  distance: string;
  fuelSaved: number;
  efficiency: number;
  status: 'active' | 'completed' | 'pending';
}

export interface Notification {
  id: string;
  type: 'overflow' | 'pickup' | 'route' | 'traffic' | 'weather' | 'emergency' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export interface Citizen {
  id: string;
  name: string;
  avatar: string;
  ecoCoins: number;
  badges: string[];
  rank: number;
  reportsCount: number;
  level: string;
}

export interface SustainabilityMetrics {
  carbonReduction: number;
  fuelSaved: number;
  treesSaved: number;
  plasticRecycled: number;
  waterProtected: number;
  energySaved: number;
  greenScore: number;
}

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  wind: number;
  aqi: number;
  co2: number;
}

export interface AnalyticsKPI {
  label: string;
  value: string | number;
  change: number;
  icon: string;
}

export interface WeeklyWasteData {
  day: string;
  organic: number;
  plastic: number;
  hazardous: number;
  mixed: number;
}

export interface MonthlyCollectionData {
  month: string;
  collected: number;
  target: number;
  efficiency: number;
}

export interface DistrictWasteData {
  name: string;
  waste: number;
  recycled: number;
  efficiency: number;
}

export interface HourlyReportData {
  hour: string;
  reports: number;
}

export interface OverflowPrediction {
  location: string;
  probability: number;
  riskLevel: string;
  binCapacity: number;
  currentLevel: number;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  ecoCoins: number;
  badges: string[];
  avatar: string;
}

export interface EmergencyAlert {
  id: string;
  type: string;
  location: string;
  severity: string;
  timestamp: string;
  status: string;
  description: string;
}

export interface AIChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface GamificationChallenge {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  reward: string;
  deadline: string;
}

export interface FleetStats {
  totalVehicles: number;
  activeVehicles: number;
  avgFuel: number;
  avgCapacity: number;
  totalTrips: number;
  totalDistance: number;
  co2Saved: number;
}

export interface HeatmapPoint {
  lat: number;
  lng: number;
  intensity: number;
}

export interface PopulationDensityZone {
  name: string;
  lat: number;
  lng: number;
  density: number;
  wasteGeneration: number;
}

// ─── REPORTS ──────────────────────────────────────────────────────────────────

export const reports: Report[] = [
  {
    id: 'RPT-001',
    title: 'Overflowing Organic Waste near T. Nagar Market',
    description:
      'Large pile of decomposing vegetables and fruit peels outside the vegetable market entrance. Bad smell spreading to nearby shops. Flies swarming the area since yesterday morning.',
    category: 'organic',
    severity: 'high',
    status: 'assigned',
    location: {
      lat: 13.0405,
      lng: 80.2335,
      address: 'Usman Road, T. Nagar, Chennai - 600017',
    },
    imageUrl: '/reports/rpt-001.jpg',
    aiAnalysis: {
      wastePercentage: 87,
      wasteCategory: 'Organic / Food Waste',
      confidence: 94.2,
      estimatedVolume: '2.4 cubic meters',
      priority: 8,
      recommendedVehicle: 'Compactor Truck',
      estimatedPickup: '2 hours',
    },
    citizenId: 'CIT-001',
    citizenName: 'Priya Lakshmi',
    reportedAt: '2026-07-25T06:30:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-01',
  },
  {
    id: 'RPT-002',
    title: 'Plastic Bottles Dumped on Marina Beach Service Road',
    description:
      'Hundreds of plastic bottles and wrappers dumped along the service road near Marina Beach lighthouse. Likely from street vendors after the evening rush.',
    category: 'plastic',
    severity: 'medium',
    status: 'in_progress',
    location: {
      lat: 13.0505,
      lng: 80.2824,
      address: 'Marina Beach Service Road, Triplicane, Chennai - 600005',
    },
    imageUrl: '/reports/rpt-002.jpg',
    aiAnalysis: {
      wastePercentage: 92,
      wasteCategory: 'Plastic / PET Bottles',
      confidence: 97.1,
      estimatedVolume: '1.8 cubic meters',
      priority: 6,
      recommendedVehicle: 'Mini Truck',
      estimatedPickup: '3 hours',
    },
    citizenId: 'CIT-003',
    citizenName: 'Rajesh Kumar',
    reportedAt: '2026-07-25T05:15:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-02',
  },
  {
    id: 'RPT-003',
    title: 'Hazardous Chemical Drums Near Coimbatore Industrial Estate',
    description:
      'Two rusted drums leaking unknown chemical substance near the entrance of SIDCO Industrial Estate. Strong pungent odor. Possible industrial waste dumping.',
    category: 'hazardous',
    severity: 'critical',
    status: 'pending',
    location: {
      lat: 11.0168,
      lng: 76.9558,
      address: 'SIDCO Industrial Estate, Coimbatore - 641021',
    },
    imageUrl: '/reports/rpt-003.jpg',
    aiAnalysis: {
      wastePercentage: 100,
      wasteCategory: 'Hazardous / Chemical Waste',
      confidence: 99.5,
      estimatedVolume: '0.5 cubic meters',
      priority: 10,
      recommendedVehicle: 'Hazmat Special Vehicle',
      estimatedPickup: '30 minutes (EMERGENCY)',
    },
    citizenId: 'CIT-007',
    citizenName: 'Vikram Raja',
    reportedAt: '2026-07-25T08:45:00Z',
    collectedAt: undefined,
    municipalityId: 'CBE-01',
  },
  {
    id: 'RPT-004',
    title: 'Medical Waste near Chennai General Hospital Back Gate',
    description:
      'Used syringes, bandages, and medicine packets scattered near the back entrance of Chennai General Hospital. Serious biohazard risk to pedestrians and animals.',
    category: 'medical',
    severity: 'critical',
    status: 'assigned',
    location: {
      lat: 13.0827,
      lng: 80.2707,
      address: 'Near General Hospital Back Gate, Park Town, Chennai - 600003',
    },
    imageUrl: '/reports/rpt-004.jpg',
    aiAnalysis: {
      wastePercentage: 100,
      wasteCategory: 'Medical / Biohazard Waste',
      confidence: 99.8,
      estimatedVolume: '0.3 cubic meters',
      priority: 10,
      recommendedVehicle: 'Medical Waste Special Vehicle',
      estimatedPickup: '15 minutes (EMERGENCY)',
    },
    citizenId: 'CIT-012',
    citizenName: 'Dr. Meenakshi Sundaram',
    reportedAt: '2026-07-25T07:00:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-01',
  },
  {
    id: 'RPT-005',
    title: 'E-Waste Pile at Madurai Bus Stand Area',
    description:
      'Old CRT monitors, keyboards, cables, and circuit boards dumped behind the auto stand near Mattuthavani. Looks like someone cleared out an office.',
    category: 'ewaste',
    severity: 'high',
    status: 'pending',
    location: {
      lat: 9.9252,
      lng: 78.1198,
      address: 'Mattuthavani Bus Stand, Madurai - 625020',
    },
    imageUrl: '/reports/rpt-005.jpg',
    aiAnalysis: {
      wastePercentage: 95,
      wasteCategory: 'E-Waste / Electronics',
      confidence: 96.3,
      estimatedVolume: '3.1 cubic meters',
      priority: 7,
      recommendedVehicle: 'Tipper Truck',
      estimatedPickup: '4 hours',
    },
    citizenId: 'CIT-015',
    citizenName: 'Karthik Balaji',
    reportedAt: '2026-07-25T04:20:00Z',
    collectedAt: undefined,
    municipalityId: 'MDU-01',
  },
  {
    id: 'RPT-006',
    title: 'Construction Debris Blocking Sidewalk in Anna Nagar',
    description:
      'Broken bricks, cement chunks, and sand dumped on the sidewalk near Anna Nagar Roundtana. Blocking pedestrian path and causing traffic bottleneck.',
    category: 'construction',
    severity: 'medium',
    status: 'assigned',
    location: {
      lat: 13.0850,
      lng: 80.2101,
      address: 'Anna Nagar Roundtana, Chennai - 600040',
    },
    imageUrl: '/reports/rpt-006.jpg',
    aiAnalysis: {
      wastePercentage: 88,
      wasteCategory: 'Construction / Demolition Debris',
      confidence: 93.7,
      estimatedVolume: '5.2 cubic meters',
      priority: 6,
      recommendedVehicle: 'Dumper Truck',
      estimatedPickup: '5 hours',
    },
    citizenId: 'CIT-004',
    citizenName: 'Anitha Raman',
    reportedAt: '2026-07-24T14:30:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-03',
  },
  {
    id: 'RPT-007',
    title: 'Mixed Waste Overflow at Velachery Lake Periphery',
    description:
      'Overflowing dumpster near Velachery Lake with mixed waste including food, plastic, and textile. Leachate seeping towards the lake. Immediate environmental concern.',
    category: 'mixed',
    severity: 'critical',
    status: 'in_progress',
    location: {
      lat: 12.9815,
      lng: 80.2180,
      address: 'Velachery Lake Road, Velachery, Chennai - 600042',
    },
    imageUrl: '/reports/rpt-007.jpg',
    aiAnalysis: {
      wastePercentage: 100,
      wasteCategory: 'Mixed / Unsorted Waste',
      confidence: 91.4,
      estimatedVolume: '8.7 cubic meters',
      priority: 9,
      recommendedVehicle: 'Compactor Truck + Dumper',
      estimatedPickup: '1 hour',
    },
    citizenId: 'CIT-009',
    citizenName: 'Suresh Babu',
    reportedAt: '2026-07-25T02:10:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-04',
  },
  {
    id: 'RPT-008',
    title: 'Organic Waste from Temple Festival in Mylapore',
    description:
      'Large quantity of flower garlands, banana leaves, and food remnants from last night\'s temple festival. Blocking the narrow street near Kapaleeshwarar Temple.',
    category: 'organic',
    severity: 'medium',
    status: 'resolved',
    location: {
      lat: 13.0339,
      lng: 80.2676,
      address: 'Mada Street, Mylapore, Chennai - 600004',
    },
    imageUrl: '/reports/rpt-008.jpg',
    aiAnalysis: {
      wastePercentage: 85,
      wasteCategory: 'Organic / Religious Waste',
      confidence: 95.8,
      estimatedVolume: '3.6 cubic meters',
      priority: 5,
      recommendedVehicle: 'Mini Truck',
      estimatedPickup: '2 hours',
    },
    citizenId: 'CIT-006',
    citizenName: 'Lakshmi Narayanan',
    reportedAt: '2026-07-24T22:00:00Z',
    collectedAt: '2026-07-25T01:30:00Z',
    municipalityId: 'CHN-01',
  },
  {
    id: 'RPT-009',
    title: 'Plastic Waste in Storm Drain - Adyar',
    description:
      'Storm drain choked with plastic bags, bottles, and packaging material. Waterlogging during last rain was caused by this blockage. Needs immediate clearing.',
    category: 'plastic',
    severity: 'high',
    status: 'assigned',
    location: {
      lat: 13.0067,
      lng: 80.2568,
      address: 'Adyar Main Road, Adyar, Chennai - 600020',
    },
    imageUrl: '/reports/rpt-009.jpg',
    aiAnalysis: {
      wastePercentage: 90,
      wasteCategory: 'Plastic / Mixed Packaging',
      confidence: 94.9,
      estimatedVolume: '1.2 cubic meters',
      priority: 8,
      recommendedVehicle: 'Mini Truck + Jetting Vehicle',
      estimatedPickup: '2 hours',
    },
    citizenId: 'CIT-011',
    citizenName: 'Venkatesh Iyer',
    reportedAt: '2026-07-25T05:50:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-04',
  },
  {
    id: 'RPT-010',
    title: 'Hazardous Paint Waste at Salem Construction Site',
    description:
      'Multiple cans of dried and semi-liquid paint dumped at an abandoned construction site. Chemical runoff visible on the ground.',
    category: 'hazardous',
    severity: 'high',
    status: 'pending',
    location: {
      lat: 11.6643,
      lng: 78.1460,
      address: 'Suramangalam, Salem - 636005',
    },
    imageUrl: '/reports/rpt-010.jpg',
    aiAnalysis: {
      wastePercentage: 100,
      wasteCategory: 'Hazardous / Paint Chemicals',
      confidence: 98.2,
      estimatedVolume: '0.8 cubic meters',
      priority: 9,
      recommendedVehicle: 'Hazmat Special Vehicle',
      estimatedPickup: '1 hour',
    },
    citizenId: 'CIT-018',
    citizenName: 'Murugan Selvam',
    reportedAt: '2026-07-25T03:40:00Z',
    collectedAt: undefined,
    municipalityId: 'SLM-01',
  },
  {
    id: 'RPT-011',
    title: 'Ward 14 Bin Overflow - Chromepet',
    description:
      'Municipal bin completely full, waste spilling onto the road. Scheduled collection was missed yesterday. Residents complaining of smell.',
    category: 'mixed',
    severity: 'high',
    status: 'in_progress',
    location: {
      lat: 12.9516,
      lng: 80.1414,
      address: 'GST Road, Chromepet, Chennai - 600044',
    },
    imageUrl: '/reports/rpt-011.jpg',
    aiAnalysis: {
      wastePercentage: 100,
      wasteCategory: 'Mixed / Domestic Waste',
      confidence: 88.6,
      estimatedVolume: '4.1 cubic meters',
      priority: 7,
      recommendedVehicle: 'Compactor Truck',
      estimatedPickup: '1 hour',
    },
    citizenId: 'CIT-020',
    citizenName: 'Deepa Krishnan',
    reportedAt: '2026-07-25T06:00:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-05',
  },
  {
    id: 'RPT-012',
    title: 'Medical Waste from Pharmacy - Tambaram',
    description:
      'Expired medicines and packaging material dumped behind a pharmacy near Tambaram railway station. Blister packs and syrup bottles visible.',
    category: 'medical',
    severity: 'medium',
    status: 'pending',
    location: {
      lat: 12.9249,
      lng: 80.1000,
      address: 'Tambaram Main Road, Tambaram - 600045',
    },
    imageUrl: '/reports/rpt-012.jpg',
    aiAnalysis: {
      wastePercentage: 100,
      wasteCategory: 'Medical / Pharmaceutical Waste',
      confidence: 97.6,
      estimatedVolume: '0.4 cubic meters',
      priority: 7,
      recommendedVehicle: 'Medical Waste Special Vehicle',
      estimatedPickup: '3 hours',
    },
    citizenId: 'CIT-022',
    citizenName: 'Revathi Mohan',
    reportedAt: '2026-07-24T16:20:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-05',
  },
  {
    id: 'RPT-013',
    title: 'Large E-Waste Dump in Coimbatore RS Area',
    description:
      'Abandoned warehouse area being used as illegal e-waste dump. Old servers, laptops, UPS batteries, and monitors piled up. Possible lead contamination.',
    category: 'ewaste',
    severity: 'critical',
    status: 'assigned',
    location: {
      lat: 11.0055,
      lng: 76.9711,
      address: 'Railway Station Road, Coimbatore - 641001',
    },
    imageUrl: '/reports/rpt-013.jpg',
    aiAnalysis: {
      wastePercentage: 96,
      wasteCategory: 'E-Waste / Heavy Electronics',
      confidence: 99.1,
      estimatedVolume: '12.3 cubic meters',
      priority: 9,
      recommendedVehicle: 'Dumper Truck + Special E-Waste Van',
      estimatedPickup: '2 hours',
    },
    citizenId: 'CIT-025',
    citizenName: 'Prakash Raj',
    reportedAt: '2026-07-25T07:30:00Z',
    collectedAt: undefined,
    municipalityId: 'CBE-02',
  },
  {
    id: 'RPT-014',
    title: 'Organic Waste from Fish Market - Kasimedu',
    description:
      'Fish scales, guts, and rotten fish waste from morning market. Extremely foul smell. Stray dogs scattering waste across the road.',
    category: 'organic',
    severity: 'high',
    status: 'in_progress',
    location: {
      lat: 13.1100,
      lng: 80.3015,
      address: 'Kasimedu Fish Market, Royapuram, Chennai - 600013',
    },
    imageUrl: '/reports/rpt-014.jpg',
    aiAnalysis: {
      wastePercentage: 82,
      wasteCategory: 'Organic / Fish / Seafood Waste',
      confidence: 96.4,
      estimatedVolume: '6.8 cubic meters',
      priority: 8,
      recommendedVehicle: 'Compactor Truck',
      estimatedPickup: '1 hour',
    },
    citizenId: 'CIT-028',
    citizenName: 'Senthil Nathan',
    reportedAt: '2026-07-25T04:00:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-02',
  },
  {
    id: 'RPT-015',
    title: 'Plastic Bags Entangled in Trees - Guindy National Park',
    description:
      'Dozens of plastic bags caught in trees along the Guindy National Park boundary. Wind-blown from nearby residential area. Threat to wildlife.',
    category: 'plastic',
    severity: 'high',
    status: 'pending',
    location: {
      lat: 13.0004,
      lng: 80.2270,
      address: 'Guindy National Park Boundary, Guindy, Chennai - 600025',
    },
    imageUrl: '/reports/rpt-015.jpg',
    aiAnalysis: {
      wastePercentage: 95,
      wasteCategory: 'Plastic / Carry Bags',
      confidence: 98.7,
      estimatedVolume: '0.6 cubic meters',
      priority: 7,
      recommendedVehicle: 'Mini Truck',
      estimatedPickup: '4 hours',
    },
    citizenId: 'CIT-030',
    citizenName: 'Arjun Venkat',
    reportedAt: '2026-07-24T12:00:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-04',
  },
  {
    id: 'RPT-016',
    title: 'Construction Waste from Metro Work - Alandur',
    description:
      'Debris from metro rail construction site dumped on vacant land. Broken concrete, rebar, and soil mixed with plastic. Environmental violation.',
    category: 'construction',
    severity: 'medium',
    status: 'resolved',
    location: {
      lat: 12.9974,
      lng: 80.1614,
      address: 'Alandur Metro Station, Alandur - 600016',
    },
    imageUrl: '/reports/rpt-016.jpg',
    aiAnalysis: {
      wastePercentage: 86,
      wasteCategory: 'Construction / Metro Debris',
      confidence: 92.3,
      estimatedVolume: '15.0 cubic meters',
      priority: 5,
      recommendedVehicle: 'Dumper Truck x2',
      estimatedPickup: '6 hours',
    },
    citizenId: 'CIT-033',
    citizenName: 'Ganesh Prasad',
    reportedAt: '2026-07-23T10:00:00Z',
    collectedAt: '2026-07-23T18:00:00Z',
    municipalityId: 'CHN-05',
  },
  {
    id: 'RPT-017',
    title: 'Hazardous Battery Waste - Trichy Industrial Area',
    description:
      'Dozens of car and inverter batteries dumped in an open plot. Acid leaking into soil. Immediate environmental hazard.',
    category: 'hazardous',
    severity: 'critical',
    status: 'pending',
    location: {
      lat: 10.7905,
      lng: 78.7047,
      address: 'Industrial Estate, Trichy - 620010',
    },
    imageUrl: '/reports/rpt-017.jpg',
    aiAnalysis: {
      wastePercentage: 100,
      wasteCategory: 'Hazardous / Battery Acid',
      confidence: 99.3,
      estimatedVolume: '2.0 cubic meters',
      priority: 10,
      recommendedVehicle: 'Hazmat Special Vehicle',
      estimatedPickup: '30 minutes (EMERGENCY)',
    },
    citizenId: 'CIT-036',
    citizenName: 'Chandrasekar Thiru',
    reportedAt: '2026-07-25T06:15:00Z',
    collectedAt: undefined,
    municipalityId: 'TRY-01',
  },
  {
    id: 'RPT-018',
    title: 'Mixed Waste Dump near Vandalur Zoo Entrance',
    description:
      'Tourists leaving behind food packets, bottles, and wrappers near the zoo entrance. Overflowing bins. Bad image for the city.',
    category: 'mixed',
    severity: 'medium',
    status: 'assigned',
    location: {
      lat: 12.8822,
      lng: 80.0859,
      address: 'Vandalur Zoo, Vandalur, Chennai - 600048',
    },
    imageUrl: '/reports/rpt-018.jpg',
    aiAnalysis: {
      wastePercentage: 80,
      wasteCategory: 'Mixed / Tourist Waste',
      confidence: 89.5,
      estimatedVolume: '3.3 cubic meters',
      priority: 5,
      recommendedVehicle: 'Mini Truck',
      estimatedPickup: '3 hours',
    },
    citizenId: 'CIT-039',
    citizenName: 'Nandhini Devi',
    reportedAt: '2026-07-24T18:45:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-05',
  },
  {
    id: 'RPT-019',
    title: 'Organic Waste from Biriyani Shops - Pallavaram',
    description:
      'Multiple biriyani shops dumping leftover food and cooking oil waste behind the shops. Rats and stray animals gathering. Health code violation.',
    category: 'organic',
    severity: 'high',
    status: 'pending',
    location: {
      lat: 12.9675,
      lng: 80.1491,
      address: 'Pallavaram High Road, Pallavaram - 600043',
    },
    imageUrl: '/reports/rpt-019.jpg',
    aiAnalysis: {
      wastePercentage: 83,
      wasteCategory: 'Organic / Food / Cooking Waste',
      confidence: 93.6,
      estimatedVolume: '4.7 cubic meters',
      priority: 7,
      recommendedVehicle: 'Compactor Truck',
      estimatedPickup: '2 hours',
    },
    citizenId: 'CIT-042',
    citizenName: 'Fatima Begum',
    reportedAt: '2026-07-25T03:00:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-05',
  },
  {
    id: 'RPT-020',
    title: 'Plastic Pellet Spill near Manali Petrochemical Plant',
    description:
      'Thousands of plastic resin pellets spilled on the road near the petrochemical plant gate. Slippery surface causing bike skids.',
    category: 'plastic',
    severity: 'medium',
    status: 'resolved',
    location: {
      lat: 13.1630,
      lng: 80.2570,
      address: 'Manali Industrial Area, Chennai - 600058',
    },
    imageUrl: '/reports/rpt-020.jpg',
    aiAnalysis: {
      wastePercentage: 94,
      wasteCategory: 'Plastic / Industrial Pellets',
      confidence: 97.8,
      estimatedVolume: '0.9 cubic meters',
      priority: 5,
      recommendedVehicle: 'Mini Truck + Sweepers',
      estimatedPickup: '3 hours',
    },
    citizenId: 'CIT-045',
    citizenName: 'Ramanathan V',
    reportedAt: '2026-07-24T09:30:00Z',
    collectedAt: '2026-07-24T12:00:00Z',
    municipalityId: 'CHN-06',
  },
  {
    id: 'RPT-021',
    title: 'Sewage-Mixed Waste near Nungambakkam Canal',
    description:
      'Canal banks littered with diapers, sanitary waste, and household garbage flowing from a broken sewage line. Public health emergency.',
    category: 'hazardous',
    severity: 'critical',
    status: 'assigned',
    location: {
      lat: 13.0604,
      lng: 80.2430,
      address: 'Nungambakkam High Road, Chennai - 600034',
    },
    imageUrl: '/reports/rpt-021.jpg',
    aiAnalysis: {
      wastePercentage: 100,
      wasteCategory: 'Hazardous / Sewage Mixed',
      confidence: 98.9,
      estimatedVolume: '7.2 cubic meters',
      priority: 10,
      recommendedVehicle: 'Jetting Vehicle + Compactor',
      estimatedPickup: '45 minutes (EMERGENCY)',
    },
    citizenId: 'CIT-048',
    citizenName: 'Shalini Rajan',
    reportedAt: '2026-07-25T05:30:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-01',
  },
  {
    id: 'RPT-022',
    title: 'Broken Glass and Mirror Waste - Porur',
    description:
      'Shattered glass from a搬迁 (relocation) truck dumped near Porur junction. Sharp fragments spread across 10 meters. Risk to pedestrians and pets.',
    category: 'mixed',
    severity: 'medium',
    status: 'pending',
    location: {
      lat: 13.0382,
      lng: 80.1563,
      address: 'Porur Junction, Porur, Chennai - 600125',
    },
    imageUrl: '/reports/rpt-022.jpg',
    aiAnalysis: {
      wastePercentage: 78,
      wasteCategory: 'Mixed / Glass Hazard',
      confidence: 91.2,
      estimatedVolume: '1.1 cubic meters',
      priority: 6,
      recommendedVehicle: 'Mini Truck + Safety Crew',
      estimatedPickup: '2 hours',
    },
    citizenId: 'CIT-050',
    citizenName: 'Mohammed Farooq',
    reportedAt: '2026-07-25T07:45:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-03',
  },
  {
    id: 'RPT-023',
    title: 'E-Waste from IT Company Decommissioning - Sholinganallur',
    description:
      'IT company throwing out 200+ monitors, keyboards, and server racks into the open. Massive e-waste violation. Immediate action needed.',
    category: 'ewaste',
    severity: 'high',
    status: 'pending',
    location: {
      lat: 12.9010,
      lng: 80.2275,
      address: 'OMR IT Corridor, Sholinganallur, Chennai - 600119',
    },
    imageUrl: '/reports/rpt-023.jpg',
    aiAnalysis: {
      wastePercentage: 97,
      wasteCategory: 'E-Waste / IT Equipment',
      confidence: 99.4,
      estimatedVolume: '18.5 cubic meters',
      priority: 8,
      recommendedVehicle: 'Dumper Truck + E-Waste Van x2',
      estimatedPickup: '3 hours',
    },
    citizenId: 'CIT-053',
    citizenName: 'Lavanya Suresh',
    reportedAt: '2026-07-25T08:15:00Z',
    collectedAt: undefined,
    municipalityId: 'CHN-04',
  },
  {
    id: 'RPT-024',
    title: 'Coimbatore Sulur Lake Pollution - Textile Waste',
    description:
      'Colored dye waste and textile scraps dumped near Sulur Lake. Water turning unnatural colors. Fish dying. Urgent environmental response needed.',
    category: 'hazardous',
    severity: 'critical',
    status: 'pending',
    location: {
      lat: 11.0265,
      lng: 77.1210,
      address: 'Sulur Lake Periphery, Coimbatore - 641402',
    },
    imageUrl: '/reports/rpt-024.jpg',
    aiAnalysis: {
      wastePercentage: 100,
      wasteCategory: 'Hazardous / Textile Dye Waste',
      confidence: 98.7,
      estimatedVolume: '25.0 cubic meters',
      priority: 10,
      recommendedVehicle: 'Hazmat Special + Dumper x3',
      estimatedPickup: '1 hour (EMERGENCY)',
    },
    citizenId: 'CIT-056',
    citizenName: 'Bharathi Kannan',
    reportedAt: '2026-07-25T04:50:00Z',
    collectedAt: undefined,
    municipalityId: 'CBE-03',
  },
];

// ─── VEHICLES ─────────────────────────────────────────────────────────────────

export const vehicles: Vehicle[] = [
  {
    id: 'VHC-001',
    name: 'Chennai Compactor Alpha',
    type: 'compactor',
    status: 'active',
    location: { lat: 13.0569, lng: 80.2425 },
    driver: {
      name: 'Senthil Kumar',
      rating: 4.8,
      phone: '+91-98401-12345',
      avatar: '🧑‍🦱',
    },
    fuelLevel: 72,
    capacity: 12,
    currentLoad: 8.5,
    route: ['RPT-002', 'RPT-009', 'RPT-014'],
    speed: 22,
    idleTime: 0,
    completedPickups: 14,
    totalDistance: 187,
    co2Saved: 34.2,
  },
  {
    id: 'VHC-002',
    name: 'Coimbatore Hazmat Unit',
    type: 'tipper',
    status: 'active',
    location: { lat: 11.0120, lng: 76.9600 },
    driver: {
      name: 'Ravi Shankar',
      rating: 4.9,
      phone: '+91-98402-23456',
      avatar: '👨‍🔧',
    },
    fuelLevel: 88,
    capacity: 8,
    currentLoad: 2.1,
    route: ['RPT-003', 'RPT-017'],
    speed: 30,
    idleTime: 0,
    completedPickups: 6,
    totalDistance: 95,
    co2Saved: 18.5,
  },
  {
    id: 'VHC-003',
    name: 'Chennai EV Green Rider',
    type: 'ev',
    status: 'charging',
    location: { lat: 13.0350, lng: 80.2200 },
    driver: {
      name: 'Kavitha Devi',
      rating: 4.7,
      phone: '+91-98403-34567',
      avatar: '👩‍🦰',
    },
    fuelLevel: 0,
    batteryLevel: 34,
    capacity: 4,
    currentLoad: 0,
    route: [],
    speed: 0,
    idleTime: 45,
    completedPickups: 8,
    totalDistance: 52,
    co2Saved: 42.0,
  },
  {
    id: 'VHC-004',
    name: 'Madurai Mini Mover',
    type: 'mini',
    status: 'active',
    location: { lat: 9.9300, lng: 78.1250 },
    driver: {
      name: 'Muthu Ramalingam',
      rating: 4.5,
      phone: '+91-98404-45678',
      avatar: '🧔',
    },
    fuelLevel: 65,
    capacity: 3,
    currentLoad: 2.8,
    route: ['RPT-005'],
    speed: 18,
    idleTime: 0,
    completedPickups: 11,
    totalDistance: 67,
    co2Saved: 8.3,
  },
  {
    id: 'VHC-005',
    name: 'Chennai Dumper Bravo',
    type: 'dumper',
    status: 'active',
    location: { lat: 13.0900, lng: 80.2150 },
    driver: {
      name: 'Muruganandan',
      rating: 4.6,
      phone: '+91-98405-56789',
      avatar: '👷',
    },
    fuelLevel: 54,
    capacity: 15,
    currentLoad: 11.2,
    route: ['RPT-006', 'RPT-016'],
    speed: 25,
    idleTime: 0,
    completedPickups: 9,
    totalDistance: 134,
    co2Saved: 22.1,
  },
  {
    id: 'VHC-006',
    name: 'Chennai Medical Unit',
    type: 'tipper',
    status: 'active',
    location: { lat: 13.0800, lng: 80.2680 },
    driver: {
      name: 'Dr. Anand Krishnamurthy',
      rating: 5.0,
      phone: '+91-98406-67890',
      avatar: '🧑‍⚕️',
    },
    fuelLevel: 91,
    capacity: 5,
    currentLoad: 0.8,
    route: ['RPT-004', 'RPT-012'],
    speed: 35,
    idleTime: 0,
    completedPickups: 4,
    totalDistance: 48,
    co2Saved: 9.7,
  },
  {
    id: 'VHC-007',
    name: 'Salem Hazmat Response',
    type: 'tipper',
    status: 'idle',
    location: { lat: 11.6640, lng: 78.1500 },
    driver: {
      name: 'Palaniappan',
      rating: 4.4,
      phone: '+91-98407-78901',
      avatar: '🧑‍🏭',
    },
    fuelLevel: 78,
    capacity: 8,
    currentLoad: 0,
    route: [],
    speed: 0,
    idleTime: 120,
    completedPickups: 5,
    totalDistance: 72,
    co2Saved: 11.3,
  },
  {
    id: 'VHC-008',
    name: 'Trichy Compactor Unit',
    type: 'compactor',
    status: 'maintenance',
    location: { lat: 10.7950, lng: 78.7000 },
    driver: {
      name: 'Thirumalai',
      rating: 4.3,
      phone: '+91-98408-89012',
      avatar: '🧑‍🔧',
    },
    fuelLevel: 45,
    capacity: 12,
    currentLoad: 3.2,
    route: [],
    speed: 0,
    idleTime: 960,
    completedPickups: 12,
    totalDistance: 156,
    co2Saved: 27.8,
  },
  {
    id: 'VHC-009',
    name: 'Coimbatore EV EcoVolt',
    type: 'ev',
    status: 'active',
    location: { lat: 11.0200, lng: 76.9800 },
    driver: {
      name: 'Anitha Shankar',
      rating: 4.8,
      phone: '+91-98409-90123',
      avatar: '👩‍💻',
    },
    fuelLevel: 0,
    batteryLevel: 67,
    capacity: 4,
    currentLoad: 1.5,
    route: ['RPT-013'],
    speed: 15,
    idleTime: 0,
    completedPickups: 10,
    totalDistance: 44,
    co2Saved: 55.6,
  },
  {
    id: 'VHC-010',
    name: 'Chennai Dumper Charlie',
    type: 'dumper',
    status: 'active',
    location: { lat: 13.0100, lng: 80.2300 },
    driver: {
      name: 'Rajendran P',
      rating: 4.5,
      phone: '+91-98410-01234',
      avatar: '👨‍🍳',
    },
    fuelLevel: 60,
    capacity: 15,
    currentLoad: 9.8,
    route: ['RPT-007', 'RPT-011', 'RPT-022'],
    speed: 20,
    idleTime: 0,
    completedPickups: 7,
    totalDistance: 109,
    co2Saved: 19.4,
  },
  {
    id: 'VHC-011',
    name: 'Chennai Mini Compact',
    type: 'mini',
    status: 'idle',
    location: { lat: 13.0650, lng: 80.2550 },
    driver: {
      name: 'Vignesh T',
      rating: 4.2,
      phone: '+91-98411-12345',
      avatar: '🧑‍🎓',
    },
    fuelLevel: 82,
    capacity: 3,
    currentLoad: 0,
    route: [],
    speed: 0,
    idleTime: 30,
    completedPickups: 16,
    totalDistance: 78,
    co2Saved: 10.1,
  },
  {
    id: 'VHC-012',
    name: 'Tambaram EV Zipper',
    type: 'ev',
    status: 'active',
    location: { lat: 12.9280, lng: 80.1050 },
    driver: {
      name: 'Saravanan K',
      rating: 4.6,
      phone: '+91-98412-23456',
      avatar: '🧑‍🚀',
    },
    fuelLevel: 0,
    batteryLevel: 81,
    capacity: 4,
    currentLoad: 0.9,
    route: ['RPT-018', 'RPT-019'],
    speed: 12,
    idleTime: 0,
    completedPickups: 13,
    totalDistance: 38,
    co2Saved: 48.2,
  },
];

// ─── ROUTES ───────────────────────────────────────────────────────────────────

export const routes: Route[] = [
  {
    id: 'RT-001',
    name: 'Chennai Central Organic Loop',
    algorithm: 'Genetic Algorithm + ACO',
    vehicles: ['VHC-001'],
    stops: 12,
    estimatedTime: '3h 20m',
    distance: '42.5 km',
    fuelSaved: 18.3,
    efficiency: 94,
    status: 'active',
  },
  {
    id: 'RT-002',
    name: 'Coimbatore Hazardous Response',
    algorithm: 'Dijkstra + Priority Queue',
    vehicles: ['VHC-002', 'VHC-007'],
    stops: 4,
    estimatedTime: '1h 45m',
    distance: '28.0 km',
    fuelSaved: 12.1,
    efficiency: 97,
    status: 'active',
  },
  {
    id: 'RT-003',
    name: 'South Chennai EV Collection',
    algorithm: 'Ant Colony Optimization',
    vehicles: ['VHC-003', 'VHC-012'],
    stops: 8,
    estimatedTime: '2h 30m',
    distance: '31.2 km',
    fuelSaved: 0,
    efficiency: 91,
    status: 'pending',
  },
  {
    id: 'RT-004',
    name: 'Madurai Heritage Zone Sweep',
    algorithm: 'Simulated Annealing',
    vehicles: ['VHC-004'],
    stops: 6,
    estimatedTime: '2h 00m',
    distance: '18.7 km',
    fuelSaved: 7.5,
    efficiency: 88,
    status: 'active',
  },
  {
    id: 'RT-005',
    name: 'North Chennai Construction Route',
    algorithm: 'Greedy Nearest Neighbor',
    vehicles: ['VHC-005', 'VHC-010'],
    stops: 9,
    estimatedTime: '4h 15m',
    distance: '56.3 km',
    fuelSaved: 24.6,
    efficiency: 86,
    status: 'active',
  },
  {
    id: 'RT-006',
    name: 'Medical Emergency Fleet',
    algorithm: 'Priority-Based Routing',
    vehicles: ['VHC-006'],
    stops: 3,
    estimatedTime: '1h 00m',
    distance: '14.8 km',
    fuelSaved: 5.2,
    efficiency: 99,
    status: 'active',
  },
  {
    id: 'RT-007',
    name: 'Coimbatore EV Short Loop',
    algorithm: 'A* Pathfinding + Battery Constraints',
    vehicles: ['VHC-009'],
    stops: 5,
    estimatedTime: '1h 30m',
    distance: '22.1 km',
    fuelSaved: 0,
    efficiency: 93,
    status: 'completed',
  },
  {
    id: 'RT-008',
    name: 'Chennai Coastal Cleanup Express',
    algorithm: 'Multi-Objective Optimization',
    vehicles: ['VHC-001', 'VHC-011'],
    stops: 15,
    estimatedTime: '5h 00m',
    distance: '68.9 km',
    fuelSaved: 31.2,
    efficiency: 90,
    status: 'pending',
  },
  {
    id: 'RT-009',
    name: 'Trichy Industrial Hazmat',
    algorithm: 'Dynamic Time-Window Routing',
    vehicles: ['VHC-008'],
    stops: 2,
    estimatedTime: '0h 45m',
    distance: '8.5 km',
    fuelSaved: 3.8,
    efficiency: 96,
    status: 'pending',
  },
];

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────

export const notifications: Notification[] = [
  {
    id: 'NTF-001',
    type: 'overflow',
    title: 'Bin Overflow Detected',
    message:
      'Ward 12, Velachery bin at 98% capacity. Next pickup scheduled in 2 hours but may need early dispatch.',
    timestamp: '2026-07-25T06:45:00Z',
    read: false,
    priority: 'high',
  },
  {
    id: 'NTF-002',
    type: 'pickup',
    title: 'Pickup Completed',
    message:
      'VHC-001 completed collection at T. Nagar Market. 2.4m³ organic waste collected. Route efficiency: 94%.',
    timestamp: '2026-07-25T06:30:00Z',
    read: true,
    priority: 'low',
  },
  {
    id: 'NTF-003',
    type: 'route',
    title: 'Route Optimization Updated',
    message:
      'Chennai Central Organic Loop re-optimized. 3 new stops added. Estimated fuel savings increased by 12%.',
    timestamp: '2026-07-25T06:00:00Z',
    read: false,
    priority: 'medium',
  },
  {
    id: 'NTF-004',
    type: 'traffic',
    title: 'Heavy Traffic on OMR',
    message:
      'GPS data shows 45-min delay on Old Mahabalipuram Road near Sholinganallur. Rerouting VHC-010.',
    timestamp: '2026-07-25T05:50:00Z',
    read: false,
    priority: 'medium',
  },
  {
    id: 'NTF-005',
    type: 'weather',
    title: 'Heavy Rain Expected',
    message:
      'IMD predicts heavy rainfall in Chennai between 2PM-8PM today. Consider advancing afternoon collections.',
    timestamp: '2026-07-25T05:00:00Z',
    read: true,
    priority: 'high',
  },
  {
    id: 'NTF-006',
    type: 'emergency',
    title: 'HAZMAT Alert - Chemical Spill',
    message:
      'Critical hazardous waste reported near SIDCO Industrial Estate, Coimbatore. HAZMAT unit VHC-002 dispatched.',
    timestamp: '2026-07-25T08:50:00Z',
    read: false,
    priority: 'critical',
  },
  {
    id: 'NTF-007',
    type: 'system',
    title: 'AI Model Updated',
    message:
      'Waste classification model retrained with 5,000 new images. Accuracy improved from 94.2% to 96.8%.',
    timestamp: '2026-07-25T04:00:00Z',
    read: true,
    priority: 'low',
  },
  {
    id: 'NTF-008',
    type: 'overflow',
    title: 'Predicted Overflow in 3 Hours',
    message:
      'AI predicts Ward 8, Adyar bin will overflow by 9:30 AM. Pre-emptive collection dispatched.',
    timestamp: '2026-07-25T06:30:00Z',
    read: false,
    priority: 'high',
  },
  {
    id: 'NTF-009',
    type: 'pickup',
    title: 'Emergency Medical Waste Collected',
    message:
      'VHC-006 collected biohazard waste from Park Town. All safety protocols followed. Awaiting disposal confirmation.',
    timestamp: '2026-07-25T07:30:00Z',
    read: true,
    priority: 'medium',
  },
  {
    id: 'NTF-010',
    type: 'traffic',
    title: 'Road Closure - Anna Nagar',
    message: 'Metro construction closing 2nd Avenue, Anna Nagar until Friday. Alternative routes activated.',
    timestamp: '2026-07-25T03:00:00Z',
    read: true,
    priority: 'low',
  } as Notification,
  {
    id: 'NTF-011',
    type: 'route',
    title: 'Fleet Battery Low Warning',
    message:
      'VHC-003 battery at 34%. Return to depot charging station. Route reassigned to VHC-011.',
    timestamp: '2026-07-25T06:15:00Z',
    read: false,
    priority: 'high',
  },
  {
    id: 'NTF-012',
    type: 'emergency',
    title: 'Fire Risk - Dry Waste Accumulation',
    message:
      'Satellite imagery shows large dry waste pile in Manali industrial area. Fire risk: HIGH. Dispatching inspection.',
    timestamp: '2026-07-25T07:00:00Z',
    read: false,
    priority: 'critical',
  },
  {
    id: 'NTF-013',
    type: 'system',
    title: 'Monthly Report Generated',
    message:
      'June 2026 performance report is ready. Carbon reduction: 34.2 tonnes. Fleet efficiency: 91.3%.',
    timestamp: '2026-07-25T00:00:00Z',
    read: true,
    priority: 'low',
  },
  {
    id: 'NTF-014',
    type: 'weather',
    title: 'Cyclone Watch - Bay of Bengal',
    message:
      'Cyclone alert for Tamil Nadu coast. Emergency waste collection protocol activated. Secure all vehicles.',
    timestamp: '2026-07-25T02:30:00Z',
    read: false,
    priority: 'critical',
  },
  {
    id: 'NTF-015',
    type: 'overflow',
    title: 'Market Area Overflow Risk',
    message:
      'T. Nagar market bins likely to overflow by 10AM due to festival prep waste. Extra mini truck dispatched.',
    timestamp: '2026-07-25T06:00:00Z',
    read: false,
    priority: 'high',
  },
  {
    id: 'NTF-016',
    type: 'pickup',
    title: 'Delayed Pickup Alert',
    message:
      'VHC-008 delayed due to maintenance. 3 scheduled pickups in Trichy will be handled by backup unit.',
    timestamp: '2026-07-25T05:45:00Z',
    read: true,
    priority: 'medium',
  },
  {
    id: 'NTF-017',
    type: 'system',
    title: 'New Citizen Report',
    message:
      '15 new waste reports submitted by citizens in the last hour. 3 marked as critical by AI analysis.',
    timestamp: '2026-07-25T06:50:00Z',
    read: false,
    priority: 'medium',
  },
];

// ─── CITIZENS ─────────────────────────────────────────────────────────────────

export const citizens: Citizen[] = [
  {
    id: 'CIT-001',
    name: 'Priya Lakshmi',
    avatar: '👩',
    ecoCoins: 2450,
    badges: ['Early Reporter', 'Eco Warrior', '100 Reports', 'Community Champion'],
    rank: 3,
    reportsCount: 142,
    level: 'Gold',
  },
  {
    id: 'CIT-002',
    name: 'Arun Prakash',
    avatar: '👨',
    ecoCoins: 1890,
    badges: ['Plastic Fighter', 'Street Guardian'],
    rank: 7,
    reportsCount: 98,
    level: 'Silver',
  },
  {
    id: 'CIT-003',
    name: 'Rajesh Kumar',
    avatar: '🧑',
    ecoCoins: 3120,
    badges: ['Eco Warrior', '500 Reports', 'Top Reporter', 'Green Ambassador'],
    rank: 1,
    reportsCount: 231,
    level: 'Platinum',
  },
  {
    id: 'CIT-004',
    name: 'Anitha Raman',
    avatar: '👩‍🦱',
    ecoCoins: 1560,
    badges: ['Community Champion', 'First Responder'],
    rank: 11,
    reportsCount: 74,
    level: 'Silver',
  },
  {
    id: 'CIT-005',
    name: 'Venkata Subramaniam',
    avatar: '👴',
    ecoCoins: 890,
    badges: ['Neighborhood Watch'],
    rank: 22,
    reportsCount: 41,
    level: 'Bronze',
  },
  {
    id: 'CIT-006',
    name: 'Lakshmi Narayanan',
    avatar: '👵',
    ecoCoins: 2100,
    badges: ['Heritage Protector', 'Eco Warrior', '100 Reports'],
    rank: 5,
    reportsCount: 118,
    level: 'Gold',
  },
  {
    id: 'CIT-007',
    name: 'Vikram Raja',
    avatar: '🧔',
    ecoCoins: 2780,
    badges: ['Hazard Hunter', 'Eco Warrior', 'Top Reporter'],
    rank: 2,
    reportsCount: 198,
    level: 'Platinum',
  },
  {
    id: 'CIT-008',
    name: 'Meena Sundar',
    avatar: '👩‍🔬',
    ecoCoins: 1340,
    badges: ['Data Analyst', 'Street Guardian'],
    rank: 14,
    reportsCount: 62,
    level: 'Silver',
  },
  {
    id: 'CIT-009',
    name: 'Suresh Babu',
    avatar: '👨‍🏫',
    ecoCoins: 1980,
    badges: ['Lake Protector', 'Community Champion', '100 Reports'],
    rank: 6,
    reportsCount: 108,
    level: 'Gold',
  },
  {
    id: 'CIT-010',
    name: 'Divya Bharathi',
    avatar: '👩‍🎓',
    ecoCoins: 720,
    badges: ['New Eco Warrior'],
    rank: 28,
    reportsCount: 29,
    level: 'Bronze',
  },
  {
    id: 'CIT-011',
    name: 'Venkatesh Iyer',
    avatar: '🧑‍💼',
    ecoCoins: 1680,
    badges: ['Drain Defender', 'Plastic Fighter'],
    rank: 9,
    reportsCount: 87,
    level: 'Silver',
  },
  {
    id: 'CIT-012',
    name: 'Dr. Meenakshi Sundaram',
    avatar: '👩‍⚕️',
    ecoCoins: 2200,
    badges: ['Medical Waste Reporter', 'Eco Warrior', 'Critical Responder'],
    rank: 4,
    reportsCount: 156,
    level: 'Gold',
  },
  {
    id: 'CIT-013',
    name: 'Karthik Selvan',
    avatar: '🧑‍🎨',
    ecoCoins: 450,
    badges: ['Weekend Warrior'],
    rank: 35,
    reportsCount: 18,
    level: 'Bronze',
  },
  {
    id: 'CIT-014',
    name: 'Ramya Krishnan',
    avatar: '👩‍🏫',
    ecoCoins: 1120,
    badges: ['School Champion', 'Street Guardian'],
    rank: 17,
    reportsCount: 53,
    level: 'Silver',
  },
  {
    id: 'CIT-015',
    name: 'Karthik Balaji',
    avatar: '🧑‍💻',
    ecoCoins: 2050,
    badges: ['E-Waste Hunter', 'Eco Warrior', '100 Reports'],
    rank: 5,
    reportsCount: 115,
    level: 'Gold',
  },
  {
    id: 'CIT-016',
    name: 'Anbarasan M',
    avatar: '👨‍🌾',
    ecoCoins: 680,
    badges: ['Rural Eco Guardian'],
    rank: 30,
    reportsCount: 31,
    level: 'Bronze',
  },
  {
    id: 'CIT-017',
    name: 'Shreya Nair',
    avatar: '👩‍🎤',
    ecoCoins: 1450,
    badges: ['Social Media Ambassador', 'Plastic Fighter'],
    rank: 12,
    reportsCount: 68,
    level: 'Silver',
  },
];

// ─── SUSTAINABILITY METRICS ───────────────────────────────────────────────────

export const sustainability: SustainabilityMetrics = {
  carbonReduction: 342.8,
  fuelSaved: 12450,
  treesSaved: 1892,
  plasticRecycled: 28700,
  waterProtected: 892000,
  energySaved: 67800,
  greenScore: 87.4,
};

// ─── WEATHER DATA ─────────────────────────────────────────────────────────────

export const weather: WeatherData = {
  temp: 33,
  condition: 'Partly Cloudy',
  humidity: 78,
  wind: 14,
  aqi: 142,
  co2: 412,
};

// ─── ANALYTICS KPIs ───────────────────────────────────────────────────────────

export const analyticsKPIs: AnalyticsKPI[] = [
  { label: 'Total Reports Today', value: 247, change: 12.3, icon: '📋' },
  { label: 'Resolved Today', value: 198, change: 8.7, icon: '✅' },
  { label: 'Active Vehicles', value: 9, change: 0, icon: '🚛' },
  { label: 'Avg Response Time', value: '47 min', change: -15.2, icon: '⏱️' },
  { label: 'Waste Collected (tons)', value: 184.6, change: 5.8, icon: '♻️' },
  { label: 'Recycling Rate', value: '68.3%', change: 3.2, icon: '🔄' },
  { label: 'CO₂ Saved (kg)', value: 342.8, change: 11.5, icon: '🌿' },
  { label: 'Citizen Participation', value: '4,218', change: 22.1, icon: '👥' },
  { label: 'AI Accuracy', value: '96.8%', change: 2.6, icon: '🤖' },
  { label: 'Route Efficiency', value: '91.3%', change: 4.1, icon: '🗺️' },
  { label: 'EcoCoins Distributed', value: '28,450', change: 18.9, icon: '🪙' },
  { label: 'Overflow Predictions', value: 12, change: -8.3, icon: '⚠️' },
  { label: 'Fleet Utilization', value: '82.5%', change: 6.7, icon: '📊' },
  { label: 'Green Score', value: '87.4', change: 3.8, icon: '🏆' },
];

// ─── WEEKLY WASTE DATA ────────────────────────────────────────────────────────

export const weeklyWasteData: WeeklyWasteData[] = [
  { day: 'Mon', organic: 42, plastic: 28, hazardous: 8, mixed: 22 },
  { day: 'Tue', organic: 38, plastic: 32, hazardous: 6, mixed: 24 },
  { day: 'Wed', organic: 45, plastic: 25, hazardous: 10, mixed: 20 },
  { day: 'Thu', organic: 40, plastic: 30, hazardous: 7, mixed: 23 },
  { day: 'Fri', organic: 48, plastic: 35, hazardous: 12, mixed: 25 },
  { day: 'Sat', organic: 55, plastic: 40, hazardous: 9, mixed: 28 },
  { day: 'Sun', organic: 50, plastic: 38, hazardous: 5, mixed: 27 },
];

// ─── MONTHLY COLLECTION DATA ──────────────────────────────────────────────────

export const monthlyCollectionData: MonthlyCollectionData[] = [
  { month: 'Jan', collected: 4200, target: 4500, efficiency: 93.3 },
  { month: 'Feb', collected: 3950, target: 4200, efficiency: 94.0 },
  { month: 'Mar', collected: 4600, target: 4800, efficiency: 95.8 },
  { month: 'Apr', collected: 4100, target: 4500, efficiency: 91.1 },
  { month: 'May', collected: 4800, target: 5000, efficiency: 96.0 },
  { month: 'Jun', collected: 4400, target: 4700, efficiency: 93.6 },
  { month: 'Jul', collected: 4950, target: 5100, efficiency: 97.1 },
  { month: 'Aug', collected: 4300, target: 4600, efficiency: 93.5 },
  { month: 'Sep', collected: 4500, target: 4800, efficiency: 93.8 },
  { month: 'Oct', collected: 4700, target: 4900, efficiency: 95.9 },
  { month: 'Nov', collected: 4100, target: 4400, efficiency: 93.2 },
  { month: 'Dec', collected: 4850, target: 5000, efficiency: 97.0 },
];

// ─── DISTRICT WASTE DATA ──────────────────────────────────────────────────────

export const districtWasteData: DistrictWasteData[] = [
  { name: 'Chennai Central', waste: 2840, recycled: 1920, efficiency: 67.6 },
  { name: 'Chennai South', waste: 2350, recycled: 1680, efficiency: 71.5 },
  { name: 'Chennai North', waste: 1980, recycled: 1290, efficiency: 65.2 },
  { name: 'Coimbatore', waste: 2100, recycled: 1540, efficiency: 73.3 },
  { name: 'Madurai', waste: 1650, recycled: 1080, efficiency: 65.5 },
  { name: 'Salem', waste: 1420, recycled: 920, efficiency: 64.8 },
  { name: 'Tiruchirappalli', waste: 1280, recycled: 840, efficiency: 65.6 },
  { name: 'Tirunelveli', waste: 1100, recycled: 710, efficiency: 64.5 },
];

// ─── HOURLY REPORT DATA ───────────────────────────────────────────────────────

export const hourlyReportData: HourlyReportData[] = [
  { hour: '00:00', reports: 3 },
  { hour: '01:00', reports: 1 },
  { hour: '02:00', reports: 0 },
  { hour: '03:00', reports: 2 },
  { hour: '04:00', reports: 5 },
  { hour: '05:00', reports: 8 },
  { hour: '06:00', reports: 18 },
  { hour: '07:00', reports: 28 },
  { hour: '08:00', reports: 35 },
  { hour: '09:00', reports: 32 },
  { hour: '10:00', reports: 25 },
  { hour: '11:00', reports: 22 },
  { hour: '12:00', reports: 20 },
  { hour: '13:00', reports: 15 },
  { hour: '14:00', reports: 12 },
  { hour: '15:00', reports: 18 },
  { hour: '16:00', reports: 22 },
  { hour: '17:00', reports: 30 },
  { hour: '18:00', reports: 38 },
  { hour: '19:00', reports: 34 },
  { hour: '20:00', reports: 26 },
  { hour: '21:00', reports: 18 },
  { hour: '22:00', reports: 12 },
  { hour: '23:00', reports: 6 },
];

// ─── OVERFLOW PREDICTIONS ─────────────────────────────────────────────────────

export const overflowPredictions: OverflowPrediction[] = [
  {
    location: 'Ward 12, Velachery Main Road',
    probability: 98,
    riskLevel: 'critical',
    binCapacity: 2000,
    currentLevel: 1960,
  },
  {
    location: 'Ward 8, Adyar Bus Depot',
    probability: 89,
    riskLevel: 'high',
    binCapacity: 1500,
    currentLevel: 1335,
  },
  {
    location: 'Ward 5, T. Nagar Market',
    probability: 82,
    riskLevel: 'high',
    binCapacity: 2500,
    currentLevel: 2050,
  },
  {
    location: 'Ward 3, Anna Nagar Roundtana',
    probability: 75,
    riskLevel: 'medium',
    binCapacity: 1800,
    currentLevel: 1350,
  },
  {
    location: 'Ward 14, Chromepet Junction',
    probability: 91,
    riskLevel: 'critical',
    binCapacity: 1600,
    currentLevel: 1456,
  },
  {
    location: 'Ward 7, Mylapore Temple Area',
    probability: 68,
    riskLevel: 'medium',
    binCapacity: 1200,
    currentLevel: 816,
  },
  {
    location: 'Ward 10, Nungambakkam High Road',
    probability: 55,
    riskLevel: 'low',
    binCapacity: 1400,
    currentLevel: 770,
  },
  {
    location: 'Coimbatore Ward 3, RS Area',
    probability: 85,
    riskLevel: 'high',
    binCapacity: 1800,
    currentLevel: 1530,
  },
  {
    location: 'Madurai Ward 1, Mattuthavani',
    probability: 72,
    riskLevel: 'medium',
    binCapacity: 1000,
    currentLevel: 720,
  },
  {
    location: 'Chennai Ward 1, Park Town',
    probability: 60,
    riskLevel: 'medium',
    binCapacity: 1500,
    currentLevel: 900,
  },
];

// ─── LEADERBOARD ──────────────────────────────────────────────────────────────

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: 'Rajesh Kumar', ecoCoins: 3120, badges: ['Eco Warrior', 'Top Reporter', '500 Reports', 'Green Ambassador'], avatar: '🥇' },
  { rank: 2, name: 'Vikram Raja', ecoCoins: 2780, badges: ['Hazard Hunter', 'Eco Warrior', 'Top Reporter'], avatar: '🥈' },
  { rank: 3, name: 'Priya Lakshmi', ecoCoins: 2450, badges: ['Early Reporter', 'Eco Warrior', '100 Reports', 'Community Champion'], avatar: '🥉' },
  { rank: 4, name: 'Dr. Meenakshi Sundaram', ecoCoins: 2200, badges: ['Medical Waste Reporter', 'Eco Warrior', 'Critical Responder'], avatar: '👩‍⚕️' },
  { rank: 5, name: 'Karthik Balaji', ecoCoins: 2050, badges: ['E-Waste Hunter', 'Eco Warrior', '100 Reports'], avatar: '🧑‍💻' },
  { rank: 5, name: 'Lakshmi Narayanan', ecoCoins: 2100, badges: ['Heritage Protector', 'Eco Warrior', '100 Reports'], avatar: '👵' },
  { rank: 7, name: 'Arun Prakash', ecoCoins: 1890, badges: ['Plastic Fighter', 'Street Guardian'], avatar: '👨' },
  { rank: 8, name: 'Suresh Babu', ecoCoins: 1980, badges: ['Lake Protector', 'Community Champion', '100 Reports'], avatar: '👨‍🏫' },
  { rank: 9, name: 'Venkatesh Iyer', ecoCoins: 1680, badges: ['Drain Defender', 'Plastic Fighter'], avatar: '🧑‍💼' },
  { rank: 10, name: 'Anitha Raman', ecoCoins: 1560, badges: ['Community Champion', 'First Responder'], avatar: '👩‍🦱' },
];

// ─── EMERGENCY ALERTS ─────────────────────────────────────────────────────────

export const emergencyAlerts: EmergencyAlert[] = [
  {
    id: 'EMG-001',
    type: 'Chemical Spill',
    location: 'SIDCO Industrial Estate, Coimbatore',
    severity: 'critical',
    timestamp: '2026-07-25T08:45:00Z',
    status: 'responding',
    description:
      'Two leaking drums of unknown chemical substance. Area cordoned off. HAZMAT unit en route. Possible toxic fumes.',
  },
  {
    id: 'EMG-002',
    type: 'Biohazard',
    location: 'General Hospital Back Gate, Chennai',
    severity: 'critical',
    timestamp: '2026-07-25T07:00:00Z',
    status: 'responding',
    description:
      'Medical waste including used syringes and bandages dumped in public area. Infection risk to public. Medical waste unit dispatched.',
  },
  {
    id: 'EMG-003',
    type: 'Lake Pollution',
    location: 'Velachery Lake, Chennai',
    severity: 'high',
    timestamp: '2026-07-25T02:10:00Z',
    status: 'contained',
    description:
      'Leachate from mixed waste dumpster seeping into Velachery Lake. Dam deployed. Water quality testing initiated.',
  },
  {
    id: 'EMG-004',
    type: 'Battery Acid Leak',
    location: 'Industrial Estate, Trichy',
    severity: 'critical',
    timestamp: '2026-07-25T06:15:00Z',
    status: 'responding',
    description:
      'Acid from dumped car batteries contaminating soil. Hazmat containment in progress. Soil sampling underway.',
  },
  {
    id: 'EMG-005',
    type: 'Textile Dye Pollution',
    location: 'Sulur Lake, Coimbatore',
    severity: 'critical',
    timestamp: '2026-07-25T04:50:00Z',
    status: 'active',
    description:
      'Industrial textile dye waste dumping into Sulur Lake. Water turning unnatural colors. Fish kills reported. Multi-agency response activated.',
  },
];

// ─── AI CHAT HISTORY ──────────────────────────────────────────────────────────

export const aiChatHistory: AIChatMessage[] = [
  {
    role: 'user',
    content:
      'What is the current waste collection status for Chennai today?',
    timestamp: '2026-07-25T06:00:00Z',
  },
  {
    role: 'assistant',
    content:
      'Good morning! Here\'s the Chennai waste collection summary for today:\n\n📊 **Collection Stats:**\n- Total waste collected: 184.6 tons\n- Organic: 92.3 tons (50%)\n- Plastic: 46.2 tons (25%)\n- Mixed: 32.4 tons (17.5%)\n- Hazardous: 13.7 tons (7.5%)\n\n🚛 **Fleet Status:**\n- 9 of 12 vehicles active\n- 2 EVs charging\n- 1 under maintenance\n- Average route efficiency: 91.3%\n\n⚠️ **Alerts:**\n- 3 bins predicted to overflow in next 2 hours\n- 12 new citizen reports pending assignment\n- Heavy traffic on OMR causing 30-min delays',
    timestamp: '2026-07-25T06:00:05Z',
  },
  {
    role: 'user',
    content:
      'Which areas have the highest overflow risk right now?',
    timestamp: '2026-07-25T06:10:00Z',
  },
  {
    role: 'assistant',
    content:
      'Based on real-time bin sensor data and AI predictions, here are the top overflow risks:\n\n🔴 **CRITICAL:**\n1. Ward 12, Velachery Main Road — 98% probability (bin at 98% capacity)\n2. Ward 14, Chromepet Junction — 91% probability (bin at 91%)\n\n🟠 **HIGH:**\n3. Ward 8, Adyar Bus Depot — 89% probability\n4. Coimbatore Ward 3, RS Area — 85% probability\n5. Ward 5, T. Nagar Market — 82% probability\n\n🟡 **MEDIUM:**\n6. Ward 3, Anna Nagar Roundtana — 75%\n7. Madurai Ward 1, Mattuthavani — 72%\n\n**Recommendation:** Dispatch pre-emptive collection to Velachery and Chromepet immediately to prevent overflow.',
    timestamp: '2026-07-25T06:10:08Z',
  },
  {
    role: 'user',
    content:
      'Optimize the route for VHC-001. It seems to be taking a longer path.',
    timestamp: '2026-07-25T06:20:00Z',
  },
  {
    role: 'assistant',
    content:
      '🔄 **Route Optimization for VHC-001 (Chennai Compactor Alpha):**\n\n**Current Route:** Marina Beach Road → T. Nagar → Mylapore → Adyar\n**Optimized Route:** T. Nagar → Mylapore → Marina Beach Road → Adyar\n\n**Changes:**\n- Reversed first two stops to avoid morning traffic on Marina Beach Road\n- Added 2 pending pickup points along the optimized path\n- Estimated time saved: 25 minutes\n- Fuel saved: 2.3 liters\n- Updated ETA: 3h 20m → 2h 55m\n\nRoute updated and sent to driver Senthil Kumar via mobile app. ✅',
    timestamp: '2026-07-25T06:20:12Z',
  },
  {
    role: 'user',
    content:
      'How is the gamification system performing? Are citizens engaging?',
    timestamp: '2026-07-25T06:30:00Z',
  },
  {
    role: 'assistant',
    content:
      '🎮 **Gamification Performance Report:**\n\n**Participation:**\n- Active citizens: 4,218 (↑ 22.1% this month)\n- Total EcoCoins distributed: 28,450\n- Reports from gamified users: 67% of all reports\n\n**Top Performers:**\n1. 🥇 Rajesh Kumar — 3,120 EcoCoins (231 reports)\n2. 🥈 Vikram Raja — 2,780 EcoCoins (198 reports)\n3. 🥉 Priya Lakshmi — 2,450 EcoCoins (142 reports)\n\n**Challenges This Week:**\n- "Plastic-Free Zone" — 78% completion rate\n- "Organic Warrior" — 65% completion rate\n- "Hazard Hunter" — 45% completion rate\n\n**Impact:** Gamification has increased citizen reporting by 340% since launch. Average response time improved by 28% due to faster citizen reporting.',
    timestamp: '2026-07-25T06:30:10Z',
  },
];

// ─── GAMIFICATION CHALLENGES ──────────────────────────────────────────────────

export const gamificationChallenges: GamificationChallenge[] = [
  {
    id: 'CHL-001',
    title: 'Plastic-Free Zone',
    description:
      'Report 5 instances of plastic waste dumping in your ward this week. Help create a plastic-free neighborhood.',
    progress: 3,
    target: 5,
    reward: '500 EcoCoins + "Plastic Terminator" Badge',
    deadline: '2026-07-31',
  },
  {
    id: 'CHL-002',
    title: 'Organic Warrior',
    description:
      'Report organic waste dumps before they overflow. Early detection earns bonus points. Report 3 this week.',
    progress: 2,
    target: 3,
    reward: '300 EcoCoins + "Green Guardian" Badge',
    deadline: '2026-07-28',
  },
  {
    id: 'CHL-003',
    title: 'Hazard Hunter',
    description:
      'Identify and report hazardous waste locations. Your reports help prevent environmental disasters.',
    progress: 1,
    target: 4,
    reward: '800 EcoCoins + "Safety Champion" Badge',
    deadline: '2026-08-01',
  },
  {
    id: 'CHL-004',
    title: 'Weekend Warrior',
    description:
      'Report at least 5 waste issues during the weekend. Saturday and Sunday reporting drives clean communities.',
    progress: 0,
    target: 5,
    reward: '400 EcoCoins + "Weekend Hero" Badge',
    deadline: '2026-07-27',
  },
  {
    id: 'CHL-005',
    title: 'Community Champion',
    description:
      'Get 3 neighbors to also report waste issues through the app. Spread the eco-movement in your area.',
    progress: 1,
    target: 3,
    reward: '600 EcoCoins + "Influencer" Badge',
    deadline: '2026-08-07',
  },
  {
    id: 'CHL-006',
    title: 'Zero Waste Month',
    description:
      'Maintain a clean street for 30 consecutive days. No overflow, no illegal dumping. AI will verify.',
    progress: 18,
    target: 30,
    reward: '2000 EcoCoins + "Zero Waste Legend" Badge + Municipality Certificate',
    deadline: '2026-08-25',
  },
];

// ─── FLEET STATS ──────────────────────────────────────────────────────────────

export const fleetStats: FleetStats = {
  totalVehicles: 12,
  activeVehicles: 9,
  avgFuel: 67.4,
  avgCapacity: 9.2,
  totalTrips: 124,
  totalDistance: 1082,
  co2Saved: 267.2,
};

// ─── MAP HEATMAP DATA ─────────────────────────────────────────────────────────

export const mapHeatmapData: HeatmapPoint[] = [
  { lat: 13.0405, lng: 80.2335, intensity: 0.95 },
  { lat: 13.0505, lng: 80.2824, intensity: 0.72 },
  { lat: 13.0827, lng: 80.2707, intensity: 0.88 },
  { lat: 12.9815, lng: 80.2180, intensity: 0.98 },
  { lat: 13.0067, lng: 80.2568, intensity: 0.80 },
  { lat: 13.0850, lng: 80.2101, intensity: 0.65 },
  { lat: 13.0604, lng: 80.2430, intensity: 0.92 },
  { lat: 12.9516, lng: 80.1414, intensity: 0.78 },
  { lat: 13.0339, lng: 80.2676, intensity: 0.55 },
  { lat: 11.0168, lng: 76.9558, intensity: 0.99 },
  { lat: 9.9252, lng: 78.1198, intensity: 0.70 },
  { lat: 13.1100, lng: 80.3015, intensity: 0.85 },
  { lat: 12.8822, lng: 80.0859, intensity: 0.60 },
  { lat: 13.1630, lng: 80.2570, intensity: 0.45 },
  { lat: 11.6643, lng: 78.1460, intensity: 0.82 },
];

// ─── POPULATION DENSITY ───────────────────────────────────────────────────────

export const populationDensity: PopulationDensityZone[] = [
  {
    name: 'T. Nagar',
    lat: 13.0405,
    lng: 80.2335,
    density: 25000,
    wasteGeneration: 4.8,
  },
  {
    name: 'Velachery',
    lat: 12.9815,
    lng: 80.2180,
    density: 22000,
    wasteGeneration: 4.2,
  },
  {
    name: 'Anna Nagar',
    lat: 13.0850,
    lng: 80.2101,
    density: 18000,
    wasteGeneration: 3.5,
  },
  {
    name: 'Adyar',
    lat: 13.0067,
    lng: 80.2568,
    density: 20000,
    wasteGeneration: 3.8,
  },
  {
    name: 'Mylapore',
    lat: 13.0339,
    lng: 80.2676,
    density: 16000,
    wasteGeneration: 3.2,
  },
  {
    name: 'Chromepet',
    lat: 12.9516,
    lng: 80.1414,
    density: 19000,
    wasteGeneration: 3.6,
  },
  {
    name: 'Coimbatore RS Area',
    lat: 11.0055,
    lng: 76.9711,
    density: 15000,
    wasteGeneration: 3.0,
  },
  {
    name: 'Madurai Mattuthavani',
    lat: 9.9252,
    lng: 78.1198,
    density: 12000,
    wasteGeneration: 2.5,
  },
  {
    name: 'Sholinganallur OMR',
    lat: 12.9010,
    lng: 80.2275,
    density: 14000,
    wasteGeneration: 2.8,
  },
  {
    name: 'Tambaram',
    lat: 12.9249,
    lng: 80.1000,
    density: 17000,
    wasteGeneration: 3.3,
  },
];
