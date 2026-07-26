'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy,
  Medal,
  Star,
  Users,
  Target,
  Award,
  Gift,
  ChevronUp,
  ChevronDown,
  Minus,
  Coins,
  Calendar,
  Clock,
  Flame,
  Zap,
  Recycle,
  TreePine,
  ShoppingBag,
  Trash2,
  Crown,
  Heart,
  Share2,
  UserPlus,
  Megaphone,
  Lock,
  CheckCircle,
  TrendingUp,
  Timer,
  Sparkles,
  PartyPopper,
  BadgeCheck,
  Leaf,
  Shield,
  Rocket,
  Brain,
  Lightbulb,
} from 'lucide-react';
import { leaderboard, gamificationChallenges, citizens } from '@/lib/data';
import { cn } from '@/lib/utils';

type Tab = 'leaderboard' | 'challenges' | 'badges' | 'rewards' | 'community';

const badges = [
  { id: 1, name: 'First Report', description: 'Submit your first waste report', icon: '🌱', color: 'from-green-500 to-emerald-600', earned: true, earnedDate: '2026-01-15', glow: true },
  { id: 2, name: '10 Reports', description: 'Submit 10 waste reports', icon: '📋', color: 'from-green-400 to-green-600', earned: true, earnedDate: '2026-02-20', glow: false },
  { id: 3, name: 'Recycling Pro', description: 'Recycle 50kg of waste', icon: '♻️', color: 'from-blue-400 to-blue-600', earned: true, earnedDate: '2026-03-10', glow: false },
  { id: 4, name: 'Community Star', description: 'Get 20 neighbors to join', icon: '⭐', color: 'from-purple-400 to-purple-600', earned: true, earnedDate: '2026-04-05', glow: false },
  { id: 5, name: 'Eco Warrior', description: 'Complete 50 challenges', icon: '🛡️', color: 'from-yellow-400 to-amber-600', earned: true, earnedDate: '2026-05-12', glow: false },
  { id: 6, name: 'Data Driver', description: 'Provide data for 100 reports', icon: '📊', color: 'from-orange-400 to-orange-600', earned: true, earnedDate: '2026-06-01', glow: false },
  { id: 7, name: '100 Reports', description: 'Submit 100 waste reports', icon: '🏆', color: 'from-gray-500 to-gray-600', earned: false, progress: 45, glow: false },
  { id: 8, name: 'Top 10', description: 'Reach top 10 on leaderboard', icon: '🥇', color: 'from-gray-500 to-gray-600', earned: false, progress: 23, glow: false },
  { id: 9, name: 'Ambassador', description: 'Become a Green Ambassador', icon: '🌍', color: 'from-gray-500 to-gray-600', earned: false, progress: 0, glow: false },
  { id: 10, name: 'Perfect Month', description: 'Report every day for a month', icon: '📅', color: 'from-gray-500 to-gray-600', earned: false, progress: 18, glow: false },
  { id: 11, name: 'Innovation,', description: 'Suggest an implemented feature', icon: '💡', color: 'from-gray-500 to-gray-600', earned: false, progress: 0, glow: false },
];

const rewards = [
  { id: 1, name: 'Free Waste Collection', description: 'Municipal team collects waste from your location', price: 500, icon: '🗑️', stock: 15, color: 'from-green-500 to-emerald-600' },
  { id: 2, name: 'Plant a Tree', description: 'We plant a tree in your neighborhood', price: 200, icon: '🌳', stock: 50, color: 'from-green-400 to-green-600' },
  { id: 3, name: 'Eco Merchandise Kit', description: 'Reusable bags, bottles & eco accessories', price: 1000, icon: '🛍️', stock: 8, color: 'from-blue-400 to-blue-600' },
  { id: 4, name: 'Municipality,', description: 'Official eco-contribution certificate', price: 300, icon: '📜', stock: 100, color: 'from-amber-400 to-amber-600' },
  { id: 5, name: 'Premium Recycling Bin', description: 'Smart recycling bin with compartments', price: 2000, icon: '♻️', stock: 3, color: 'from-purple-400 to-purple-600' },
  { id: 6, name: 'VIP Green Card', description: 'Lifetime benefits & priority services', price: 5000, icon: '💳', stock: 1, color: 'from-yellow-400 to-amber-500' },
];

