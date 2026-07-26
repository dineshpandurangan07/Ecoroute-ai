'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Mic,
  Paperclip,
  Plus,
  Leaf,
  Recycle,
  AlertTriangle,
  Route,
  MessageSquare,
  Globe,
  Lightbulb,
  Trophy,
  CloudRain,
  BarChart3,
  Clock,
  Zap,
  ChevronRight,
  Volume2,
  Sparkles,
  X,
  Menu,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  sender: 'user' | 'ecobot';
  text: string;
  timestamp: string;
  categories?: { label: string; color: string }[];
}

interface ChatSession {
  id: string;
  title: string;
  timestamp: string;
  messageCount: number;
}

const predefinedResponses: Record<string, string> = {
  default: "I'm here to help with municipal waste management! You can ask me about waste segregation, collection schedules, recycling guidelines, or report issues in your area.",
  'nearby truck': "Let me check the nearest collection vehicle... 🚛\n\nA compactor truck is currently operating 1.2 km from your location at Velachery Main Road. It will reach your area in approximately 20 minutes. Track it live on the Route Map!",
  'recycling tips': "♻️ **Top Recycling Tips:**\n\n🔄 Rinse containers before recycling\n📦 Flatten cardboard boxes\n🍶 Remove caps from glass bottles\n📰 Keep newspapers dry and bundled\n🔋 Never put batteries in recycling bins\n\nYou earn 2 Eco Coins per kg of recyclables reported!",
  schedule: "📅 **Your Area Collection Schedule:**\n\n🟢 Monday - Organic Waste\n🔵 Wednesday - Dry Recyclables\n🔴 Friday - Hazardous Waste\n🟡 Saturday - Mixed General Waste\n\nCollections run between 7:00 AM - 1:00 PM. Set reminders in Settings!",
  'complaint status': "📋 **Complaint Status:**\n\n✅ COMP-2847: Overflowing bin at Adyar Bridge - Resolved\n🔄 COMP-2901: Missed collection at Velachery - In Progress\n⏳ COMP-2915: Illegal dumping near T.Nagar - Pending Review\n\nYour complaint resolution rate: 89%. Keep reporting!",
  segregation: "🗑️ **Waste Segregation Guide:**\n\n🟢 **Green Bin (Organic):**\n• Kitchen waste, vegetable peels\n• Leftover food, tea leaves\n• Garden waste, flowers\n\n🔵 **Blue Bin (Dry Recyclable):**\n• Paper, cardboard, newspapers\n• Plastic bottles, containers\n• Metal cans, foil\n\n🔴 **Red Bin (Hazardous):**\n• Batteries, medicines\n• Paint, chemicals\n• Electronic waste\n\nProper segregation increases recycling efficiency by 60%!",
  recycling: "♻️ **Chennai Corporation Recycling Rules:**\n\n1. Segregate waste into 3 categories before collection\n2. Dry waste must be clean and dry\n3. E-waste collected monthly - register at chennai corporation portal\n4. Construction debris must be disposed at designated sites\n5. Hazardous waste: Call 1800-XXX-XXXX for special pickup\n\n🔗 Visit chennaismartcity.gov.in for detailed guidelines\n\nEarn rewards through the EcoCoin program for consistent recycling!",
  complaint: "📝 **How to File a Complaint:**\n\n1. Take a photo of the issue\n2. Pin the exact location on the map\n3. Select complaint type\n4. Submit - you'll get a tracking ID\n\n⏱️ Average response time: 4 hours\n📊 Resolution rate: 92%\n\nAlternatively, call the helpline: 1800-XXX-XXXX",
};

const quickResponses: string[] = [
  "Thank you!",
  "When will the next collection be?",
  "How do I earn more Eco Coins?",
  "Show me recycling centers nearby",
  "I want to report an issue",
];

