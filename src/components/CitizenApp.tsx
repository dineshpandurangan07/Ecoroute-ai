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
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { reports, citizens } from '@/lib/data';
import { cn, getStatusColor, getCategoryIcon, getSeverityColor, formatNumber, timeAgo } from '@/lib/utils';

type Tab = 'home' | 'report' | 'camera' | 'chat' | 'profile';
type Language = 'en' | 'ta' | 'hi';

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
  'Heritage Protector': Star,
  'Medical Waste Reporter': Heart,
  'Critical Responder': Flame,
  'Drain Defender': Shield,
  'Data Analyst': Target,
  'Lake Protector': Leaf,
  'New Eco Warrior': Medal,
  'Weekend Warrior': Zap,
  'School Champion': Award,
  'E-Waste Hunter': Cpu,
  'Rural Eco Guardian': Leaf,
  'Social Media Ambassador': Star,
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
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraCaptured, setCameraCaptured] = useState(false);
  const [description, setDescription] = useState('');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    {
      role: 'assistant',
      text: "Hi! I'm EcoBot 🌱 How can I help you today?",
    },
    {
      role: 'user',
      text: 'When will waste be collected?',
    },
    {
      role: 'assistant',
      text: 'Based on AI prediction, waste collection in your area (Anna Nagar) is scheduled for 2:30 PM today. Your report has been assigned priority level: High. A compactor vehicle will be dispatched.',
    },
  ]);
  const [langOpen, setLangOpen] = useState(false);

  const t = translations[language];
  const citizen = citizens[0];
  const recentReports = reports.slice(0, 4);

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
        text: "Thanks for your message! Our AI is processing your request. A response will be available shortly. In the meantime, you can check the latest updates in the Home tab.",
      },
    ]);
    setChatInput('');
  };

  const handleQuickReply = (msg: string) => {
    const newMsg = { role: 'user' as const, text: msg };
    const responses: Record<string, string> = {
      'Nearby truck': 'There are 2 collection vehicles currently operating near Anna Nagar. The nearest is VHC-001 (Compactor Alpha), approximately 1.2 km away, ETA 8 minutes.',
      'Recycling tips': '♻️ Top recycling tips:\n1. Rinse containers before recycling\n2. Separate paper from plastics\n3. Flatten cardboard boxes\n4. Remove caps from bottles\n5. Compost organic waste at home',
      'Complaint status': 'Your recent complaint (RPT-001) has been assigned to a collection team. Current status: Assigned. Expected resolution: 2 hours. You\'ll receive a notification when the waste is collected.',
    };
    setChatMessages((prev) => [
      ...prev,
      newMsg,
      { role: 'assistant', text: responses[msg] || 'I\'ll look into that for you!' },
    ]);
  };

  const tabVariants = {
    enter: { opacity: 0, y: 12 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-4 md:p-8">
      {/* Language Selector */}
      <div className="relative mb-4">
        <button
          onClick={() => setLangOpen(!langOpen)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs hover:bg-white/10 transition-colors"
        >
          <Globe className="w-3.5 h-3.5" />
          {language === 'en' ? 'English' : language === 'ta' ? 'தமிழ்' : 'हिन्दी'}
        </button>
        <AnimatePresence>
          {langOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="absolute top-full mt-1 left-0 z-50 bg-gray-800 border border-white/10 rounded-lg overflow-hidden shadow-xl"
            >
              {(['en', 'ta', 'hi'] as Language[]).map((lng) => (
                <button
                  key={lng}
                  onClick={() => { setLanguage(lng); setLangOpen(false); }}
                  className={cn(
                    'block w-full text-left px-4 py-2 text-xs transition-colors',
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

      {/* Phone Frame */}
      <div className="w-80 h-[600px] border-2 border-gray-600 rounded-3xl overflow-hidden bg-black relative shadow-2xl shadow-emerald-500/5">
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
            {isOffline ? (
              <WifiOff className="w-3 h-3 text-red-400" />
            ) : (
              <Wifi className="w-3 h-3 text-white/60" />
            )}
            <Signal className="w-3 h-3 text-white/60" />
            <Battery className="w-3 h-3 text-white/60" />
          </div>
        </div>

        {/* App Content */}
        <div className="h-full overflow-hidden relative">
          <AnimatePresence mode="wait">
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
                <div className="flex items-center justify-between mb-5">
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
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl p-4 flex items-center gap-3 mb-5"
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
                <div className="mb-5">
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
                <div className="mb-5">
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

                {/* Nearby Collection Schedule */}
                <div className="mb-4">
                  <h3 className="text-white/60 text-[10px] uppercase tracking-wider mb-2 font-medium">{t.nearbySchedule}</h3>
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5 space-y-2.5">
                    {[
                      { area: 'Anna Nagar - 2nd Avenue', time: '2:30 PM', type: 'Organic' },
                      { area: 'Anna Nagar - 4th Block', time: '3:15 PM', type: 'Mixed' },
                      { area: 'Shanthi Colony', time: '4:00 PM', type: 'Plastic' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                          <Clock className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-[10px] font-medium">{item.area}</p>
                          <p className="text-gray-500 text-[8px]">{item.type} · {item.time}</p>
                        </div>
                      </div>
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
                <div className="border-2 border-dashed border-white/15 rounded-xl p-5 text-center mb-4 bg-white/[0.02] hover:bg-white/[0.04] transition-colors cursor-pointer">
                  <Upload className="w-7 h-7 text-white/30 mx-auto mb-2" />
                  <p className="text-white/40 text-[10px]">{t.tapToUpload}</p>
                  <p className="text-white/20 text-[8px] mt-1">JPG, PNG up to 10MB</p>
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
                            'flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all',
                            selectedCategory === cat.key
                              ? cat.color + ' border-current'
                              : 'bg-white/[0.03] border-white/5 text-gray-400 hover:bg-white/[0.06]'
                          )}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="text-[8px] font-medium">{cat.label}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Description */}
                <div className="mb-4">
                  <p className="text-white/60 text-[10px] uppercase tracking-wider mb-1.5 font-medium">Description</p>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={t.addDescription}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-[11px] placeholder:text-white/20 resize-none h-16 focus:outline-none focus:border-emerald-500/30"
                  />
                </div>

                {/* GPS Location */}
                <div className="bg-white/5 rounded-xl p-3 border border-white/5 mb-4 flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <div>
                    <p className="text-emerald-400 text-[8px] font-medium">{t.gpsDetected}</p>
                    <p className="text-white text-[10px]">Anna Nagar, Chennai</p>
                  </div>
                </div>

                {/* Priority */}
                <div className="mb-4">
                  <p className="text-white/60 text-[10px] uppercase tracking-wider mb-2 font-medium">{t.priority}</p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(['low', 'medium', 'high', 'critical'] as const).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPriority(p)}
                        className={cn(
                          'text-[9px] py-1.5 rounded-lg font-medium border transition-all capitalize',
                          priority === p ? getSeverityColor(p) : 'bg-white/[0.03] border-white/5 text-gray-400'
                        )}
                      >
                        {t[p]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* AI Analyze Button */}
                {!showAIAnalysis && (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAnalyze}
                    className="w-full bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl py-2.5 text-[11px] font-bold mb-3 flex items-center justify-center gap-2"
                  >
                    <ScanLine className="w-4 h-4" />
                    {t.aiAnalyze}
                  </motion.button>
                )}

                {/* AI Analysis Results */}
                <AnimatePresence>
                  {showAIAnalysis && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-4 overflow-hidden"
                    >
                      <div className="bg-gradient-to-br from-violet-500/10 to-emerald-500/10 rounded-xl p-3 border border-white/10 space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-violet-500/20 flex items-center justify-center">
                            <Zap className="w-3 h-3 text-violet-400" />
                          </div>
                          <p className="text-violet-400 text-[10px] font-bold">AI Analysis Complete</p>
                        </div>

                        <WasteBar label="Waste Percentage" value={87} />

                        <div className="grid grid-cols-2 gap-2">
                          <div className="bg-black/20 rounded-lg p-2">
                            <p className="text-gray-500 text-[7px] mb-0.5">Category</p>
                            <p className="text-white text-[10px] font-medium">Organic / Food</p>
                          </div>
                          <div className="bg-black/20 rounded-lg p-2">
                            <p className="text-gray-500 text-[7px] mb-0.5">Severity</p>
                            <p className={cn('text-[10px] font-medium', getSeverityColor(priority).split(' ')[0])}>
                              {priority.charAt(0).toUpperCase() + priority.slice(1)}
                            </p>
                          </div>
                          <div className="bg-black/20 rounded-lg p-2">
                            <p className="text-gray-500 text-[7px] mb-0.5">Est. Volume</p>
                            <p className="text-white text-[10px] font-medium">2.4 m³</p>
                          </div>
                          <div className="bg-black/20 rounded-lg p-2">
                            <p className="text-gray-500 text-[7px] mb-0.5">Vehicle</p>
                            <p className="text-white text-[10px] font-medium">Compactor</p>
                          </div>
                          <div className="bg-black/20 rounded-lg p-2">
                            <p className="text-gray-500 text-[7px] mb-0.5">Pickup ETA</p>
                            <p className="text-emerald-400 text-[10px] font-medium">~2 hours</p>
                          </div>
                          <div className="bg-black/20 rounded-lg p-2 flex flex-col items-center justify-center">
                            <p className="text-gray-500 text-[7px] mb-1">Confidence</p>
                            <CircularProgress value={94} size={40} strokeWidth={3} />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit Button */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl py-2.5 text-[11px] font-bold mb-3 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {t.submitReport}
                </motion.button>

                {/* Offline Indicator */}
                <button
                  onClick={() => setIsOffline(!isOffline)}
                  className={cn(
                    'flex items-center justify-center gap-1.5 w-full py-1.5 rounded-lg text-[9px] font-medium border',
                    isOffline
                      ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                      : 'bg-white/[0.03] border-white/5 text-gray-500'
                  )}
                >
                  {isOffline ? <WifiOff className="w-3 h-3" /> : <Wifi className="w-3 h-3" />}
                  {isOffline ? 'Offline Mode · Will sync later' : 'Online · Connected'}
                </button>
              </motion.div>
            )}

            {activeTab === 'camera' && (
              <motion.div
                key="camera"
                variants={tabVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col pt-8 pb-20 relative"
              >
                {/* Camera Viewfinder */}
                <div className="flex-1 relative bg-gray-900 mx-2 rounded-xl overflow-hidden">
                  {/* Simulated dark view */}
                  <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-900 to-black" />

                  {/* Crosshair */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-40 h-40">
                      <div className="absolute top-0 left-0 w-8 h-[1px] bg-emerald-400" />
                      <div className="absolute top-0 left-0 w-[1px] h-8 bg-emerald-400" />
                      <div className="absolute top-0 right-0 w-8 h-[1px] bg-emerald-400" />
                      <div className="absolute top-0 right-0 w-[1px] h-8 bg-emerald-400" />
                      <div className="absolute bottom-0 left-0 w-8 h-[1px] bg-emerald-400" />
                      <div className="absolute bottom-0 left-0 w-[1px] h-8 bg-emerald-400" />
                      <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-emerald-400" />
                      <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-emerald-400" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 border border-emerald-400/50 rounded-full" />
                    </div>
                  </div>

                  {/* AI Detection Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-500/30 rounded-full px-2 py-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 text-[8px] font-medium">AI Detection Active</span>
                  </div>

                  {/* Detection Bounding Boxes (simulated) */}
                  <AnimatePresence>
                    {cameraCaptured && (
                      <>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute top-[25%] left-[15%] w-24 h-20 border-2 border-amber-400 rounded"
                        >
                          <span className="absolute -top-4 left-0 text-[7px] bg-amber-400 text-black px-1 rounded font-bold">Plastic 92%</span>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 }}
                          className="absolute top-[45%] right-[20%] w-20 h-16 border-2 border-emerald-400 rounded"
                        >
                          <span className="absolute -top-4 left-0 text-[7px] bg-emerald-400 text-black px-1 rounded font-bold">Organic 88%</span>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.4 }}
                          className="absolute bottom-[25%] left-[30%] w-16 h-14 border-2 border-red-400 rounded"
                        >
                          <span className="absolute -top-4 left-0 text-[7px] bg-red-400 text-black px-1 rounded font-bold">Glass 76%</span>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>

                  {/* Scanning lines when captured */}
                  {cameraCaptured && (
                    <motion.div
                      initial={{ top: '0%' }}
                      animate={{ top: '100%' }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="absolute left-0 right-0 h-[1px] bg-emerald-400/40"
                    />
                  )}
                </div>

                {/* Capture Controls */}
                <div className="flex items-center justify-center gap-6 py-4">
                  <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <ImagePlus className="w-4 h-4 text-white/60" />
                  </button>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setCameraCaptured(!cameraCaptured)}
                    className="w-14 h-14 rounded-full bg-white border-4 border-emerald-400 flex items-center justify-center"
                  >
                    <div className="w-10 h-10 rounded-full bg-emerald-400" />
                  </motion.button>
                  <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Focus className="w-4 h-4 text-white/60" />
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'chat' && (
              <motion.div
                key="chat"
                variants={tabVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col pt-8 pb-20"
              >
                {/* Chat Header */}
                <div className="px-4 pb-3 border-b border-white/5 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                    <Leaf className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-white text-[11px] font-bold">EcoBot</p>
                    <p className="text-emerald-400 text-[8px]">Online · AI Assistant</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 scrollbar-none">
                  {chatMessages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}
                    >
                      <div
                        className={cn(
                          'max-w-[80%] rounded-2xl px-3 py-2 text-[10px] leading-relaxed',
                          msg.role === 'user'
                            ? 'bg-emerald-500/20 text-emerald-50 rounded-br-sm border border-emerald-500/20'
                            : 'bg-white/5 text-gray-200 rounded-bl-sm border border-white/5'
                        )}
                      >
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Replies */}
                <div className="px-3 py-2 flex gap-1.5 overflow-x-auto scrollbar-none">
                  {['Nearby truck', 'Recycling tips', 'Complaint status'].map((qr) => (
                    <button
                      key={qr}
                      onClick={() => handleQuickReply(qr)}
                      className="flex-shrink-0 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[8px] text-white/60 hover:bg-white/10 transition-colors"
                    >
                      {qr}
                    </button>
                  ))}
                </div>

                {/* Input */}
                <div className="px-3 py-2 border-t border-white/5 flex items-center gap-2">
                  <button className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center">
                    <Mic className="w-3.5 h-3.5 text-white/40" />
                  </button>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 bg-white/5 rounded-full px-3 py-1.5 text-[10px] text-white placeholder:text-white/20 focus:outline-none focus:border-emerald-500/30 border border-transparent"
                  />
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={handleSendMessage}
                    className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center"
                  >
                    <Send className="w-3 h-3 text-white" />
                  </motion.button>
                </div>
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                variants={tabVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.2 }}
                className="h-full overflow-y-auto pt-8 pb-20 px-4 scrollbar-none"
              >
                {/* Profile Header */}
                <div className="flex flex-col items-center mb-5">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-3xl mb-2 ring-2 ring-emerald-400/30">
                    👩
                  </div>
                  <h2 className="text-white font-bold text-sm">{citizen.name}</h2>
                  <p className="text-emerald-400 text-[9px] font-medium flex items-center gap-1 mt-0.5">
                    <Shield className="w-3 h-3" />
                    {t.level}: Green Warrior
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-5">
                  <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 rounded-xl p-3 text-center border border-amber-500/10">
                    <p className="text-amber-400 font-bold text-base">{formatNumber(citizen.ecoCoins)}</p>
                    <p className="text-gray-500 text-[8px] mt-0.5">{t.ecoCoins}</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 rounded-xl p-3 text-center border border-purple-500/10">
                    <p className="text-purple-400 font-bold text-base">#{citizen.rank}</p>
                    <p className="text-gray-500 text-[8px] mt-0.5">{t.rank}</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 rounded-xl p-3 text-center border border-emerald-500/10">
                    <p className="text-emerald-400 font-bold text-base">{citizen.reportsCount}</p>
                    <p className="text-gray-500 text-[8px] mt-0.5">{t.reportsFiled}</p>
                  </div>
                </div>

                {/* Badges */}
                <div className="mb-5">
                  <h3 className="text-white/60 text-[10px] uppercase tracking-wider mb-2 font-medium">Badges</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {citizen.badges.map((badge) => {
                      const Icon = badgeIcons[badge] || Star;
                      return (
                        <div key={badge} className="flex flex-col items-center gap-1 p-2 bg-white/[0.03] rounded-xl border border-white/5">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center">
                            <Icon className="w-4 h-4 text-amber-400" />
                          </div>
                          <span className="text-[7px] text-gray-400 text-center leading-tight">{badge}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Level Progress */}
                <div className="mb-5">
                  <div className="flex justify-between items-center mb-1.5">
                    <h3 className="text-white/60 text-[10px] uppercase tracking-wider font-medium">Level Progress</h3>
                    <span className="text-emerald-400 text-[9px] font-bold">2,450 / 3,000 XP</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '81.7%' }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                    />
                  </div>
                  <p className="text-gray-500 text-[8px] mt-1">550 more XP to reach Platinum rank</p>
                </div>

                {/* Settings */}
                <div className="space-y-1.5">
                  {[
                    { label: t.notifications, icon: Bell, color: 'text-blue-400' },
                    { label: t.settings, icon: Settings, color: 'text-gray-400' },
                    { label: 'Language', icon: Globe, color: 'text-violet-400' },
                    { label: 'Help & Support', icon: HelpCircle, color: 'text-emerald-400' },
                    { label: t.logout, icon: LogOut, color: 'text-red-400' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        className="w-full flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-colors"
                      >
                        <Icon className={cn('w-4 h-4', item.color)} />
                        <span className="text-white/80 text-[11px] flex-1 text-left">{item.label}</span>
                        <ChevronRight className="w-3 h-3 text-white/20" />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tab Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[60px] bg-black/90 backdrop-blur-xl border-t border-white/5 flex items-center justify-around px-2 z-20">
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
                className="flex flex-col items-center gap-0.5 py-1 px-2 min-w-0"
              >
                <div className={cn(
                  'p-1.5 rounded-xl transition-all',
                  isActive ? 'bg-emerald-500/15' : ''
                )}>
                  <Icon className={cn(
                    'w-4 h-4 transition-colors',
                    isActive ? 'text-emerald-400' : 'text-gray-500'
                  )} />
                </div>
                <span className={cn(
                  'text-[7px] transition-colors',
                  isActive ? 'text-emerald-400 font-medium' : 'text-gray-500'
                )}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Label */}
      <p className="text-gray-500 text-xs mt-4">EcoRoute AI · Citizen Mobile App</p>
    </div>
  );
}