const neighborhoods = [
  { name: 'Green Valley', score: 9450, members: 312, trend: 'up' as const },
  { name: 'Eco Heights', score: 8920, members: 287, trend: 'up' as const },
  { name: 'Recycle City', score: 8340, members: 256, trend: 'down' as const },
  { name: 'Sustainable Park', score: 7890, members: 198, trend: 'up' as const },
  { name: 'Clean Water District', score: 7200, members: 175, trend: 'same' as const },
];

const communityEvents = [
  { title: 'Beach Cleanup Drive', date: '2026-08-05', participants: 89, icon: '🏖️' },
  { title: 'Recycling Workshop', date: '2026-08-12', participants: 45, icon: '📚' },
  { title: 'Tree Planting Day', date: '2026-08-20', participants: 134, icon: '🌳' },
  { title: 'Zero Waste Challenge', date: '2026-09-01', participants: 210, icon: '🎯' },
];

const tabItems: { key: Tab; label: string; icon: React.ReactNode }[] = [
  { key: 'leaderboard', label: 'Leaderboard', icon: <Trophy className="w-4 h-4" /> },
  { key: 'challenges', label: 'Challenges', icon: <Target className="w-4 h-4" /> },
  { key: 'badges', label: 'Badges', icon: <Award className="w-4 h-4" /> },
  { key: 'rewards', label: 'Rewards', icon: <Gift className="w-4 h-4" /> },
  { key: 'community', label: 'Community', icon: <Users className="w-4 h-4" /> },
];

const fullLeaderboard = [
  { rank: 1, avatar: '👩‍🔬', name: 'Aisha Patel', ecoCoins: 8750, reports: 142, badges: 9, level: 15, trend: 'up' as const },
  { rank: 2, avatar: '🧑‍💻', name: 'Raj Kumar', ecoCoins: 7320, reports: 118, badges: 8, level: 13, trend: 'up' as const },
  { rank: 3, avatar: '👨‍🌾', name: 'Priya Singh', ecoCoins: 6890, reports: 105, badges: 7, level: 12, trend: 'down' as const },
  { rank: 4, avatar: '👩‍🎓', name: 'Marcus Chen', ecoCoins: 5640, reports: 93, badges: 6, level: 11, trend: 'same' as const },
  { rank: 5, avatar: '🧑‍🔬', name: 'Sofia Rodriguez', ecoCoins: 5210, reports: 87, badges: 6, level: 10, trend: 'up' as const },
  { rank: 6, avatar: '👨‍🏫', name: 'David Kim', ecoCoins: 4890, reports: 76, badges: 5, level: 9, trend: 'down' as const },
  { rank: 7, avatar: '👩‍⚕️', name: 'Fatima Al-Hassan', ecoCoins: 4320, reports: 68, badges: 5, level: 8, trend: 'up' as const },
  { rank: 8, avatar: '🧑‍🎨', name: 'You', ecoCoins: 2450, reports: 45, badges: 6, level: 7, trend: 'up' as const, isCurrentUser: true },
  { rank: 9, avatar: '👨‍🔧', name: 'James Wilson', ecoCoins: 2100, reports: 38, badges: 4, level: 6, trend: 'down' as const },
  { rank: 10, avatar: '👩‍🍳', name: 'Yuki Tanaka', ecoCoins: 1870, reports: 32, badges: 3, level: 5, trend: 'same' as const },
];