const initialMessages: Message[] = [
  {
    id: '1',
    sender: 'user',
    text: 'How do I segregate waste properly?',
    timestamp: '10:23 AM',
  },
  {
    id: '2',
    sender: 'ecobot',
    text: "Great question! 🌿 Here's how to segregate waste properly:\n\n🟢 **Green Bin - Organic Waste**\nKitchen scraps, vegetable peels, leftover food, tea/coffee grounds, garden waste.\n\n🔵 **Blue Bin - Dry Recyclables**\nPaper, cardboard, plastic bottles, metal cans, glass containers. Make sure they're clean!\n\n🔴 **Red Bin - Hazardous Waste**\nBatteries, expired medicines, paint, chemicals, e-waste. Handle with care!\n\n✅ **Tips:**\n• Rinse food containers before recycling\n• Never mix wet and dry waste\n• Use composting bags for organic waste\n• Report overflowing bins via the app\n\nProper segregation helps the AI routing system optimize collection routes, reducing fuel consumption by 30%! 🌍",
    timestamp: '10:23 AM',
    categories: [
      { label: 'Organic', color: '#22c55e' },
      { label: 'Dry', color: '#3b82f6' },
      { label: 'Hazardous', color: '#ef4444' },
    ],
  },
  {
    id: '3',
    sender: 'user',
    text: 'What are the recycling guidelines for Chennai?',
    timestamp: '10:25 AM',
  },
  {
    id: '4',
    sender: 'ecobot',
    text: "📋 **Chennai Corporation Recycling Guidelines:**\n\n1️⃣ **Mandatory Segregation** - All households must segregate into Wet, Dry, and Hazardous waste categories.\n\n2️⃣ **Dry Waste Collection** - Every Wednesday. Ensure recyclables are clean and dry. No food-contaminated items.\n\n3️⃣ **E-Waste Program** - Monthly e-waste drive. Register at the corporation portal or through EcoRoute AI.\n\n4️⃣ **Construction Debris** - Only at designated sites. Fine of ₹5,000 for illegal dumping.\n\n5️⃣ **Bio-Medical Waste** - Special pickup required. Call the helpline for scheduling.\n\n🔗 **Resources:**\n• Chennai Smart City Portal: chennaismartcity.gov.in\n• Greater Chennai Corporation: chennaicorporation.gov.in\n• EcoRoute Recycling Map: Available in the Route tab\n\n💡 **Did you know?** Chennai processes 4,500 tonnes of waste daily. Proper recycling could reduce landfill waste by 45%! ♻️",
    timestamp: '10:25 AM',
  },
  {
    id: '5',
    sender: 'user',
    text: 'My area has overflowing bins. When will they be collected?',
    timestamp: '10:28 AM',
  },
  {
    id: '6',
    sender: 'ecobot',
    text: "I've checked the AI predictions for your area. Collection scheduled for 3:00 PM today. Priority upgraded to HIGH. 🚛 A compactor vehicle has been dispatched from the T.Nagar depot. ETA: 45 minutes.",
    timestamp: '10:28 AM',
  },
];

const chatHistory: ChatSession[] = [
  { id: '1', title: 'Waste segregation help', timestamp: 'Today, 10:23 AM', messageCount: 6 },
  { id: '2', title: 'Recycling guidelines', timestamp: 'Today, 9:15 AM', messageCount: 4 },
  { id: '3', title: 'Collection schedule query', timestamp: 'Yesterday', messageCount: 3 },
  { id: '4', title: 'Complaint about bin overflow', timestamp: 'Yesterday', messageCount: 5 },
  { id: '5', title: 'Eco Coins information', timestamp: 'Jul 23', messageCount: 2 },
];

const suggestions = [
  { icon: Lightbulb, text: "Today's Tip: Compost kitchen waste to reduce landfill by 40%", color: '#facc15' },
  { icon: Recycle, text: 'Your neighborhood collected 250kg recyclables this week!', color: '#22c55e' },
  { icon: Trophy, text: 'New: Earn 50 Eco Coins for reporting illegal dumping', color: '#f97316' },
  { icon: CloudRain, text: 'Weather Alert: Rain expected - secure loose waste', color: '#60a5fa' },
  { icon: Zap, text: 'Challenge: Complete 5 reports this week for a badge', color: '#a855f7' },
];

const languages = ['English', 'Tamil', 'Hindi'];

const quickTopics = [
  { label: 'Waste Tips', icon: Lightbulb },
  { label: 'Route Info', icon: Route },
  { label: 'Recycling', icon: Recycle },
  { label: 'Complaints', icon: AlertTriangle },
];

const quickReplyChips = ['Nearby truck', 'Recycling tips', 'Schedule', 'Complaint status'];

