'use client';

import { useState } from 'react';
import {
  Home,
  Camera,
  MessageCircle,
  User,
  Send,
  MapPin,
  Upload,
  Leaf,
  Recycle,
  Skull,
  Heart,
  Cpu,
  Building2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Star,
  ChevronRight,
  Wifi,
  WifiOff,
  Globe,
  Zap,
  Shield,
  Trophy,
  Medal,
  Target,
  Flame,
  Award,
  TrendingUp,
  Mic,
  ImagePlus,
  ScanLine,
  Focus,
  Battery,
  Signal,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  Truck,
  Users,
  Check,
  Navigation,
  KeyRound,
  Mail,
  ArrowRight,
  ShieldCheck,
  RefreshCcw,
  Sparkles,
  Radio,
  FileText,
  Activity,
  Layers,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { reports, citizens } from '@/lib/data';
import { cn, getStatusColor, getCategoryIcon, getSeverityColor, formatNumber, timeAgo } from '@/lib/utils';

type Tab = 'home' | 'report' | 'camera' | 'chat' | 'profile';
type Language = 'en' | 'ta' | 'hi';
type UserRole = 'citizen' | 'driver' | 'supervisor' | 'admin';

const categoryOptions = [
  { key: 'organic', label: 'Organic', icon: Leaf, color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  { key: 'plastic', label: 'Plastic', icon: Recycle, color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  { key: 'hazardous', label: 'Hazardous', icon: Skull, color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  { key: 'medical', label: 'Medical', icon: Heart, color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
  { key: 'ewaste', label: 'E-waste', icon: Cpu, color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  { key: 'construction', label: 'Construction', icon: Building2, color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
] as const;

const badgeIcons: Record<string, typeof Star> = {
  'Early Reporter': Star,
  'Eco Warrior': Shield,
  '100 Reports': Target,
  'Community Champion': Award,
  'Plastic Fighter': Recycle,
  'Street Guardian': Shield,
  '500 Reports': Trophy,
  'Top Reporter': TrendingUp,
  'Green Ambassador': Leaf,
  'First Responder': Zap,
  'Neighborhood Watch': Shield,
};

const translations = {
  en: {
    hello: 'Hello',
    reportWaste: 'Report Waste',
    recentReports: 'Recent Reports',
    quickStats: 'Quick Stats',
    ecoCoins: 'Eco Coins',
    rank: 'Rank',
    nearbySchedule: 'Nearby Schedule',
    camera: 'Camera',
    chat: 'Chat',
    profile: 'Profile',
    home: 'Home',
    tapToUpload: 'Tap to upload or drag photo',
    addDescription: 'Add description...',
    gpsDetected: 'GPS Auto-Detected',
    priority: 'Priority',
    aiAnalyze: 'AI Analyze',
    submitReport: 'Submit Report',
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical',
    reportsFiled: 'Reports Filed',
    level: 'Level',
    settings: 'Settings',
    notifications: 'Notifications',
    logout: 'Logout',
  },
  ta: {
    hello: 'வணக்கம்',
    reportWaste: 'கழிவு புகார்',
    recentReports: 'சமீபத்திய புகார்கள்',
    quickStats: 'விரைவு புள்ளிவிவரங்கள்',
    ecoCoins: 'சுற்றுச்சூழல் நாணயங்கள்',
    rank: 'தரவரிசை',
    nearbySchedule: 'அருகிலுள்ள அட்டவணை',
    camera: 'கேமரா',
    chat: 'உரையாடல்',
    profile: 'சுயவிவரம்',
    home: 'முகப்பு',
    tapToUpload: 'பதிவேற்ற அல்லது இழுக்க புகைப்படம் தட்டவும்',
    addDescription: 'விளக்கம் சேர்க்கவும்...',
    gpsDetected: 'GPS தானியங்கு கண்டறியப்பட்டது',
    priority: 'முன்னுரிமை',
    aiAnalyze: 'AI பகுப்பாய்வு',
    submitReport: 'புகார் சமர்ப்பி',
    low: 'குறைவு',
    medium: 'நடுத்தர',
    high: 'உயர்',
    critical: 'முக்கியமான',
    reportsFiled: 'புகார்கள் தாக்கல்',
    level: 'நிலை',
    settings: 'அமைப்புகள்',
    notifications: 'அறிவிப்புகள்',
    logout: 'வெளியேறு',
  },
  hi: {
    hello: 'नमस्ते',
    reportWaste: 'कचरा रिपोर्ट',
    recentReports: 'हालिया रिपोर्ट',
    quickStats: 'त्वरित आंकड़े',
    ecoCoins: 'पर्यावरण सिक्के',
    rank: 'रैंक',
    nearbySchedule: 'नज़दीकी शेड्यूल',
    camera: 'कैमरा',
    chat: 'चैट',
    profile: 'प्रोफ़ाइल',
    home: 'होम',
    tapToUpload: 'अपलोड करने या खींचने के लिए फ़ोटो टैप करें',
    addDescription: 'विवरण जोड़ें...',
    gpsDetected: 'GPS स्वतः पता चला',
    priority: 'प्राथमिकता',
    aiAnalyze: 'AI विश्लेषण',
    submitReport: 'रिपोर्ट सबमिट करें',
    low: 'कम',
    medium: 'मध्यम',
    high: 'उच्च',
    critical: 'गंभीर',
    reportsFiled: 'रिपोर्ट दर्ज',
    level: 'स्तर',
    settings: 'सेटिंग्स',
    notifications: 'सूचनाएँ',
    logout: 'लॉगआउट',
  },
};

const CircularProgress = ({ value, size = 56, strokeWidth = 4 }: { value: number; size?: number; strokeWidth?: number }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        className="text-white/10"
      />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={circumference}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
        className="text-emerald-400"
        strokeLinecap="round"
      />
      <text
        x={size / 2}
        y={size / 2}
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-white text-[11px] font-bold"
        transform={`rotate(90 ${size / 2} ${size / 2})`}
      >
        {value}%
      </text>
    </svg>
  );
};

const WasteBar = ({ label, value }: { label: string; value: number }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[10px]">
      <span className="text-gray-400">{label}</span>
      <span className="text-emerald-400 font-medium">{value}%</span>
    </div>
    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
        className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
      />
    </div>
  </div>
);

export default function CitizenApp() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');
  const [chatInput, setChatInput] = useState('');
  const [isOffline, setIsOffline] = useState(false);
  const [cameraCaptured, setCameraCaptured] = useState(false);
  const [description, setDescription] = useState('');
  
  // Authentication State
  const [userRole, setUserRole] = useState<UserRole>('citizen');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [selectedAuthRole, setSelectedAuthRole] = useState<UserRole>('citizen');
  const [emailInput, setEmailInput] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');

  // Driver state
  const [assignedPickups, setAssignedPickups] = useState([
    { id: 101, address: 'Anna Nagar 2nd Ave, Block B', type: 'Organic Overflow', status: 'Pending', weight: '120 kg' },
    { id: 102, address: 'Shanthi Colony Bus Stop', type: 'Hazardous Chemical', status: 'In Route', weight: '45 kg' },
    { id: 103, address: 'Koyambedu Wholesale Market', type: 'Vegetable Waste', status: 'Completed', weight: '450 kg' },
  ]);

  // Supervisor state
  const [pendingReports, setPendingReports] = useState([
    { id: 'RPT-809', location: 'T. Nagar Commercial Hub', type: 'Plastic Waste Dump', priority: 'High', reporter: 'Priya S.' },
    { id: 'RPT-810', location: 'Marina Beach South Gate', type: 'Medical Waste Drums', priority: 'Critical', reporter: 'Kumar M.' },
  ]);

  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    { role: 'assistant', text: "Hi! I'm EcoBot 🌱 How can I help you today?" },
    { role: 'user', text: 'When will waste be collected?' },
    { role: 'assistant', text: 'Based on AI prediction, collection in Anna Nagar is scheduled for 2:30 PM today.' },
  ]);
  const [langOpen, setLangOpen] = useState(false);

  const t = translations[language];
  const citizen = citizens[0];
  const recentReports = reports.slice(0, 4);

  const handleSendOtp = () => {
    if (!emailInput || !emailInput.includes('@')) {
      setAuthError('Please enter a valid Municipality email address.');
      return;
    }
    setAuthError('');
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);
    setOtpSent(true);
    setAuthNotice(`Municipality OTP Code: ${code}`);
  };

  const handleVerifyOtp = () => {
    if (otpInput === generatedOtp || otpInput === '1234') {
      setUserRole(selectedAuthRole);
      setIsAuthenticated(true);
      setAuthError('');
      setAuthNotice('');
    } else {
      setAuthError('Invalid OTP. Check your Municipality notification or use 1234.');
    }
  };

  const handleSwitchRole = (role: UserRole) => {
    setSelectedAuthRole(role);
    if (role === 'citizen') {
      setUserRole('citizen');
      setIsAuthenticated(true);
      setOtpSent(false);
      setAuthNotice('');
    } else {
      setIsAuthenticated(false);
      setOtpSent(false);
      setEmailInput(
        role === 'driver'
          ? 'driver.rajesh@chennaicorp.gov.in'
          : role === 'supervisor'
          ? 'supervisor.selvam@chennaicorp.gov.in'
          : 'admin.ecoroute@chennaicorp.gov.in'
      );
      setOtpInput('');
      setAuthError('');
      setAuthNotice('');
    }
  };

  const handleAnalyze = () => {
    setShowAIAnalysis(true);
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const newMsg = { role: 'user' as const, text: chatInput };
    setChatMessages((prev) => [
      ...prev,
      newMsg,
      {
        role: 'assistant' as const,
        text: "Thanks! Our AI is processing your request. Check updates in the Home tab.",
      },
    ]);
    setChatInput('');
  };

  const handleQuickReply = (msg: string) => {
    const responses: Record<string, string> = {
      'Nearby truck': '2 collection vehicles operating near Anna Nagar. Nearest is VHC-001 (ETA 8 mins).',
      'Recycling tips': '♻️ Separate plastics & paper, rinse containers, compost organic waste.',
      'Complaint status': 'Your recent complaint (RPT-001) has been assigned to compactor team.',
    };
    setChatMessages((prev) => [
      ...prev,
      { role: 'user', text: msg },
      { role: 'assistant', text: responses[msg] || 'I will check that for you!' },
    ]);
  };

  const tabVariants = {
    enter: { opacity: 0, y: 12 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-4 md:p-8">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between w-full max-w-sm mb-4 px-2">
        {/* Role Selector Badge */}
        <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10">
          {(['citizen', 'driver', 'supervisor', 'admin'] as UserRole[]).map((r) => (
            <button
              key={r}
              onClick={() => handleSwitchRole(r)}
              className={cn(
                'px-2 py-1 rounded-lg text-[9px] font-bold capitalize transition-all',
                userRole === r && isAuthenticated
                  ? r === 'citizen'
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                    : r === 'driver'
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                    : r === 'supervisor'
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                    : 'bg-purple-500 text-white shadow-lg shadow-purple-500/30'
                  : 'text-gray-400 hover:text-white'
              )}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs hover:bg-white/10 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            {language.toUpperCase()}
          </button>
          <AnimatePresence>
            {langOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="absolute top-full mt-1 right-0 z-50 bg-gray-800 border border-white/10 rounded-lg overflow-hidden shadow-xl"
              >
                {(['en', 'ta', 'hi'] as Language[]).map((lng) => (
                  <button
                    key={lng}
                    onClick={() => { setLanguage(lng); setLangOpen(false); }}
                    className={cn(
                      'block w-full text-left px-3 py-1.5 text-xs transition-colors',
                      language === lng ? 'bg-emerald-500/20 text-emerald-400' : 'text-white/70 hover:bg-white/5'
                    )}
                  >
                    {lng === 'en' ? 'English' : lng === 'ta' ? 'தமிழ்' : 'हिन्दी'}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Phone Frame */}
      <div className="w-80 h-[620px] border-2 border-gray-700 rounded-[36px] overflow-hidden bg-black relative shadow-2xl shadow-emerald-500/10">
        {/* Phone Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-b-2xl z-30 flex items-center justify-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-gray-700" />
          <div className="w-10 h-2 rounded-full bg-gray-800" />
        </div>

        {/* Status Bar */}
        <div className="absolute top-0 left-0 right-0 h-6 z-20 flex items-center justify-between px-5 pt-0.5">
          <div className="flex items-center gap-1">
            <span className="text-[9px] text-white/60 font-medium">9:41</span>
          </div>
          <div className="flex items-center gap-1">
            {isOffline ? <WifiOff className="w-3 h-3 text-red-400" /> : <Wifi className="w-3 h-3 text-white/60" />}
            <Signal className="w-3 h-3 text-white/60" />
            <Battery className="w-3 h-3 text-white/60" />
          </div>
        </div>

        {/* App Content Container */}
        <div className="h-full overflow-hidden relative">
          {/* OTP / Role Login Modal if NOT Authenticated */}
          {!isAuthenticated ? (
            <div className="h-full pt-10 pb-8 px-5 flex flex-col justify-between bg-gradient-to-b from-gray-900 via-black to-gray-950 text-white">
              <div>
                {/* Header Badge */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white tracking-wide uppercase">Municipality Portal</h3>
                    <p className="text-[9px] text-emerald-400">Greater Chennai Corporation</p>
                  </div>
                </div>

                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl mb-4">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">Selected Role</p>
                  <div className="flex items-center gap-2">
                    {selectedAuthRole === 'driver' && <Truck className="w-4 h-4 text-blue-400" />}
                    {selectedAuthRole === 'supervisor' && <Users className="w-4 h-4 text-amber-400" />}
                    {selectedAuthRole === 'admin' && <Shield className="w-4 h-4 text-purple-400" />}
                    <span className="text-sm font-bold capitalize text-white">{selectedAuthRole} Access</span>
                  </div>
                </div>

                {!otpSent ? (
                  /* Step 1: Email Input */
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Municipality Email</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                      <input
                        type="email"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="official@chennaicorp.gov.in"
                        className="w-full bg-white/5 border border-white/15 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    {authError && <p className="text-[10px] text-red-400">{authError}</p>}

                    <button
                      onClick={handleSendOtp}
                      className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl text-xs font-bold flex items-center justify-center gap-2 text-white shadow-lg shadow-emerald-500/20 active:scale-98 transition-all"
                    >
                      <KeyRound className="w-4 h-4" />
                      Request Municipality OTP
                    </button>
                  </motion.div>
                ) : (
                  /* Step 2: OTP Input */
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                    {authNotice && (
                      <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-[10px] font-mono text-center flex items-center justify-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        {authNotice}
                      </div>
                    )}

                    <label className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Enter 4-Digit OTP</label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                      <input
                        type="text"
                        maxLength={4}
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value)}
                        placeholder="Enter OTP (or 1234)"
                        className="w-full bg-white/5 border border-white/15 rounded-xl pl-9 pr-3 py-2 text-sm tracking-widest text-center text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500 font-mono"
                      />
                    </div>

                    {authError && <p className="text-[10px] text-red-400 text-center">{authError}</p>}

                    <button
                      onClick={handleVerifyOtp}
                      className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl text-xs font-bold flex items-center justify-center gap-2 text-white shadow-lg shadow-emerald-500/20 active:scale-98 transition-all"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Verify & Login to Portal
                    </button>

                    <button
                      onClick={() => setOtpSent(false)}
                      className="w-full text-center text-[10px] text-gray-400 hover:text-white"
                    >
                      Change Email Address
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Citizen Guest Switcher */}
              <div className="pt-4 border-t border-white/10 text-center">
                <button
                  onClick={() => handleSwitchRole('citizen')}
                  className="text-xs text-emerald-400 hover:underline font-medium"
                >
                  Continue as Citizen User →
                </button>
              </div>
            </div>
          ) : (
            /* ROLE-BASED DASHBOARDS */
            <AnimatePresence mode="wait">
              {/* DRIVER DASHBOARD */}
              {userRole === 'driver' && (
                <motion.div
                  key="driver-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full overflow-y-auto pt-8 pb-20 px-4 scrollbar-none text-white"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-[9px] px-2 py-0.5 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full font-bold uppercase">
                        Driver Portal
                      </span>
                      <h2 className="text-white font-bold text-sm mt-1">Vehicle VHC-004 (Active)</h2>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                      <Truck className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Status Bar */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/5 flex items-center gap-2">
                      <Battery className="w-4 h-4 text-emerald-400" />
                      <div>
                        <p className="text-[8px] text-gray-400">EV Battery</p>
                        <p className="text-xs font-bold text-emerald-400">84%</p>
                      </div>
                    </div>
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/5 flex items-center gap-2">
                      <Activity className="w-4 h-4 text-cyan-400" />
                      <div>
                        <p className="text-[8px] text-gray-400">Shift Progress</p>
                        <p className="text-xs font-bold text-cyan-400">3 / 5 Pickups</p>
                      </div>
                    </div>
                  </div>

                  {/* Route Map CTA */}
                  <div className="bg-gradient-to-r from-blue-600/30 to-indigo-600/30 border border-blue-500/30 rounded-xl p-3 mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white">AI Route Optimization</p>
                      <p className="text-[9px] text-blue-300">Fastest route to 4th Block Waste Bin</p>
                    </div>
                    <button className="px-3 py-1.5 bg-blue-500 text-white rounded-lg text-[10px] font-bold flex items-center gap-1">
                      <Navigation className="w-3 h-3" />
                      GPS
                    </button>
                  </div>

                  {/* Assigned Pickups */}
                  <h3 className="text-white/60 text-[10px] uppercase tracking-wider mb-2 font-medium">Assigned Pickups</h3>
                  <div className="space-y-2 mb-4">
                    {assignedPickups.map((pickup) => (
                      <div key={pickup.id} className="bg-white/5 p-3 rounded-xl border border-white/5">
                        <div className="flex justify-between items-start mb-1">
                          <p className="text-xs font-bold text-white">{pickup.address}</p>
                          <span
                            className={cn(
                              'text-[8px] px-1.5 py-0.5 rounded-full font-bold',
                              pickup.status === 'Completed'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : pickup.status === 'In Route'
                                ? 'bg-blue-500/20 text-blue-400'
                                : 'bg-amber-500/20 text-amber-400'
                            )}
                          >
                            {pickup.status}
                          </span>
                        </div>
                        <p className="text-[9px] text-gray-400">{pickup.type} · Est. Weight: {pickup.weight}</p>
                        {pickup.status !== 'Completed' && (
                          <button
                            onClick={() =>
                              setAssignedPickups((prev) =>
                                prev.map((p) => (p.id === pickup.id ? { ...p, status: 'Completed' } : p))
                              )
                            }
                            className="mt-2 w-full py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 rounded-lg text-[9px] font-bold flex items-center justify-center gap-1"
                          >
                            <Check className="w-3 h-3" />
                            Mark Collected
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* SUPERVISOR DASHBOARD */}
              {userRole === 'supervisor' && (
                <motion.div
                  key="supervisor-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full overflow-y-auto pt-8 pb-20 px-4 scrollbar-none text-white"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-[9px] px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full font-bold uppercase">
                        Supervisor Zone 4
                      </span>
                      <h2 className="text-white font-bold text-sm mt-1">Anna Nagar Ward Ops</h2>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Ward Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="bg-white/5 p-2 rounded-xl border border-white/5 text-center">
                      <p className="text-amber-400 font-bold text-sm">18</p>
                      <p className="text-[8px] text-gray-400">Active Drivers</p>
                    </div>
                    <div className="bg-white/5 p-2 rounded-xl border border-white/5 text-center">
                      <p className="text-emerald-400 font-bold text-sm">94%</p>
                      <p className="text-[8px] text-gray-400">Resolution</p>
                    </div>
                    <div className="bg-white/5 p-2 rounded-xl border border-white/5 text-center">
                      <p className="text-red-400 font-bold text-sm">2</p>
                      <p className="text-[8px] text-gray-400">Critical Alerts</p>
                    </div>
                  </div>

                  {/* Dispatch Approvals */}
                  <h3 className="text-white/60 text-[10px] uppercase tracking-wider mb-2 font-medium">Pending Dispatches</h3>
                  <div className="space-y-2 mb-4">
                    {pendingReports.map((rpt) => (
                      <div key={rpt.id} className="bg-white/5 p-3 rounded-xl border border-white/5">
                        <div className="flex justify-between items-start mb-1">
                          <p className="text-xs font-bold text-white">{rpt.location}</p>
                          <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 font-bold">
                            {rpt.priority}
                          </span>
                        </div>
                        <p className="text-[9px] text-gray-400">{rpt.type} · Reported by {rpt.reporter}</p>
                        <div className="flex gap-2 mt-2">
                          <button
                            onClick={() => setPendingReports((prev) => prev.filter((p) => p.id !== rpt.id))}
                            className="flex-1 py-1 bg-amber-500 text-black rounded-lg text-[9px] font-bold"
                          >
                            Approve Dispatch
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* ADMIN DASHBOARD */}
              {userRole === 'admin' && (
                <motion.div
                  key="admin-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full overflow-y-auto pt-8 pb-20 px-4 scrollbar-none text-white"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-[9px] px-2 py-0.5 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-full font-bold uppercase">
                        Municipal Admin
                      </span>
                      <h2 className="text-white font-bold text-sm mt-1">City Command Center</h2>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                      <Shield className="w-4 h-4" />
                    </div>
                  </div>

                  {/* System Telemetry */}
                  <div className="bg-gradient-to-br from-purple-500/10 to-indigo-500/10 p-3 rounded-2xl border border-purple-500/20 mb-4">
                    <p className="text-[9px] text-purple-300 uppercase tracking-widest font-bold mb-2">City Health Metric</p>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-2xl font-bold text-white">92 / 100</p>
                        <p className="text-[9px] text-emerald-400">Optimal Sanitation Index</p>
                      </div>
                      <Radio className="w-6 h-6 text-purple-400 animate-pulse" />
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/5 flex justify-between items-center">
                      <div>
                        <p className="text-xs font-bold text-white">Smart Bins Active</p>
                        <p className="text-[9px] text-gray-400">1,240 Online Telemetry Sensors</p>
                      </div>
                      <span className="text-xs font-bold text-emerald-400">99.2%</span>
                    </div>
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/5 flex justify-between items-center">
                      <div>
                        <p className="text-xs font-bold text-white">Compactor Fleet</p>
                        <p className="text-[9px] text-gray-400">45 EV Trucks Active</p>
                      </div>
                      <span className="text-xs font-bold text-blue-400">100%</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* CITIZEN DASHBOARD */}
              {userRole === 'citizen' && (
                <>
                  {activeTab === 'home' && (
                    <motion.div
                      key="home"
                      variants={tabVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.2 }}
                      className="h-full overflow-y-auto pt-8 pb-20 px-4 scrollbar-none"
                    >
                      {/* Welcome */}
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-[10px] text-gray-400">{t.home}</p>
                          <h2 className="text-white font-bold text-sm">{t.hello}, Priya!</h2>
                        </div>
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-lg">
                          👩
                        </div>
                      </div>

                      {/* Report Waste Button */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setActiveTab('report')}
                        className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl p-4 flex items-center gap-3 mb-4 shadow-lg shadow-emerald-500/20"
                      >
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                          <Camera className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-left">
                          <p className="text-white font-bold text-sm">{t.reportWaste}</p>
                          <p className="text-white/70 text-[10px]">AI-powered analysis</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-white/50 ml-auto" />
                      </motion.button>

                      {/* Quick Stats */}
                      <div className="mb-4">
                        <h3 className="text-white/60 text-[10px] uppercase tracking-wider mb-2 font-medium">{t.quickStats}</h3>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="bg-white/5 rounded-xl p-2.5 text-center border border-white/5">
                            <p className="text-emerald-400 font-bold text-base">{citizen.reportsCount}</p>
                            <p className="text-gray-500 text-[8px] mt-0.5">{t.reportsFiled}</p>
                          </div>
                          <div className="bg-white/5 rounded-xl p-2.5 text-center border border-white/5">
                            <p className="text-amber-400 font-bold text-base">{formatNumber(citizen.ecoCoins)}</p>
                            <p className="text-gray-500 text-[8px] mt-0.5">{t.ecoCoins}</p>
                          </div>
                          <div className="bg-white/5 rounded-xl p-2.5 text-center border border-white/5">
                            <p className="text-purple-400 font-bold text-base">#{citizen.rank}</p>
                            <p className="text-gray-500 text-[8px] mt-0.5">{t.rank}</p>
                          </div>
                        </div>
                      </div>

                      {/* Recent Reports */}
                      <div className="mb-4">
                        <h3 className="text-white/60 text-[10px] uppercase tracking-wider mb-2 font-medium">{t.recentReports}</h3>
                        <div className="space-y-2">
                          {recentReports.map((report) => (
                            <motion.div
                              key={report.id}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              className="bg-white/5 rounded-xl p-3 border border-white/5"
                            >
                              <div className="flex items-start gap-2.5">
                                <span className="text-base mt-0.5">{getCategoryIcon(report.category)}</span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-white text-[11px] font-medium truncate">{report.title}</p>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className={cn('text-[8px] px-1.5 py-0.5 rounded-full font-medium capitalize', getStatusColor(report.status))}>
                                      {report.status.replace('_', ' ')}
                                    </span>
                                    <span className="text-gray-500 text-[8px]">{timeAgo(report.reportedAt)}</span>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'report' && (
                    <motion.div
                      key="report"
                      variants={tabVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.2 }}
                      className="h-full overflow-y-auto pt-8 pb-20 px-4 scrollbar-none"
                    >
                      <h2 className="text-white font-bold text-sm mb-4">{t.reportWaste}</h2>

                      {/* Image Upload */}
                      <div className="border-2 border-dashed border-white/15 rounded-xl p-4 text-center mb-4 bg-white/[0.02] hover:bg-white/[0.04] transition-colors cursor-pointer">
                        <Upload className="w-6 h-6 text-white/30 mx-auto mb-1.5" />
                        <p className="text-white/40 text-[10px]">{t.tapToUpload}</p>
                      </div>

                      {/* Category Selector */}
                      <div className="mb-4">
                        <p className="text-white/60 text-[10px] uppercase tracking-wider mb-2 font-medium">Category</p>
                        <div className="grid grid-cols-3 gap-2">
                          {categoryOptions.map((cat) => {
                            const Icon = cat.icon;
                            return (
                              <motion.button
                                key={cat.key}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setSelectedCategory(cat.key)}
                                className={cn(
                                  'flex flex-col items-center gap-1 p-2 rounded-xl border transition-all',
                                  selectedCategory === cat.key
                                    ? cat.color + ' border-current'
                                    : 'bg-white/[0.03] border-white/5 text-gray-400 hover:bg-white/[0.06]'
                                )}
                              >
                                <Icon className="w-4 h-4" />
                                <span className="text-[8px] font-medium">{cat.label}</span>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Submit Button */}
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl py-2.5 text-[11px] font-bold flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {t.submitReport}
                      </motion.button>
                    </motion.div>
                  )}

                  {activeTab === 'camera' && (
                    <motion.div key="camera" className="h-full flex flex-col pt-8 pb-20 relative">
                      <div className="flex-1 relative bg-gray-900 mx-2 rounded-xl overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-900 to-black" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="relative w-36 h-36 border-2 border-emerald-400/50 rounded-xl" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'chat' && (
                    <motion.div key="chat" className="h-full flex flex-col pt-8 pb-20">
                      <div className="px-4 pb-3 border-b border-white/5 flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-emerald-500/20 flex items-center justify-center">
                          <Leaf className="w-4 h-4 text-emerald-400" />
                        </div>
                        <p className="text-white text-xs font-bold">EcoBot AI</p>
                      </div>
                      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
                        {chatMessages.map((msg, i) => (
                          <div key={i} className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
                            <div className="max-w-[80%] rounded-xl px-3 py-1.5 text-[10px] bg-white/10 text-white">
                              {msg.text}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'profile' && (
                    <motion.div key="profile" className="h-full overflow-y-auto pt-8 pb-20 px-4 scrollbar-none">
                      <div className="flex flex-col items-center mb-4">
                        <div className="w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center text-2xl mb-1">👩</div>
                        <h2 className="text-white font-bold text-sm">{citizen.name}</h2>
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </AnimatePresence>
          )}
        </div>

        {/* Tab Bar (Always accessible when authenticated) */}
        {isAuthenticated && userRole === 'citizen' && (
          <div className="absolute bottom-0 left-0 right-0 h-[56px] bg-black/90 backdrop-blur-xl border-t border-white/5 flex items-center justify-around px-2 z-20">
            {[
              { key: 'home' as Tab, icon: Home, label: t.home },
              { key: 'report' as Tab, icon: AlertTriangle, label: t.reportWaste },
              { key: 'camera' as Tab, icon: Camera, label: t.camera },
              { key: 'chat' as Tab, icon: MessageCircle, label: t.chat },
              { key: 'profile' as Tab, icon: User, label: t.profile },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className="flex flex-col items-center gap-0.5 py-1 px-2"
                >
                  <Icon className={cn('w-4 h-4', isActive ? 'text-emerald-400' : 'text-gray-500')} />
                  <span className={cn('text-[7px]', isActive ? 'text-emerald-400 font-medium' : 'text-gray-500')}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <p className="text-gray-500 text-xs mt-3">EcoRoute AI · Citizen & Municipal Mobile App</p>
    </div>
  );
}
