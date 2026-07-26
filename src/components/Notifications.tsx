'use client'

import { useState, useMemo } from 'react'
import { Bell, BellRing, Check, CheckCheck, Trash2, Filter, Search, MessageSquare, Mail, Phone, Smartphone, Send, AlertTriangle, Truck, MapPin, CloudRain, Flame, Settings, Clock, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { notifications } from '@/lib/data'
import { cn } from '@/lib/utils'

type NotificationType = 'overflow' | 'pickup' | 'route' | 'traffic' | 'weather' | 'emergency' | 'system'
type Priority = 'critical' | 'high' | 'medium' | 'low'
type Channel = 'push' | 'sms' | 'whatsapp' | 'email' | 'telegram' | 'voice'

interface Notification {
  id: string
  title: string
  message: string
  type: NotificationType
  priority: Priority
  timestamp: string
  read: boolean
  channels: Channel[]
  recommendation?: string
  actions?: string[]
  deliveryStatus?: Record<Channel, boolean>
}

const typeConfig: Record<NotificationType, { icon: typeof Bell; color: string; border: string; bg: string; pulse?: boolean }> = {
  overflow:   { icon: Flame,     color: 'text-red-400',     border: 'border-l-red-500',     bg: 'bg-red-500/10' },
  pickup:     { icon: Truck,     color: 'text-green-400',   border: 'border-l-green-500',   bg: 'bg-green-500/10' },
  route:      { icon: MapPin,    color: 'text-blue-400',    border: 'border-l-blue-500',    bg: 'bg-blue-500/10' },
  traffic:    { icon: AlertTriangle, color: 'text-yellow-400', border: 'border-l-yellow-500', bg: 'bg-yellow-500/10' },
  weather:    { icon: CloudRain, color: 'text-cyan-400',    border: 'border-l-cyan-500',    bg: 'bg-cyan-500/10' },
  emergency:  { icon: Flame,     color: 'text-red-500',     border: 'border-l-red-600',     bg: 'bg-red-600/10', pulse: true },
  system:     { icon: Bell,      color: 'text-gray-400',    border: 'border-l-gray-500',    bg: 'bg-gray-500/10' },
}

const channelConfig: Record<Channel, typeof Bell> = {
  push: Smartphone,
  sms: MessageSquare,
  whatsapp: Send,
  email: Mail,
  telegram: Send,
  voice: Phone,
}

const priorityColors: Record<Priority, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-yellow-500',
  low: 'bg-green-500',
}

const mockNotifications: Notification[] = [
  {
    id: '1', title: 'Container Overflow Detected', message: 'Bin #47 at Central Park exceeded 95% capacity. Immediate pickup required to prevent environmental hazard.',
    type: 'overflow', priority: 'critical', timestamp: new Date().toISOString(), read: false,
    channels: ['push', 'sms', 'whatsapp'],
    recommendation: 'Dispatch route R-12 immediately. Estimated containment breach in 45 minutes.',
    actions: ['Dispatch Now', 'View Map', 'Escalate'],
    deliveryStatus: { push: true, sms: true, whatsapp: true, email: false, telegram: false, voice: false },
  },
  {
    id: '2', title: 'Pickup Completed', message: 'Route R-08 successfully completed pickup at 12 locations. 2.4 tons collected.',
    type: 'pickup', priority: 'low', timestamp: new Date(Date.now() - 3600000).toISOString(), read: false,
    channels: ['push', 'email'],
    recommendation: 'Route efficiency was 94%. Consider optimizing stops 5 and 8 for future runs.',
    actions: ['View Report', 'Rate Route'],
    deliveryStatus: { push: true, sms: false, whatsapp: false, email: true, telegram: false, voice: false },
  },
  {
    id: '3', title: 'Route Recalculated', message: 'Traffic congestion on I-95 caused route deviation for 3 active trucks.',
    type: 'route', priority: 'medium', timestamp: new Date(Date.now() - 7200000).toISOString(), read: true,
    channels: ['push'],
    recommendation: 'AI has rerouted all affected vehicles. Average delay reduced from 25min to 8min.',
    actions: ['View Map', 'Notify Drivers'],
    deliveryStatus: { push: true, sms: false, whatsapp: false, email: false, telegram: false, voice: false },
  },
  {
    id: '4', title: 'Heavy Traffic Alert', message: 'Major congestion detected on Highway 101. 3 waste collection trucks affected with 20min delay.',
    type: 'traffic', priority: 'high', timestamp: new Date(Date.now() - 10800000).toISOString(), read: true,
    channels: ['push', 'sms'],
    recommendation: 'Reroute via Oak Avenue saves 12 minutes. Already applied to truck T-03.',
    actions: ['View Map', 'Override Route'],
    deliveryStatus: { push: true, sms: true, whatsapp: false, email: false, telegram: false, voice: false },
  },
  {
    id: '5', title: 'Severe Weather Warning', message: 'Thunderstorm expected between 2PM-6PM. Heavy rain may impact outdoor collection schedules.',
    type: 'weather', priority: 'high', timestamp: new Date(Date.now() - 18000000).toISOString(), read: true,
    channels: ['push', 'sms', 'whatsapp', 'email'],
    recommendation: 'Consider postponing outdoor collections by 2 hours. 4 routes may be affected.',
    actions: ['Reschedule Routes', 'Notify Teams', 'View Forecast'],
    deliveryStatus: { push: true, sms: true, whatsapp: true, email: true, telegram: false, voice: false },
  },
  {
    id: '6', title: 'Emergency: Chemical Spill', message: 'Hazardous material spill reported near Zone B-3. All collection routes in vicinity suspended.',
    type: 'emergency', priority: 'critical', timestamp: new Date(Date.now() - 3600000).toISOString(), read: false,
    channels: ['push', 'sms', 'whatsapp', 'voice'],
    recommendation: 'Evacuate immediate area. Emergency response team ETA: 12 minutes. Route R-15 suspended.',
    actions: ['Emergency Contacts', 'View Map', 'Evacuate Zone', 'Report Incident'],
    deliveryStatus: { push: true, sms: true, whatsapp: true, email: false, telegram: false, voice: true },
  },
  {
    id: '7', title: 'System Maintenance', message: 'Scheduled maintenance window: Saturday 2AM-4AM. GPS tracking will be temporarily unavailable.',
    type: 'system', priority: 'low', timestamp: new Date(Date.now() - 86400000).toISOString(), read: true,
    channels: ['email'],
    recommendation: 'No action required. All systems will resume automatically.',
    actions: ['View Schedule'],
    deliveryStatus: { push: false, sms: false, whatsapp: false, email: true, telegram: false, voice: false },
  },
]