function BotAvatar({ size = 36 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #00d4aa, #00a885)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Bot size={size * 0.55} color="#fff" />
    </div>
  );
}

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px' }}>
      <BotAvatar size={30} />
      <div
        style={{
          background: 'rgba(255,255,255,0.06)',
          borderRadius: 16,
          padding: '12px 18px',
          display: 'flex',
          gap: 5,
          alignItems: 'center',
        }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#00d4aa',
            }}
            animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}

export default function EcoBot() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [activeSession, setActiveSession] = useState('1');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getResponseKey = (text: string): string => {
    const lower = text.toLowerCase();
    for (const key of Object.keys(predefinedResponses)) {
      if (key !== 'default' && lower.includes(key)) return key;
    }
    if (lower.includes('segregate') || lower.includes('segregation')) return 'segregation';
    if (lower.includes('recycl')) return 'recycling';
    if (lower.includes('complain') || lower.includes('report') || lower.includes('issue')) return 'complaint';
    if (lower.includes('truck') || lower.includes('collect')) return 'nearby truck';
    if (lower.includes('schedule') || lower.includes('when')) return 'schedule';
    if (lower.includes('tip')) return 'recycling tips';
    return 'default';
  };

  const handleSend = (text?: string) => {
    const msg = (text || inputValue).trim();
    if (!msg) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: msg,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    const responseKey = getResponseKey(msg);

    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ecobot',
        text: predefinedResponses[responseKey] || predefinedResponses['default'],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        width: '100%',
        background: '#0a0f1a',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        color: '#e2e8f0',
        overflow: 'hidden',
      }}
    >
      {/* ========== LEFT PANEL ========== */}
      <div
        style={{
          width: 250,
          minWidth: 250,
          background: 'rgba(10,15,26,0.95)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          flexDirection: 'column',
          padding: '20px 0',
        }}
      >
        <div style={{ padding: '0 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #00d4aa, #00a885)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 20px rgba(0,212,170,0.35)',
              }}
            >
              <Bot size={22} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>
                EcoBot AI
              </div>
              <div style={{ fontSize: 11, color: '#00d4aa', fontWeight: 500 }}>Municipal Assistant</div>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            setActiveSession(Date.now().toString());
            setMessages([]);
          }}
          style={{
            margin: '16px 20px 12px',
            padding: '10px 16px',
            background: 'linear-gradient(135deg, #00d4aa, #00a885)',
            border: 'none',
            borderRadius: 10,
            color: '#fff',
            fontWeight: 600,
            fontSize: 13,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <Plus size={16} /> New Chat
        </button>

        <div style={{ padding: '0 12px', marginBottom: 8 }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1, padding: '0 8px', marginBottom: 6 }}>
            Quick Topics
          </div>
          {quickTopics.map((topic) => (
            <button
              key={topic.label}
              onClick={() => handleSend(topic.label === 'Waste Tips' ? 'recycling tips' : topic.label.toLowerCase())}
              style={{
                width: '100%',
                padding: '8px 12px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: 8,
                color: '#94a3b8',
                fontSize: 12,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 4,
                textAlign: 'left',
              }}
            >
              <topic.icon size={14} color="#00d4aa" />
              {topic.label}
            </button>
          ))}
        </div>

        <div style={{ padding: '0 12px', marginBottom: 12, position: 'relative' }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1, padding: '0 8px', marginBottom: 6 }}>
            Language
          </div>
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            style={{
              width: '100%',
              padding: '8px 12px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 8,
              color: '#e2e8f0',
              fontSize: 12,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              textAlign: 'left',
            }}
          >
            <Globe size={14} color="#00d4aa" />
            {selectedLanguage}
            <ChevronRight
              size={12}
              style={{
                marginLeft: 'auto',
                transform: showLangMenu ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s',
              }}
            />
          </button>
          <AnimatePresence>
            {showLangMenu && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                style={{
                  position: 'absolute',
                  left: 12,
                  right: 12,
                  background: '#1a2035',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 8,
                  overflow: 'hidden',
                  zIndex: 10,
                  marginTop: 4,
                }}
              >
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setSelectedLanguage(lang);
                      setShowLangMenu(false);
                    }}
                    style={{
                      width: '100%',
                      padding: '8px 14px',
                      background: lang === selectedLanguage ? 'rgba(0,212,170,0.12)' : 'transparent',
                      border: 'none',
                      color: lang === selectedLanguage ? '#00d4aa' : '#94a3b8',
                      fontSize: 12,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    {lang}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div
          style={{
            padding: '0 12px',
            flex: 1,
            overflowY: 'auto',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: 12,
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1, padding: '0 8px', marginBottom: 6 }}>
            Chat History
          </div>
          {chatHistory.map((session) => (
            <button
              key={session.id}
              onClick={() => setActiveSession(session.id)}
              style={{
                width: '100%',
                padding: '10px 12px',
                background: activeSession === session.id ? 'rgba(0,212,170,0.1)' : 'rgba(255,255,255,0.02)',
                border: activeSession === session.id ? '1px solid rgba(0,212,170,0.2)' : '1px solid transparent',
                borderRadius: 8,
                color: activeSession === session.id ? '#e2e8f0' : '#94a3b8',
                fontSize: 12,
                cursor: 'pointer',
                textAlign: 'left',
                marginBottom: 4,
                display: 'block',
              }}
            >
              <div style={{ fontWeight: 500, marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                <MessageSquare size={11} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                {session.title}
              </div>
              <div style={{ fontSize: 10, color: '#4a5568' }}>
                {session.timestamp} · {session.messageCount} msgs
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ========== MAIN CHAT AREA ========== */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Chat Header */}
        <div
          style={{
            padding: '14px 24px',
            background: 'rgba(10,15,26,0.9)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ position: 'relative' }}>
              <BotAvatar size={40} />
              <div
                style={{
                  position: 'absolute',
                  bottom: 1,
                  right: 1,
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: '#22c55e',
                  border: '2px solid #0a0f1a',
                }}
              />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: '#fff' }}>EcoBot</div>
              <div style={{ fontSize: 12, color: '#64748b', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: '#22c55e',
                    display: 'inline-block',
                  }}
                />
                Always online
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                padding: '4px 10px',
                background: 'rgba(0,212,170,0.1)',
                borderRadius: 6,
                fontSize: 11,
                color: '#00d4aa',
                fontWeight: 500,
              }}
            >
              {selectedLanguage}
            </div>
            <div
              style={{
                padding: '4px 10px',
                background: 'rgba(34,197,94,0.1)',
                borderRadius: 6,
                fontSize: 11,
                color: '#22c55e',
                fontWeight: 500,
              }}
            >
              v2.4
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  display: 'flex',
                  justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  gap: 10,
                  marginBottom: 4,
                }}
              >
                {msg.sender === 'ecobot' && <BotAvatar size={32} />}
                <div
                  style={{
                    maxWidth: '70%',
                    padding: '12px 16px',
                    borderRadius: msg.sender === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    background:
                      msg.sender === 'user'
                        ? 'linear-gradient(135deg, rgba(0,212,170,0.15), rgba(0,168,133,0.1))'
                        : 'rgba(255,255,255,0.04)',
                    border:
                      msg.sender === 'user'
                        ? '1px solid rgba(0,212,170,0.2)'
                        : '1px solid rgba(255,255,255,0.06)',
                    borderLeft: msg.sender === 'ecobot' ? '3px solid #00d4aa' : undefined,
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      lineHeight: 1.65,
                      whiteSpace: 'pre-wrap',
                      color: msg.sender === 'user' ? '#e2e8f0' : '#cbd5e1',
                    }}
                  >
                    {msg.text.split(/(\*\*.*?\*\*)/).map((part, i) => {
                      if (part.startsWith('**') && part.endsWith('**')) {
                        return (
                          <strong key={i} style={{ color: '#fff', fontWeight: 600 }}>
                            {part.slice(2, -2)}
                          </strong>
                        );
                      }
                      return part;
                    })}
                  </div>
                  {msg.categories && (
                    <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                      {msg.categories.map((cat) => (
                        <span
                          key={cat.label}
                          style={{
                            padding: '3px 10px',
                            borderRadius: 12,
                            fontSize: 10,
                            fontWeight: 600,
                            background: `${cat.color}18`,
                            color: cat.color,
                            border: `1px solid ${cat.color}30`,
                          }}
                        >
                          {cat.label}
                        </span>
                      ))}
                    </div>
                  )}
                  <div
                    style={{
                      fontSize: 10,
                      color: '#4a5568',
                      marginTop: 6,
                      textAlign: msg.sender === 'user' ? 'right' : 'left',
                    }}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <TypingIndicator />
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Reply Chips */}
        <div
          style={{
            padding: '0 24px 8px',
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          {quickReplyChips.map((chip) => (
            <button
              key={chip}
              onClick={() => handleSend(chip)}
              style={{
                padding: '6px 14px',
                background: 'rgba(0,212,170,0.08)',
                border: '1px solid rgba(0,212,170,0.2)',
                borderRadius: 20,
                color: '#00d4aa',
                fontSize: 11,
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0,212,170,0.18)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0,212,170,0.08)';
              }}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div
          style={{
            padding: '12px 24px 20px',
            background: 'rgba(10,15,26,0.9)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 14,
              padding: '6px 8px 6px 18px',
            }}
          >
            <button
              style={{
                background: 'none',
                border: 'none',
                color: '#64748b',
                cursor: 'pointer',
                padding: 4,
                display: 'flex',
                alignItems: 'center',
              }}
              title="Attach file"
            >
              <Paperclip size={18} />
            </button>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask EcoBot anything..."
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                outline: 'none',
                color: '#e2e8f0',
                fontSize: 14,
                padding: '10px 0',
              }}
            />
            <button
              style={{
                background: 'none',
                border: 'none',
                color: '#64748b',
                cursor: 'pointer',
                padding: 4,
                display: 'flex',
                alignItems: 'center',
              }}
              title="Voice input"
            >
              <Mic size={18} />
            </button>
            <button
              onClick={() => handleSend()}
              disabled={!inputValue.trim()}
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: inputValue.trim()
                  ? 'linear-gradient(135deg, #00d4aa, #00a885)'
                  : 'rgba(255,255,255,0.05)',
                border: 'none',
                color: '#fff',
                cursor: inputValue.trim() ? 'pointer' : 'default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
                flexShrink: 0,
              }}
              title="Send message"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* ========== RIGHT PANEL ========== */}
      <div
        style={{
          width: 280,
          minWidth: 280,
          background: 'rgba(10,15,26,0.95)',
          borderLeft: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '18px 18px 14px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
            <Sparkles size={16} color="#00d4aa" />
            <span style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Smart Suggestions</span>
          </div>
          <div style={{ fontSize: 11, color: '#64748b' }}>AI-powered recommendations</div>
        </div>

        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '14px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          {suggestions.map((sug, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              whileHover={{ scale: 1.02 }}
              style={{
                padding: '14px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 12,
                cursor: 'pointer',
                display: 'flex',
                gap: 12,
                alignItems: 'flex-start',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: `${sug.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <sug.icon size={16} color={sug.color} />
              </div>
              <div style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.5 }}>{sug.text}</div>
            </motion.div>
          ))}

          {/* Stats Widget */}
          <div
            style={{
              padding: '16px',
              background: 'rgba(0,212,170,0.05)',
              border: '1px solid rgba(0,212,170,0.12)',
              borderRadius: 12,
              marginTop: 6,
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 600, color: '#00d4aa', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <BarChart3 size={14} /> AI Performance
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: '#64748b' }}>AI Accuracy</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#22c55e' }}>94.2%</span>
              </div>
              <div style={{ height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '94.2%' }}
                  transition={{ duration: 1, delay: 0.5 }}
                  style={{ height: '100%', background: 'linear-gradient(90deg, #00d4aa, #22c55e)', borderRadius: 2 }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 11, color: '#64748b' }}>Queries answered</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>1.2K</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 11, color: '#64748b' }}>Response time</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#60a5fa' }}>1.2s</span>
              </div>
            </div>
          </div>

          {/* Voice Conversation Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(0,212,170,0.2)',
                '0 0 40px rgba(0,212,170,0.35)',
                '0 0 20px rgba(0,212,170,0.2)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: '100%',
              padding: '16px',
              background: 'linear-gradient(135deg, rgba(0,212,170,0.15), rgba(0,168,133,0.1))',
              border: '1px solid rgba(0,212,170,0.25)',
              borderRadius: 14,
              color: '#00d4aa',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              marginTop: 4,
            }}
          >
            <Volume2 size={20} />
            Voice Conversation
            <motion.div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#00d4aa',
              }}
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