function ConfettiParticle({ delay }: { delay: number }) {
  const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const x = Math.random() * 200 - 100;
  const rotation = Math.random() * 360;

  return (
    <motion.div
      className="absolute w-2 h-2 rounded-full"
      style={{ backgroundColor: color, left: '50%', top: 0 }}
      initial={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
      animate={{
        opacity: [1, 1, 0],
        x: x,
        y: [0, -40, 100],
        rotate: rotation,
      }}
      transition={{ duration: 1.5, delay, ease: 'easeOut' }}
    />
  );
}

function Confetti({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      {Array.from({ length: 30 }).map((_, i) => (
        <ConfettiParticle key={i} delay={i * 0.05} />
      ))}
    </div>
  );
}

function AnimatedProgressBar({ progress, max, color }: { progress: number; max: number; color?: string }) {
  const percentage = (progress / max) * 100;
  return (
    <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
      <motion.div
        className={cn('h-full rounded-full', color || 'bg-gradient-to-r from-green-400 to-emerald-500')}
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
    </div>
  );
}

function LeaderboardTab() {
  const top3 = fullLeaderboard.slice(0, 3);

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white">Global Leaderboard</h3>

      <div className="flex items-end justify-center gap-3 py-6">
        {[top3[1], top3[0], top3[2]].map((entry, i) => {
          const isFirst = i === 1;
          const heights = ['h-28', 'h-36', 'h-24'];
          const baseColors = [
            'bg-gradient-to-t from-gray-300 to-gray-400',
            'bg-gradient-to-t from-yellow-400 to-yellow-500',
            'bg-gradient-to-t from-amber-600 to-amber-700',
          ];
          const actualRank = isFirst ? 1 : i === 0 ? 2 : 3;

          return (
            <motion.div
              key={entry.rank}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
            >
              <div className={cn(
                'relative mb-2 w-14 h-14 rounded-full flex items-center justify-center text-3xl',
                isFirst ? 'w-20 h-20 text-5xl ring-4 ring-yellow-400/50' : 'ring-2 ring-gray-300/50',
                'bg-white/10 backdrop-blur-sm'
              )}>
                {entry.avatar}
                {isFirst && <Crown className="absolute -top-3 w-6 h-6 text-yellow-400" />}
              </div>
              <p className="text-white font-semibold text-sm">{entry.name}</p>
              <div className="flex items-center gap-1 text-yellow-400 text-xs">
                <Coins className="w-3 h-3" />
                {entry.ecoCoins.toLocaleString()}
              </div>
              <div className="flex items-center gap-0.5 text-xs text-green-400">
                <ChevronUp className="w-3 h-3" />
              </div>
              <div className={cn('w-20 rounded-t-lg flex items-center justify-center pt-2 pb-1', heights[i], baseColors[i])}>
                <span className="text-2xl font-black text-white drop-shadow-lg">#{actualRank}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 overflow-hidden">
        <div className="grid grid-cols-[40px_50px_1fr_100px_70px_70px_60px_50px] gap-2 px-4 py-3 text-xs font-semibold text-white/50 uppercase tracking-wider border-b border-white/10">
          <span>Rank</span>
          <span></span>
          <span>Name</span>
          <span>Coins</span>
          <span>Reports</span>
          <span>Badges</span>
          <span>Level</span>
          <span>Trend</span>
        </div>
        {fullLeaderboard.map((entry, i) => (
          <motion.div
            key={entry.rank}
            className={cn(
              'grid grid-cols-[40px_50px_1fr_100px_70px_70px_60px_50px] gap-2 px-4 py-3 items-center text-sm',
              i % 2 === 0 ? 'bg-white/[0.02]' : 'bg-transparent',
              entry.isCurrentUser && 'border border-green-500/50 bg-green-500/10',
              'hover:bg-white/5 transition-colors'
            )}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <span className={cn(
              'font-bold',
              entry.rank <= 3 ? 'text-yellow-400' : 'text-white/70'
            )}>
              {entry.rank <= 3 ? <Medal className="w-4 h-4 inline" /> : `#${entry.rank}`}
            </span>
            <span className="text-2xl">{entry.avatar}</span>
            <span className={cn('font-medium', entry.isCurrentUser ? 'text-green-400 font-bold' : 'text-white')}>
              {entry.name} {entry.isCurrentUser && '(You)'}
            </span>
            <span className="text-yellow-400 font-semibold">{entry.ecoCoins.toLocaleString()}</span>
            <span className="text-white/70">{entry.reports}</span>
            <span className="text-white/70">{entry.badges}</span>
            <span className="text-purple-400">Lvl {entry.level}</span>
            <span>
              {entry.trend === 'up' && <ChevronUp className="w-4 h-4 text-green-400" />}
              {entry.trend === 'down' && <ChevronDown className="w-4 h-4 text-red-400" />}
              {entry.trend === 'same' && <Minus className="w-4 h-4 text-white/30" />}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ChallengesTab() {
  const [challenges, setChallenges] = useState([
    { id: 1, title: 'Waste Warrior', description: 'Report 30 waste spots in your area', progress: 23, target: 30, reward: 500, deadline: '2026-08-10', joined: true, icon: '🗑️', color: 'from-red-500 to-orange-500' },
    { id: 2, title: 'Recycling Champion', description: 'Recycle 100kg of waste this month', progress: 67, target: 100, reward: 300, deadline: '2026-08-10', joined: true, icon: '♻️', color: 'from-blue-500 to-cyan-500' },
    { id: 3, title: 'Community Leader', description: 'Get 10 neighbors to start reporting', progress: 8, target: 10, reward: 1000, deadline: '2026-08-15', joined: true, icon: '👥', color: 'from-purple-500 to-pink-500' },
    { id: 4, title: 'Zero Waste Week', description: 'Maintain a 7-day streak of proper disposal', progress: 5, target: 7, reward: 750, deadline: '2026-08-08', joined: true, icon: '🎯', color: 'from-green-500 to-emerald-500' },
    { id: 5, title: 'Hazard Hunter', description: 'Report 5 hazardous waste sites', progress: 3, target: 5, reward: 400, deadline: '2026-08-20', joined: true, icon: '⚠️', color: 'from-yellow-500 to-amber-500' },
    { id: 6, title: 'Green Commuter', description: 'Use EV routes for 20 trips', progress: 12, target: 20, reward: 600, deadline: '2026-08-25', joined: false, icon: '🚗', color: 'from-teal-500 to-green-500' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white">Monthly Challenges</h3>
        <div className="flex items-center gap-2 bg-orange-500/20 text-orange-400 px-3 py-1.5 rounded-full text-sm font-medium">
          <Timer className="w-4 h-4" />
          15 days remaining
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {challenges.map((challenge, i) => (
          <motion.div
            key={challenge.id}
            className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-5 hover:border-white/20 transition-all relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className={cn('absolute top-0 right-0 w-20 h-20 bg-gradient-to-br opacity-10 rounded-bl-full', challenge.color)} />
            <div className="flex items-start justify-between mb-3">
              <div className="text-3xl">{challenge.icon}</div>
              <div className="flex items-center gap-1 text-yellow-400 text-sm font-semibold">
                <Coins className="w-4 h-4" />
                {challenge.reward}
              </div>
            </div>
            <h4 className="text-white font-bold text-lg mb-1">{challenge.title}</h4>
            <p className="text-white/60 text-sm mb-3">{challenge.description}</p>
            <div className="space-y-1.5 mb-3">
              <div className="flex justify-between text-xs">
                <span className="text-white/50">Progress</span>
                <span className="text-white/70 font-medium">{challenge.progress}/{challenge.target}</span>
              </div>
              <AnimatedProgressBar progress={challenge.progress} max={challenge.target} />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs text-white/40">
                <Calendar className="w-3 h-3" />
                {challenge.deadline}
              </div>
              <motion.button
                className={cn(
                  'px-4 py-1.5 rounded-full text-sm font-semibold transition-colors',
                  challenge.joined
                    ? 'bg-white/10 text-white/70 hover:bg-white/15'
                    : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600'
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setChallenges(prev =>
                    prev.map(c =>
                      c.id === challenge.id ? { ...c, joined: !c.joined } : c
                    )
                  );
                }}
              >
                {challenge.joined ? 'In Progress' : 'Join'}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function BadgesTab() {
  const [earnedBadges, setEarnedBadges] = useState(badges);
  const [showConfetti, setShowConfetti] = useState(false);

  return (
    <div className="space-y-6 relative">
      <Confetti active={showConfetti} />
      <h3 className="text-xl font-bold text-white">Badge Collection</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {earnedBadges.map((badge, i) => (
          <motion.div
            key={badge.id}
            className={cn(
              'relative rounded-xl p-4 border backdrop-blur-lg transition-all',
              badge.earned
                ? 'bg-white/10 border-white/20 hover:border-white/30'
                : 'bg-white/[0.03] border-white/5 opacity-50'
            )}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: badge.earned ? 1 : 0.5, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.05 }}
          >
            {badge.glow && (
              <motion.div
                className={cn('absolute inset-0 rounded-xl bg-gradient-to-br opacity-20', badge.color)}
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
            <div className="relative text-center">
              {!badge.earned && (
                <div className="absolute top-0 right-0 z-10">
                  <Lock className="w-4 h-4 text-white/30" />
                </div>
              )}
              <div className="text-4xl mb-2">{badge.icon}</div>
              <h4 className={cn('font-bold text-sm mb-1', badge.earned ? 'text-white' : 'text-white/50')}>
                {badge.name}
              </h4>
              <p className="text-white/40 text-xs mb-2">{badge.description}</p>
              {badge.earned ? (
                <div className="flex items-center justify-center gap-1 text-xs text-green-400">
                  <CheckCircle className="w-3 h-3" />
                  {badge.earnedDate}
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="text-xs text-white/30">{badge.progress ?? 0}%</div>
                  <AnimatedProgressBar progress={badge.progress ?? 0} max={100} color="bg-gradient-to-r from-gray-500 to-gray-600" />
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function RewardsTab() {
  const balance = 2450;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white">Redeem Eco Coins</h3>
        <div className="flex items-center gap-2 bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full font-bold">
          <Coins className="w-5 h-5" />
          {balance.toLocaleString()} coins
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {rewards.map((reward, i) => (
          <motion.div
            key={reward.id}
            className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 overflow-hidden hover:border-white/20 transition-all"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className={cn('h-32 flex items-center justify-center bg-gradient-to-br opacity-20', reward.color)}>
              <span className="text-6xl">{reward.icon}</span>
            </div>
            <div className="p-4">
              <h4 className="text-white font-bold text-lg mb-1">{reward.name}</h4>
              <p className="text-white/50 text-sm mb-3">{reward.description}</p>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1 text-yellow-400 font-bold">
                  <Coins className="w-4 h-4" />
                  {reward.price.toLocaleString()}
                </div>
                <span className={cn(
                  'text-xs px-2 py-0.5 rounded-full',
                  reward.stock > 5 ? 'bg-green-500/20 text-green-400' :
                  reward.stock > 0 ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                )}>
                  {reward.stock > 0 ? `${reward.stock} in stock` : 'Sold out'}
                </span>
              </div>
              <motion.button
                className={cn(
                  'w-full py-2.5 rounded-lg font-semibold text-sm transition-colors',
                  balance >= reward.price && reward.stock > 0
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600'
                    : 'bg-white/10 text-white/30 cursor-not-allowed'
                )}
                whileHover={balance >= reward.price && reward.stock > 0 ? { scale: 1.02 } : {}}
                whileTap={balance >= reward.price && reward.stock > 0 ? { scale: 0.98 } : {}}
              >
                Redeem
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CommunityTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-5">
          <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            Neighborhood Rankings
          </h4>
          <div className="space-y-3">
            {neighborhoods.map((area, i) => (
              <motion.div
                key={area.name}
                className="flex items-center gap-3 p-3 bg-white/[0.03] rounded-lg hover:bg-white/[0.06] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <span className={cn(
                  'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold',
                  i === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                  i === 1 ? 'bg-gray-300/20 text-gray-300' :
                  i === 2 ? 'bg-amber-600/20 text-amber-600' :
                  'bg-white/10 text-white/50'
                )}>
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">{area.name}</p>
                  <p className="text-white/40 text-xs">{area.members} members</p>
                </div>
                <div className="text-right">
                  <p className="text-yellow-400 font-semibold text-sm">{area.score.toLocaleString()}</p>
                  <div className="flex items-center justify-end gap-0.5">
                    {area.trend === 'up' && <ChevronUp className="w-3 h-3 text-green-400" />}
                    {area.trend === 'down' && <ChevronDown className="w-3 h-3 text-red-400" />}
                    {area.trend === 'same' && <Minus className="w-3 h-3 text-white/30" />}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-5">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              Active Volunteers
            </h4>
            <div className="flex items-center gap-4">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
                1,247
              </div>
              <div>
                <p className="text-white/60 text-sm">Active this month</p>
                <p className="text-green-400 text-xs">↑ 12% from last month</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-5">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-400" />
              Community Events
            </h4>
            <div className="space-y-2">
              {communityEvents.map((event, i) => (
                <motion.div
                  key={event.title}
                  className="flex items-center gap-3 p-2.5 bg-white/[0.03] rounded-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="text-2xl">{event.icon}</span>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{event.title}</p>
                    <p className="text-white/40 text-xs">{event.date}</p>
                  </div>
                  <span className="text-white/50 text-xs">{event.participants} joined</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-lg rounded-xl border border-green-500/20 p-5"
          whileHover={{ scale: 1.01 }}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
              <Share2 className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Referral Program</h4>
              <p className="text-white/60 text-sm mb-3">Invite friends to EcoRoute AI and earn rewards together</p>
              <div className="flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1.5 rounded-lg text-sm font-semibold w-fit">
                <Coins className="w-4 h-4" />
                Earn 100 coins per referral
              </div>
              <motion.button
                className="mt-3 px-5 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-semibold text-sm hover:from-green-600 hover:to-emerald-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <UserPlus className="w-4 h-4 inline mr-1.5" />
                Invite Friends
              </motion.button>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-xl border border-purple-500/20 p-5"
          whileHover={{ scale: 1.01 }}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
              <Crown className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Green Ambassador</h4>
              <p className="text-white/60 text-sm mb-3">Lead your community towards a sustainable future</p>
              <div className="space-y-1.5 mb-3">
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  50+ reports submitted
                </div>
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <CheckCircle className="w-3 h-3 text-green-400" />
                  10+ community members invited
                </div>
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <div className="w-3 h-3 rounded-full border border-white/20" />
                  Verified municipality connection
                </div>
              </div>
              <motion.button
                className="px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold text-sm hover:from-purple-600 hover:to-pink-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Megaphone className="w-4 h-4 inline mr-1.5" />
                Apply Now
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Gamification() {
  const [activeTab, setActiveTab] = useState<Tab>('leaderboard');

  const tabs = tabItems;

  const renderContent = () => {
    switch (activeTab) {
      case 'leaderboard':
        return <LeaderboardTab />;
      case 'challenges':
        return <ChallengesTab />;
      case 'badges':
        return <BadgesTab />;
      case 'rewards':
        return <RewardsTab />;
      case 'community':
        return <CommunityTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
                <Trophy className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Eco Gamification</h1>
                <p className="text-white/50 text-sm">Green Champions Program</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30 text-yellow-400 px-4 py-2.5 rounded-xl">
              <Coins className="w-5 h-5" />
              <span className="font-bold text-lg">2,450</span>
              <span className="text-yellow-400/60 text-sm">Eco Coins</span>
            </div>
          </div>
        </motion.div>

        <div className="flex gap-1 mb-6 bg-white/5 backdrop-blur-sm rounded-xl p-1 overflow-x-auto border border-white/10">
          {tabs.map((tab) => (
            <motion.button
              key={tab.key}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors flex-1 justify-center',
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              )}
              onClick={() => setActiveTab(tab.key)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