function groupByDate(items: Notification[]) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today.getTime() - 86400000)

  const groups: { label: string; items: Notification[] }[] = [
    { label: 'Today', items: [] },
    { label: 'Yesterday', items: [] },
    { label: 'Older', items: [] },
  ]

  items.forEach((n) => {
    const d = new Date(n.timestamp)
    if (d >= today) groups[0].items.push(n)
    else if (d >= yesterday) groups[1].items.push(n)
    else groups[2].items.push(n)
  })

  return groups.filter((g) => g.items.length > 0)
}

function formatTime(ts: string) {
  const diff = Date.now() - new Date(ts).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}

const channelList: Channel[] = ['push', 'sms', 'whatsapp', 'email', 'telegram', 'voice']

export default function Notifications() {
  const [readState, setReadState] = useState<Record<string, boolean>>(
    Object.fromEntries(mockNotifications.map((n) => [n.id, n.read]))
  )
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<NotificationType | 'all'>('all')
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all')
  const [channelFilter, setChannelFilter] = useState<Channel | 'all'>('all')
  const [showSettings, setShowSettings] = useState(false)
  const [showStats, setShowStats] = useState(true)
  const [settings, setSettings] = useState({
    push: true, sms: true, whatsapp: true, email: true, telegram: false, voice: false,
    quietHoursStart: '22:00', quietHoursEnd: '07:00', minPriority: 'medium' as Priority,
  })

  const allNotifs = useMemo(() =>
    mockNotifications.map((n) => ({ ...n, read: readState[n.id] ?? n.read })),
    [readState]
  )

  const filtered = useMemo(() =>
    allNotifs.filter((n) => {
      if (search && !n.title.toLowerCase().includes(search.toLowerCase()) && !n.message.toLowerCase().includes(search.toLowerCase())) return false
      if (typeFilter !== 'all' && n.type !== typeFilter) return false
      if (priorityFilter !== 'all' && n.priority !== priorityFilter) return false
      if (channelFilter !== 'all' && !n.channels.includes(channelFilter)) return false
      return true
    }),
    [allNotifs, search, typeFilter, priorityFilter, channelFilter]
  )

  const unreadCount = allNotifs.filter((n) => !n.read).length
  const groups = groupByDate(filtered)

  const markRead = (id: string) => setReadState((p) => ({ ...p, [id]: true }))
  const markAllRead = () => setReadState((p) => {
    const next = { ...p }
    Object.keys(next).forEach((k) => (next[k] = true))
    return next
  })

  const stats = useMemo(() => {
    const today = allNotifs.filter((n) => new Date(n.timestamp) >= new Date(new Date().toDateString()))
    const total = today.length * 3
    return {
      total: today.length,
      push: today.filter((n) => n.channels.includes('push')).length,
      sms: today.filter((n) => n.channels.includes('sms')).length,
      whatsapp: today.filter((n) => n.channels.includes('whatsapp')).length,
      email: today.filter((n) => n.channels.includes('email')).length,
      voice: today.filter((n) => n.channels.includes('voice')).length,
      deliveryRate: 94,
      readRate: 72,
    }
  }, [allNotifs])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-4 md:p-6">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col xl:flex-row gap-6">
          <div className="flex-1 min-w-0">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <Bell className="w-6 h-6 text-white" />
                  </div>
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Notification Center</h1>
                  <p className="text-sm text-gray-400">{unreadCount} unread notifications</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowStats(!showStats)}
                  className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 text-sm transition-colors"
                >
                  Stats
                </button>
                <button
                  onClick={markAllRead}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 text-sm transition-colors"
                >
                  <CheckCheck className="w-4 h-4" />
                  Mark All Read
                </button>
              </div>
            </motion.div>

            {/* Filter Bar */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-4 mb-6"
            >
              <div className="flex flex-col lg:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search notifications..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
                  />
                </div>

                <div className="relative">
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value as NotificationType | 'all')}
                    className="appearance-none pl-4 pr-10 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500/50 cursor-pointer"
                  >
                    <option value="all">All Types</option>
                    <option value="overflow">Overflow</option>
                    <option value="pickup">Pickup</option>
                    <option value="route">Route</option>
                    <option value="traffic">Traffic</option>
                    <option value="weather">Weather</option>
                    <option value="emergency">Emergency</option>
                    <option value="system">System</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                <div className="relative">
                  <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value as Priority | 'all')}
                    className="appearance-none pl-4 pr-10 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500/50 cursor-pointer"
                  >
                    <option value="all">All Priority</option>
                    <option value="critical">Critical</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                <div className="flex items-center gap-1 bg-white/5 rounded-xl border border-white/10 px-2 py-1">
                  <button
                    onClick={() => setChannelFilter('all')}
                    className={cn('px-2 py-1.5 rounded-lg text-xs transition-colors', channelFilter === 'all' ? 'bg-blue-500/20 text-blue-400' : 'text-gray-400 hover:text-white')}
                  >
                    All
                  </button>
                  {channelList.map((ch) => {
                    const Icon = channelConfig[ch]
                    return (
                      <button
                        key={ch}
                        onClick={() => setChannelFilter(ch)}
                        className={cn('p-1.5 rounded-lg transition-colors', channelFilter === ch ? 'bg-blue-500/20 text-blue-400' : 'text-gray-400 hover:text-white')}
                        title={ch}
                      >
                        <Icon className="w-4 h-4" />
                      </button>
                    )
                  })}
                </div>

                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 text-sm transition-colors whitespace-nowrap">
                  <Trash2 className="w-4 h-4" />
                  Clear All
                </button>
              </div>
            </motion.div>

            {/* Notification List */}
            <div className="space-y-6">
              {groups.map((group, gi) => (
                <motion.div
                  key={group.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: gi * 0.1 + 0.15 }}
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3 px-1">{group.label}</h3>
                  <div className="space-y-2">
                    <AnimatePresence mode="popLayout">
                      {group.items.map((notif) => {
                        const cfg = typeConfig[notif.type]
                        const Icon = cfg.icon
                        const isExpanded = expandedId === notif.id
                        return (
                          <motion.div
                            key={notif.id}
                            layout
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className={cn(
                              'rounded-xl border border-white/10 backdrop-blur-xl transition-all cursor-pointer group',
                              cfg.border,
                              'border-l-4',
                              notif.read ? 'bg-white/[0.02]' : 'bg-white/[0.06]',
                              isExpanded && 'ring-1 ring-blue-500/30'
                            )}
                          >
                            <div className="p-4" onClick={() => { setExpandedId(isExpanded ? null : notif.id); markRead(notif.id); }}>
                              <div className="flex items-start gap-3">
                                <div className={cn('mt-0.5 w-10 h-10 rounded-xl flex items-center justify-center shrink-0', cfg.bg, cfg.pulse && 'animate-pulse')}>
                                  <Icon className={cn('w-5 h-5', cfg.color)} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    {!notif.read && <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />}
                                    <h4 className={cn('text-sm truncate', notif.read ? 'text-gray-300' : 'text-white font-semibold')}>
                                      {notif.title}
                                    </h4>
                                    <span className={cn('w-2 h-2 rounded-full shrink-0', priorityColors[notif.priority])} />
                                  </div>
                                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{notif.message}</p>
                                  <div className="flex items-center gap-3 mt-2">
                                    <span className="flex items-center gap-1 text-[11px] text-gray-500">
                                      <Clock className="w-3 h-3" />
                                      {formatTime(notif.timestamp)}
                                    </span>
                                    <div className="flex items-center gap-1">
                                      {notif.channels.map((ch) => {
                                        const ChIcon = channelConfig[ch]
                                        return (
                                          <span key={ch} className="text-gray-600">
                                            <ChIcon className="w-3 h-3" />
                                          </span>
                                        )
                                      })}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                  <button
                                    onClick={(e) => { e.stopPropagation(); setExpandedId(isExpanded ? null : notif.id) }}
                                    className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                                    title="View Details"
                                  >
                                    <BellRing className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={(e) => { e.stopPropagation(); markRead(notif.id) }}
                                    className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                                    title="Dismiss"
                                  >
                                    <Check className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Expanded Detail */}
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="px-4 pb-4 pt-0 ml-[52px]">
                                    <div className="rounded-xl bg-white/[0.03] border border-white/5 p-4 space-y-3">
                                      <p className="text-sm text-gray-300 leading-relaxed">{notif.message}</p>
                                      {notif.recommendation && (
                                        <div className="rounded-lg bg-blue-500/5 border border-blue-500/10 p-3">
                                          <div className="flex items-center gap-2 mb-1">
                                            <Flame className="w-3.5 h-3.5 text-blue-400" />
                                            <span className="text-xs font-semibold text-blue-400">AI Recommendation</span>
                                          </div>
                                          <p className="text-xs text-gray-400 leading-relaxed">{notif.recommendation}</p>
                                        </div>
                                      )}
                                      {notif.actions && (
                                        <div className="flex flex-wrap gap-2">
                                          {notif.actions.map((act) => (
                                            <button key={act} className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs hover:bg-blue-500/20 transition-colors">
                                              {act}
                                            </button>
                                          ))}
                                        </div>
                                      )}
                                      {notif.deliveryStatus && (
                                        <div className="flex flex-wrap gap-3 pt-1">
                                          {Object.entries(notif.deliveryStatus).filter(([, v]) => v).map(([ch]) => (
                                            <span key={ch} className="flex items-center gap-1 text-[11px] text-green-400">
                                              {ch.charAt(0).toUpperCase() + ch.slice(1)} ✓✓
                                            </span>
                                          ))}
                                          {Object.entries(notif.deliveryStatus).filter(([, v]) => !v).map(([ch]) => (
                                            <span key={ch} className="flex items-center gap-1 text-[11px] text-gray-600">
                                              {ch.charAt(0).toUpperCase() + ch.slice(1)} —
                                            </span>
                                          ))}
                                        </div>
                                      )}
                                      <div className="flex gap-2 pt-1">
                                        <button
                                          onClick={(e) => { e.stopPropagation(); markRead(notif.id) }}
                                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-xs hover:bg-green-500/20 transition-colors"
                                        >
                                          <Check className="w-3 h-3" />
                                          Mark as Read
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.div>
                        )
                      })}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-20">
                  <Bell className="w-12 h-12 text-gray-700 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">No notifications match your filters</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-full xl:w-80 shrink-0 space-y-6">
            {/* Stats Panel */}
            <AnimatePresence>
              {showStats && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5"
                >
                  <h3 className="text-sm font-semibold text-white mb-4">Today&apos;s Stats</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Total Sent', value: stats.total, icon: Bell, color: 'text-blue-400' },
                      { label: 'Push', value: stats.push, icon: Smartphone, color: 'text-green-400' },
                      { label: 'SMS', value: stats.sms, icon: MessageSquare, color: 'text-purple-400' },
                      { label: 'WhatsApp', value: stats.whatsapp, icon: Send, color: 'text-emerald-400' },
                      { label: 'Email', value: stats.email, icon: Mail, color: 'text-orange-400' },
                      { label: 'Voice', value: stats.voice, icon: Phone, color: 'text-red-400' },
                    ].map((s) => (
                      <div key={s.label} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <s.icon className={cn('w-4 h-4', s.color)} />
                          <span className="text-xs text-gray-400">{s.label}</span>
                        </div>
                        <span className="text-sm font-semibold text-white">{s.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/5 space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-xs text-gray-400">Delivery Rate</span>
                        <span className="text-xs text-green-400 font-medium">{stats.deliveryRate}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${stats.deliveryRate}%` }}
                          transition={{ delay: 0.5, duration: 0.8 }}
                          className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-400"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-xs text-gray-400">Read Rate</span>
                        <span className="text-xs text-blue-400 font-medium">{stats.readRate}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${stats.readRate}%` }}
                          transition={{ delay: 0.6, duration: 0.8 }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* AI Alert Templates */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5"
            >
              <h3 className="text-sm font-semibold text-white mb-4">AI Alert Templates</h3>
              <div className="space-y-2">
                {([
                  { label: 'Overflow Alert', type: 'overflow' as NotificationType, msg: 'Container at 95% capacity' },
                  { label: 'Pickup Completed', type: 'pickup' as NotificationType, msg: 'Route finished successfully' },
                  { label: 'Route Changed', type: 'route' as NotificationType, msg: 'New optimal path assigned' },
                  { label: 'Traffic Warning', type: 'traffic' as NotificationType, msg: 'Congestion on main route' },
                  { label: 'Weather Alert', type: 'weather' as NotificationType, msg: 'Severe conditions expected' },
                  { label: 'Emergency', type: 'emergency' as NotificationType, msg: 'Immediate action required' },
                ]).map((t) => {
                  const cfg = typeConfig[t.type]
                  const Icon = cfg.icon
                  return (
                    <div
                      key={t.label}
                      className={cn(
                        'flex items-center gap-3 p-2.5 rounded-xl border border-white/5 border-l-[3px]',
                        cfg.border,
                        cfg.bg,
                        cfg.pulse && 'animate-pulse'
                      )}
                    >
                      <Icon className={cn('w-4 h-4 shrink-0', cfg.color)} />
                      <div className="min-w-0">
                        <span className="text-xs font-medium text-white block truncate">{t.label}</span>
                        <span className="text-[11px] text-gray-500 block truncate">{t.msg}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>

            {/* Settings Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
            >
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="w-full flex items-center justify-between p-5"
              >
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-semibold text-white">Settings</span>
                </div>
                <ChevronDown className={cn('w-4 h-4 text-gray-400 transition-transform', showSettings && 'rotate-180')} />
              </button>
              <AnimatePresence>
                {showSettings && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 space-y-4">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider block mb-3">Channel Preferences</span>
                        <div className="space-y-2">
                          {channelList.map((ch) => {
                            const Icon = channelConfig[ch]
                            return (
                              <label key={ch} className="flex items-center justify-between cursor-pointer">
                                <div className="flex items-center gap-2">
                                  <Icon className="w-3.5 h-3.5 text-gray-400" />
                                  <span className="text-xs text-gray-300 capitalize">{ch}</span>
                                </div>
                                <button
                                  onClick={() => setSettings((p) => ({ ...p, [ch]: !p[ch as keyof typeof p] }))}
                                  className={cn(
                                    'w-9 h-5 rounded-full transition-colors relative',
                                    settings[ch as keyof typeof settings] ? 'bg-blue-500' : 'bg-white/10'
                                  )}
                                >
                                  <span
                                    className={cn(
                                      'absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform',
                                      settings[ch as keyof typeof settings] ? 'translate-x-4' : 'translate-x-0.5'
                                    )}
                                  />
                                </button>
                              </label>
                            )
                          })}
                        </div>
                      </div>
                      <div className="pt-2 border-t border-white/5">
                        <span className="text-xs text-gray-500 uppercase tracking-wider block mb-3">Quiet Hours</span>
                        <div className="flex items-center gap-2">
                          <input
                            type="time"
                            value={settings.quietHoursStart}
                            onChange={(e) => setSettings((p) => ({ ...p, quietHoursStart: e.target.value }))}
                            className="flex-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-blue-500/50"
                          />
                          <span className="text-gray-600 text-xs">to</span>
                          <input
                            type="time"
                            value={settings.quietHoursEnd}
                            onChange={(e) => setSettings((p) => ({ ...p, quietHoursEnd: e.target.value }))}
                            className="flex-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-blue-500/50"
                          />
                        </div>
                      </div>
                      <div className="pt-2 border-t border-white/5">
                        <span className="text-xs text-gray-500 uppercase tracking-wider block mb-3">Min Priority Threshold</span>
                        <div className="relative">
                          <select
                            value={settings.minPriority}
                            onChange={(e) => setSettings((p) => ({ ...p, minPriority: e.target.value as Priority }))}
                            className="w-full appearance-none pl-3 pr-10 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-blue-500/50 cursor-pointer"
                          >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="critical">Critical Only</option>
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
