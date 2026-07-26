'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Users, Car, FileText, Settings, Lock, Brain, Search, Plus, Edit, Trash2, Eye,
  Download, Filter, ChevronDown, Check, X, AlertTriangle, Activity, Zap, Globe, Cpu,
  Database, Key, Fingerprint, Smartphone, Mail, Clock, TrendingUp, BarChart3,
  RefreshCw, Calendar, Bell, Wifi, ShieldCheck, UserPlus, Ban, CheckCircle, Copy,
  ExternalLink, Target, Award, Layers, Box, Monitor, KeyRound, Scan, UserCheck,
  BookOpen, Gauge, Fuel, Wrench, MapPin, Tag, Send, MessageSquare, Image, Play, Pause,
  Grid, ChevronRight, ChevronLeft, User, Circle, Star, Package, HardDrive, Loader2,
  ArrowUp, ArrowDown, GitBranch, Code, Terminal, WifiOff, Flag
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  role: 'Citizen' | 'Driver' | 'Supervisor' | 'Admin' | 'Super Admin';
  municipality: string;
  status: 'Active' | 'Inactive' | 'Suspended';
  reports: number;
  avatar: string;
}

interface Vehicle {
  id: string;
  name: string;
  type: string;
  status: 'Active' | 'Maintenance' | 'Offline';
  driver: string;
  municipality: string;
  lastMaintenance: string;
}

interface Report {
  id: string;
  title: string;
  category: string;
  status: 'Pending' | 'In Progress' | 'Resolved' | 'Closed';
  reporter: string;
  date: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
}

interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  ip: string;
  status: 'Success' | 'Failed' | 'Warning';
}

interface AIModel {
  id: string;
  name: string;
  type: string;
  accuracy: number;
  status: 'Active' | 'Training' | 'Error';
  lastTrained?: string;
  queries?: string;
}

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState<string>('Users');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [selectedVehicles, setSelectedVehicles] = useState<string[]>([]);
  const [selectedReports, setSelectedReports] = useState<string[]>([]);

  // Mock Data
  const users: User[] = [
    { id: 'USR-001', name: 'Rajesh Kumar', role: 'Admin', municipality: 'Mumbai Central', status: 'Active', reports: 156, avatar: 'RK' },
    { id: 'USR-002', name: 'Priya Patel', role: 'Supervisor', municipality: 'Andheri East', status: 'Active', reports: 89, avatar: 'PP' },
    { id: 'USR-003', name: 'Amit Singh', role: 'Driver', municipality: 'Bandra', status: 'Active', reports: 34, avatar: 'AS' },
    { id: 'USR-004', name: 'Neha Gupta', role: 'Citizen', municipality: 'Juhu', status: 'Inactive', reports: 12, avatar: 'NG' },
    { id: 'USR-005', name: 'Vikram Reddy', role: 'Driver', municipality: 'Powai', status: 'Suspended', reports: 5, avatar: 'VR' },
    { id: 'USR-006', name: 'Anjali Desai', role: 'Supervisor', municipality: 'Dadar', status: 'Active', reports: 67, avatar: 'AD' },
    { id: 'USR-007', name: 'Suresh Menon', role: 'Super Admin', municipality: 'Thane', status: 'Active', reports: 234, avatar: 'SM' },
    { id: 'USR-008', name: 'Kavita Sharma', role: 'Citizen', municipality: 'Navi Mumbai', status: 'Active', reports: 23, avatar: 'KS' },
  ];

  const vehicles: Vehicle[] = [
    { id: 'VEH-001', name: 'Truck Alpha', type: 'Compactor', status: 'Active', driver: 'Amit Singh', municipality: 'Bandra', lastMaintenance: '2026-07-20' },
    { id: 'VEH-002', name: 'Van Beta', type: 'Collection Van', status: 'Maintenance', driver: 'Vikram Reddy', municipality: 'Powai', lastMaintenance: '2026-07-18' },
    { id: 'VEH-003', name: 'Truck Gamma', type: 'Compactor', status: 'Active', driver: 'Ravi Kumar', municipality: 'Andheri', lastMaintenance: '2026-07-15' },
    { id: 'VEH-004', name: 'Auto Delta', type: 'Auto Rickshaw', status: 'Active', driver: 'Sunil Patil', municipality: 'Dadar', lastMaintenance: '2026-07-22' },
    { id: 'VEH-005', name: 'Truck Epsilon', type: 'Tipper', status: 'Offline', driver: 'Unassigned', municipality: 'Thane', lastMaintenance: '2026-07-10' },
  ];

  const reports: Report[] = [
    { id: 'RPT-001', title: 'Overflowing bin near Station', category: 'Waste Overflow', status: 'Pending', reporter: 'Rajesh Kumar', date: '2026-07-24', priority: 'High' },
    { id: 'RPT-002', title: 'Missed collection in Sector 5', category: 'Missed Collection', status: 'In Progress', reporter: 'Priya Patel', date: '2026-07-23', priority: 'Medium' },
    { id: 'RPT-003', title: 'Illegal dumping near park', category: 'Illegal Dumping', status: 'Resolved', reporter: 'Neha Gupta', date: '2026-07-22', priority: 'Critical' },
    { id: 'RPT-004', title: 'Broken recycling bin', category: 'Equipment Damage', status: 'Pending', reporter: 'Kavita Sharma', date: '2026-07-21', priority: 'Low' },
    { id: 'RPT-005', title: 'Hazardous waste spill', category: 'Hazardous', status: 'Closed', reporter: 'Amit Singh', date: '2026-07-20', priority: 'Critical' },
  ];

  const auditLogs: AuditLog[] = [
    { id: 'LOG-001', timestamp: '2026-07-24 14:32:15', user: 'Rajesh Kumar', action: 'Login Success', ip: '192.168.1.100', status: 'Success' },
    { id: 'LOG-002', timestamp: '2026-07-24 14:28:45', user: 'Unknown', action: 'Failed Login Attempt', ip: '45.33.22.11', status: 'Failed' },
    { id: 'LOG-003', timestamp: '2026-07-24 14:15:30', user: 'Priya Patel', action: 'Report Updated', ip: '192.168.1.105', status: 'Success' },
    { id: 'LOG-004', timestamp: '2026-07-24 13:58:20', user: 'System', action: 'Backup Completed', ip: '127.0.0.1', status: 'Success' },
    { id: 'LOG-005', timestamp: '2026-07-24 13:45:10', user: 'Vikram Reddy', action: 'Profile Update', ip: '192.168.1.110', status: 'Warning' },
  ];

  const aiModels: AIModel[] = [
    { id: 'MOD-001', name: 'YOLOv11', type: 'Waste Detection', accuracy: 94.2, status: 'Active', lastTrained: '3 days ago' },
    { id: 'MOD-002', name: 'TensorFlow', type: 'Category Classification', accuracy: 91.8, status: 'Active', lastTrained: '5 days ago' },
    { id: 'MOD-003', name: 'GPT-4', type: 'EcoBot Assistant', accuracy: 0, status: 'Active', queries: '12.5K' },
    { id: 'MOD-004', name: 'Custom ML', type: 'Route Optimization', accuracy: 89.3, status: 'Training', lastTrained: '1 hour ago' },
  ];

  const tabs = ['Users', 'Vehicles', 'Reports', 'Settings', 'Security', 'AI Models'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Inactive': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'Suspended': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Maintenance': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Offline': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'In Progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Resolved': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Closed': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'Training': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Success': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Failed': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Warning': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Low': return 'bg-blue-500/20 text-blue-400';
      case 'Medium': return 'bg-yellow-500/20 text-yellow-400';
      case 'High': return 'bg-orange-500/20 text-orange-400';
      case 'Critical': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Super Admin': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Admin': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Supervisor': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Driver': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Citizen': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const toggleVehicleSelection = (vehicleId: string) => {
    setSelectedVehicles(prev => 
      prev.includes(vehicleId) 
        ? prev.filter(id => id !== vehicleId)
        : [...prev, vehicleId]
    );
  };

  const toggleReportSelection = (reportId: string) => {
    setSelectedReports(prev => 
      prev.includes(reportId) 
        ? prev.filter(id => id !== reportId)
        : [...prev, reportId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 border-b border-gray-700/50"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-500/20 rounded-xl border border-green-500/30">
              <Shield className="w-8 h-8 text-green-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Admin Panel</h1>
              <p className="text-gray-400 text-sm">EcoRoute AI Management Console</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-purple-500/20 rounded-lg border border-purple-500/30 text-purple-400 text-sm font-medium">
              Super Admin
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-lg border border-green-500/30">
              <ShieldCheck className="w-4 h-4 text-green-400" />
              <span className="text-green-400 text-sm font-medium">Security Level: Maximum</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Tab Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-2 mb-6 overflow-x-auto pb-2"
        >
          {tabs.map((tab) => {
            const icons: Record<string, React.ReactNode> = {
              Users: <Users className="w-4 h-4" />,
              Vehicles: <Car className="w-4 h-4" />,
              Reports: <FileText className="w-4 h-4" />,
              Settings: <Settings className="w-4 h-4" />,
              Security: <Lock className="w-4 h-4" />,
              'AI Models': <Brain className="w-4 h-4" />,
            };
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30 shadow-lg shadow-green-500/20'
                    : 'bg-gray-800/50 text-gray-400 border border-gray-700/50 hover:bg-gray-700/50 hover:text-white'
                }`}
              >
                {icons[tab]}
                {tab}
              </button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Users Tab */}
            {activeTab === 'Users' && (
              <div className="space-y-6">
                {/* User Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50 backdrop-blur-xl"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Total Users</p>
                        <p className="text-3xl font-bold text-white mt-1">1,247</p>
                      </div>
                      <div className="p-3 bg-blue-500/20 rounded-xl">
                        <Users className="w-6 h-6 text-blue-400" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm">
                      <ArrowUp className="w-4 h-4 text-green-400" />
                      <span className="text-green-400">+12%</span>
                      <span className="text-gray-500">from last month</span>
                    </div>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50 backdrop-blur-xl"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Active Users</p>
                        <p className="text-3xl font-bold text-green-400 mt-1">1,089</p>
                      </div>
                      <div className="p-3 bg-green-500/20 rounded-xl">
                        <UserCheck className="w-6 h-6 text-green-400" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm">
                      <span className="text-green-400">87.3%</span>
                      <span className="text-gray-500">of total users</span>
                    </div>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50 backdrop-blur-xl"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Pending Approval</p>
                        <p className="text-3xl font-bold text-yellow-400 mt-1">89</p>
                      </div>
                      <div className="p-3 bg-yellow-500/20 rounded-xl">
                        <Clock className="w-6 h-6 text-yellow-400" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm">
                      <span className="text-yellow-400">7.1%</span>
                      <span className="text-gray-500">requires action</span>
                    </div>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50 backdrop-blur-xl"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Suspended</p>
                        <p className="text-3xl font-bold text-red-400 mt-1">23</p>
                      </div>
                      <div className="p-3 bg-red-500/20 rounded-xl">
                        <Ban className="w-6 h-6 text-red-400" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm">
                      <span className="text-red-400">1.8%</span>
                      <span className="text-gray-500">of total users</span>
                    </div>
                  </motion.div>
                </div>

                {/* Search and Actions */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:w-80">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search users..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20"
                      />
                    </div>
                    <button className="p-3 bg-gray-800/50 border border-gray-700/50 rounded-xl hover:bg-gray-700/50 transition-colors">
                      <Filter className="w-5 h-5 text-gray-400" />
                    </button>
                  </div>
                  <button className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 rounded-xl font-medium transition-colors">
                    <UserPlus className="w-5 h-5" />
                    Add User
                  </button>
                </div>

                {/* Users Table */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden backdrop-blur-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-700/50">
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            <input
                              type="checkbox"
                              className="w-4 h-4 rounded border-gray-600 text-green-500 focus:ring-green-500 bg-gray-700"
                            />
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">User</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Role</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Municipality</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Status</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Reports</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user) => (
                          <motion.tr 
                            key={user.id}
                            whileHover={{ backgroundColor: 'rgba(75, 85, 99, 0.2)' }}
                            className="border-b border-gray-700/30 transition-colors"
                          >
                            <td className="px-6 py-4">
                              <input
                                type="checkbox"
                                checked={selectedUsers.includes(user.id)}
                                onChange={() => toggleUserSelection(user.id)}
                                className="w-4 h-4 rounded border-gray-600 text-green-500 focus:ring-green-500 bg-gray-700"
                              />
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-semibold text-sm">
                                  {user.avatar}
                                </div>
                                <div>
                                  <p className="font-medium text-white">{user.name}</p>
                                  <p className="text-sm text-gray-500">{user.id}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getRoleColor(user.role)}`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-gray-300">{user.municipality}</td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(user.status)}`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-gray-300">{user.reports}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <button className="p-2 bg-blue-500/20 rounded-lg hover:bg-blue-500/30 transition-colors">
                                  <Eye className="w-4 h-4 text-blue-400" />
                                </button>
                                <button className="p-2 bg-green-500/20 rounded-lg hover:bg-green-500/30 transition-colors">
                                  <Edit className="w-4 h-4 text-green-400" />
                                </button>
                                <button className="p-2 bg-yellow-500/20 rounded-lg hover:bg-yellow-500/30 transition-colors">
                                  <Ban className="w-4 h-4 text-yellow-400" />
                                </button>
                                <button className="p-2 bg-red-500/20 rounded-lg hover:bg-red-500/30 transition-colors">
                                  <Trash2 className="w-4 h-4 text-red-400" />
                                </button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Vehicles Tab */}
            {activeTab === 'Vehicles' && (
              <div className="space-y-6">
                {/* Fleet Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold">Fleet Administration</h2>
                    <p className="text-gray-400 text-sm">Manage your waste collection vehicles</p>
                  </div>
                  <div className="flex items-center gap-4">
                    {selectedVehicles.length > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-400">{selectedVehicles.length} selected</span>
                        <button className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-lg hover:bg-yellow-500/30 transition-colors text-sm">
                          Bulk Actions
                        </button>
                      </div>
                    )}
                    <button className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 rounded-xl font-medium transition-colors">
                      <Plus className="w-5 h-5" />
                      Add Vehicle
                    </button>
                  </div>
                </div>

                {/* Vehicle Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Total Fleet</p>
                        <p className="text-3xl font-bold text-white mt-1">48</p>
                      </div>
                      <Car className="w-8 h-8 text-blue-400" />
                    </div>
                  </div>
                  <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Active</p>
                        <p className="text-3xl font-bold text-green-400 mt-1">42</p>
                      </div>
                      <CheckCircle className="w-8 h-8 text-green-400" />
                    </div>
                  </div>
                  <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">In Maintenance</p>
                        <p className="text-3xl font-bold text-yellow-400 mt-1">5</p>
                      </div>
                      <Wrench className="w-8 h-8 text-yellow-400" />
                    </div>
                  </div>
                  <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Offline</p>
                        <p className="text-3xl font-bold text-red-400 mt-1">1</p>
                      </div>
                      <WifiOff className="w-8 h-8 text-red-400" />
                    </div>
                  </div>
                </div>

                {/* Vehicles Table */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-700/50">
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                          <input type="checkbox" className="w-4 h-4 rounded border-gray-600 text-green-500 focus:ring-green-500 bg-gray-700" />
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Vehicle ID</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Name</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Type</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Driver</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Municipality</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Last Maintenance</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vehicles.map((vehicle) => (
                        <motion.tr 
                          key={vehicle.id}
                          whileHover={{ backgroundColor: 'rgba(75, 85, 99, 0.2)' }}
                          className="border-b border-gray-700/30 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <input
                              type="checkbox"
                              checked={selectedVehicles.includes(vehicle.id)}
                              onChange={() => toggleVehicleSelection(vehicle.id)}
                              className="w-4 h-4 rounded border-gray-600 text-green-500 focus:ring-green-500 bg-gray-700"
                            />
                          </td>
                          <td className="px-6 py-4 font-mono text-sm text-gray-300">{vehicle.id}</td>
                          <td className="px-6 py-4 font-medium text-white">{vehicle.name}</td>
                          <td className="px-6 py-4 text-gray-300">{vehicle.type}</td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(vehicle.status)}`}>
                              {vehicle.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-300">{vehicle.driver}</td>
                          <td className="px-6 py-4 text-gray-300">{vehicle.municipality}</td>
                          <td className="px-6 py-4 text-gray-300">{vehicle.lastMaintenance}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button className="p-2 bg-blue-500/20 rounded-lg hover:bg-blue-500/30 transition-colors">
                                <Eye className="w-4 h-4 text-blue-400" />
                              </button>
                              <button className="p-2 bg-green-500/20 rounded-lg hover:bg-green-500/30 transition-colors">
                                <Edit className="w-4 h-4 text-green-400" />
                              </button>
                              <button className="p-2 bg-yellow-500/20 rounded-lg hover:bg-yellow-500/30 transition-colors">
                                <Wrench className="w-4 h-4 text-yellow-400" />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Maintenance Calendar */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-green-400" />
                    Maintenance Schedule
                  </h3>
                  <div className="grid grid-cols-7 gap-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                      <div key={day} className="text-center text-sm text-gray-400 font-medium py-2">
                        {day}
                      </div>
                    ))}
                    {Array.from({ length: 35 }, (_, i) => {
                      const day = i - 2;
                      const hasMaintenance = [5, 12, 19, 26].includes(day);
                      return (
                        <div 
                          key={i}
                          className={`p-3 rounded-lg text-center text-sm ${
                            day < 1 || day > 31 
                              ? 'text-gray-600' 
                              : hasMaintenance 
                                ? 'bg-yellow-500/20 border border-yellow-500/30 text-yellow-400' 
                                : 'bg-gray-700/30 text-gray-300 hover:bg-gray-700/50'
                          }`}
                        >
                          {day > 0 && day <= 31 ? day : ''}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Reports Tab */}
            {activeTab === 'Reports' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold">Report Management</h2>
                    <p className="text-gray-400 text-sm">Manage and resolve waste management reports</p>
                  </div>
                  <div className="flex items-center gap-4">
                    {selectedReports.length > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-400">{selectedReports.length} selected</span>
                        <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors text-sm">
                          Bulk Resolve
                        </button>
                      </div>
                    )}
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-700/50 text-gray-300 rounded-xl hover:bg-gray-700 transition-colors">
                      <Download className="w-4 h-4" />
                      Export CSV
                    </button>
                  </div>
                </div>

                {/* Report Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Total Reports</p>
                        <p className="text-3xl font-bold text-white mt-1">3,847</p>
                      </div>
                      <FileText className="w-8 h-8 text-blue-400" />
                    </div>
                  </div>
                  <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Pending</p>
                        <p className="text-3xl font-bold text-yellow-400 mt-1">234</p>
                      </div>
                      <Clock className="w-8 h-8 text-yellow-400" />
                    </div>
                  </div>
                  <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">In Progress</p>
                        <p className="text-3xl font-bold text-blue-400 mt-1">156</p>
                      </div>
                      <Activity className="w-8 h-8 text-blue-400" />
                    </div>
                  </div>
                  <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Resolved Today</p>
                        <p className="text-3xl font-bold text-green-400 mt-1">47</p>
                      </div>
                      <CheckCircle className="w-8 h-8 text-green-400" />
                    </div>
                  </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-4">
                  <select className="px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-green-500/50">
                    <option>All Categories</option>
                    <option>Waste Overflow</option>
                    <option>Missed Collection</option>
                    <option>Illegal Dumping</option>
                    <option>Equipment Damage</option>
                    <option>Hazardous</option>
                  </select>
                  <select className="px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-green-500/50">
                    <option>All Status</option>
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                    <option>Closed</option>
                  </select>
                  <select className="px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:border-green-500/50">
                    <option>All Priority</option>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </div>

                {/* Reports Table */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-700/50">
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                          <input type="checkbox" className="w-4 h-4 rounded border-gray-600 text-green-500 focus:ring-green-500 bg-gray-700" />
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">ID</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Title</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Category</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Reporter</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Date</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Priority</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reports.map((report) => (
                        <motion.tr 
                          key={report.id}
                          whileHover={{ backgroundColor: 'rgba(75, 85, 99, 0.2)' }}
                          className="border-b border-gray-700/30 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <input
                              type="checkbox"
                              checked={selectedReports.includes(report.id)}
                              onChange={() => toggleReportSelection(report.id)}
                              className="w-4 h-4 rounded border-gray-600 text-green-500 focus:ring-green-500 bg-gray-700"
                            />
                          </td>
                          <td className="px-6 py-4 font-mono text-sm text-gray-300">{report.id}</td>
                          <td className="px-6 py-4 font-medium text-white">{report.title}</td>
                          <td className="px-6 py-4 text-gray-300">{report.category}</td>
                          <td className="px-6 py-4">
                            <select className={`px-3 py-1 rounded-lg text-xs font-medium border ${getStatusColor(report.status)} bg-transparent`}>
                              <option>{report.status}</option>
                              <option>Pending</option>
                              <option>In Progress</option>
                              <option>Resolved</option>
                              <option>Closed</option>
                            </select>
                          </td>
                          <td className="px-6 py-4 text-gray-300">{report.reporter}</td>
                          <td className="px-6 py-4 text-gray-300">{report.date}</td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(report.priority)}`}>
                              {report.priority}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button className="p-2 bg-blue-500/20 rounded-lg hover:bg-blue-500/30 transition-colors">
                                <Eye className="w-4 h-4 text-blue-400" />
                              </button>
                              <button className="p-2 bg-green-500/20 rounded-lg hover:bg-green-500/30 transition-colors">
                                <CheckCircle className="w-4 h-4 text-green-400" />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'Settings' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold">System Settings</h2>
                  <p className="text-gray-400 text-sm">Configure your EcoRoute AI system</p>
                </div>

                {/* Municipality Settings */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-green-400" />
                    Municipality Settings
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Organization Name</label>
                      <input
                        type="text"
                        defaultValue="Municipal Corporation of Greater Mumbai"
                        className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Contact Email</label>
                      <input
                        type="email"
                        defaultValue="admin@mumbai.gov.in"
                        className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Contact Phone</label>
                      <input
                        type="tel"
                        defaultValue="+91 22 2266 0000"
                        className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Logo</label>
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gray-700 rounded-xl flex items-center justify-center">
                          <Image className="w-8 h-8 text-gray-500" />
                        </div>
                        <button className="px-4 py-2 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white hover:bg-gray-700 transition-colors">
                          Upload Logo
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Working Hours Start</label>
                      <input
                        type="time"
                        defaultValue="06:00"
                        className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Working Hours End</label>
                      <input
                        type="time"
                        defaultValue="22:00"
                        className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Waste Categories */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <Package className="w-5 h-5 text-green-400" />
                    Waste Categories Configuration
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['Wet Waste', 'Dry Waste', 'Hazardous', 'E-Waste', 'Medical', 'Construction', 'Green Waste', 'Other'].map((category) => (
                      <div key={category} className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                        <span className="text-gray-300">{category}</span>
                        <button className="text-gray-500 hover:text-red-400 transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-600 rounded-xl text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-colors">
                      <Plus className="w-5 h-5" />
                      Add Category
                    </button>
                  </div>
                </div>

                {/* Priority Rules */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-green-400" />
                    Priority Rules
                  </h3>
                  <div className="space-y-4">
                    {[
                      { level: 'Critical', color: 'red', description: 'Hazardous waste, medical waste, immediate health risk' },
                      { level: 'High', color: 'orange', description: 'Overflowing bins, illegal dumping, blocked collection points' },
                      { level: 'Medium', color: 'yellow', description: 'Missed collection, minor equipment issues' },
                      { level: 'Low', color: 'blue', description: 'General inquiries, suggestions, non-urgent requests' },
                    ].map((rule) => (
                      <div key={rule.level} className="flex items-center gap-4 p-4 bg-gray-700/30 rounded-xl">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium bg-${rule.color}-500/20 text-${rule.color}-400 border border-${rule.color}-500/30`}>
                          {rule.level}
                        </span>
                        <span className="text-gray-300 flex-1">{rule.description}</span>
                        <input
                          type="number"
                          defaultValue={rule.level === 'Critical' ? 1 : rule.level === 'High' ? 4 : rule.level === 'Medium' ? 24 : 72}
                          className="w-20 px-3 py-2 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white text-center focus:outline-none focus:border-green-500/50"
                        />
                        <span className="text-gray-500 text-sm">hours SLA</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notification Settings */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <Bell className="w-5 h-5 text-green-400" />
                    Notification Settings
                  </h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Email Notifications', description: 'Receive email alerts for critical events', enabled: true },
                      { label: 'SMS Alerts', description: 'Send SMS for urgent reports', enabled: true },
                      { label: 'Push Notifications', description: 'Browser push notifications', enabled: false },
                      { label: 'Daily Summary Reports', description: 'Automated daily digest emails', enabled: true },
                      { label: 'Weekly Analytics', description: 'Weekly performance reports', enabled: true },
                    ].map((setting) => (
                      <div key={setting.label} className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                        <div>
                          <p className="font-medium text-white">{setting.label}</p>
                          <p className="text-sm text-gray-400">{setting.description}</p>
                        </div>
                        <button className={`w-12 h-6 rounded-full transition-colors ${setting.enabled ? 'bg-green-500' : 'bg-gray-600'}`}>
                          <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${setting.enabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* API Configuration */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <Key className="w-5 h-5 text-green-400" />
                    API Configuration
                  </h3>
                  <div className="space-y-4">
                    {[
                      { name: 'Google Maps API', key: 'AIzaSy...hidden', enabled: true },
                      { name: 'OpenAI API', key: 'sk-...hidden', enabled: true },
                      { name: 'Firebase API', key: 'AIzaSy...hidden', enabled: true },
                      { name: 'Twilio API', key: 'AC...hidden', enabled: true },
                      { name: 'Weather API', key: 'a1b2...hidden', enabled: true },
                    ].map((api) => (
                      <div key={api.name} className="flex items-center gap-4 p-4 bg-gray-700/30 rounded-xl">
                        <div className="flex-1">
                          <p className="font-medium text-white">{api.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <code className="text-sm text-gray-400 bg-gray-800 px-2 py-1 rounded">{api.key}</code>
                            <button className="text-gray-500 hover:text-white transition-colors">
                              <Copy className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <button className={`w-12 h-6 rounded-full transition-colors ${api.enabled ? 'bg-green-500' : 'bg-gray-600'}`}>
                          <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${api.enabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'Security' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Shield className="w-6 h-6 text-green-400" />
                    Security Center
                  </h2>
                  <p className="text-gray-400 text-sm">Manage authentication and access controls</p>
                </div>

                {/* Login Methods */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-lg font-semibold mb-6">Authentication Methods</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { name: 'Face Login', icon: Scan, description: 'AI-powered facial recognition', enabled: true },
                      { name: 'Fingerprint', icon: Fingerprint, description: 'Biometric fingerprint authentication', enabled: true },
                      { name: 'OTP Verification', icon: Smartphone, description: 'One-time password via SMS/Email', enabled: true },
                      { name: 'Aadhaar Auth', icon: Key, description: 'Aadhaar-based identity verification', enabled: false },
                    ].map((method) => (
                      <div key={method.name} className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-green-500/20 rounded-xl">
                            <method.icon className="w-6 h-6 text-green-400" />
                          </div>
                          <div>
                            <p className="font-medium text-white">{method.name}</p>
                            <p className="text-sm text-gray-400">{method.description}</p>
                          </div>
                        </div>
                        <button className={`w-12 h-6 rounded-full transition-colors ${method.enabled ? 'bg-green-500' : 'bg-gray-600'}`}>
                          <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${method.enabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Role-Based Access Control */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-lg font-semibold mb-6">Role-Based Access Control</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-700/50">
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-400">Module</th>
                          <th className="px-4 py-3 text-center text-sm font-semibold text-gray-400">Admin</th>
                          <th className="px-4 py-3 text-center text-sm font-semibold text-gray-400">Supervisor</th>
                          <th className="px-4 py-3 text-center text-sm font-semibold text-gray-400">Driver</th>
                          <th className="px-4 py-3 text-center text-sm font-semibold text-gray-400">Citizen</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { module: 'Dashboard', admin: true, supervisor: true, driver: true, citizen: true },
                          { module: 'Reports', admin: true, supervisor: true, driver: true, citizen: true },
                          { module: 'Users', admin: true, supervisor: true, driver: false, citizen: false },
                          { module: 'Vehicles', admin: true, supervisor: true, driver: true, citizen: false },
                          { module: 'Settings', admin: true, supervisor: false, driver: false, citizen: false },
                          { module: 'Security', admin: true, supervisor: false, driver: false, citizen: false },
                          { module: 'AI Models', admin: true, supervisor: false, driver: false, citizen: false },
                          { module: 'Analytics', admin: true, supervisor: true, driver: false, citizen: false },
                          { module: 'Maps & Routes', admin: true, supervisor: true, driver: true, citizen: true },
                          { module: 'Notifications', admin: true, supervisor: true, driver: true, citizen: true },
                        ].map((row) => (
                          <tr key={row.module} className="border-b border-gray-700/30">
                            <td className="px-4 py-3 font-medium text-white">{row.module}</td>
                            <td className="px-4 py-3 text-center">
                              <div className={`w-5 h-5 mx-auto rounded flex items-center justify-center ${row.admin ? 'bg-green-500' : 'bg-gray-700'}`}>
                                {row.admin && <Check className="w-3 h-3 text-white" />}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <div className={`w-5 h-5 mx-auto rounded flex items-center justify-center ${row.supervisor ? 'bg-green-500' : 'bg-gray-700'}`}>
                                {row.supervisor && <Check className="w-3 h-3 text-white" />}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <div className={`w-5 h-5 mx-auto rounded flex items-center justify-center ${row.driver ? 'bg-green-500' : 'bg-gray-700'}`}>
                                {row.driver && <Check className="w-3 h-3 text-white" />}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <div className={`w-5 h-5 mx-auto rounded flex items-center justify-center ${row.citizen ? 'bg-green-500' : 'bg-gray-700'}`}>
                                {row.citizen && <Check className="w-3 h-3 text-white" />}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Audit Log */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-green-400" />
                    Audit Log
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-700/50">
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-400">Timestamp</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-400">User</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-400">Action</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-400">IP Address</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-400">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditLogs.map((log) => (
                          <tr key={log.id} className="border-b border-gray-700/30">
                            <td className="px-4 py-3 text-sm text-gray-300 font-mono">{log.timestamp}</td>
                            <td className="px-4 py-3 text-white">{log.user}</td>
                            <td className="px-4 py-3 text-gray-300">{log.action}</td>
                            <td className="px-4 py-3 text-sm text-gray-400 font-mono">{log.ip}</td>
                            <td className="px-4 py-3">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(log.status)}`}>
                                {log.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Activity Monitoring */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Activity className="w-5 h-5 text-green-400" />
                      Activity Monitoring
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                          <span className="text-gray-300">Active Sessions</span>
                        </div>
                        <span className="text-2xl font-bold text-green-400">247</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                        <div className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-blue-400" />
                          <span className="text-gray-300">Recent Logins (1h)</span>
                        </div>
                        <span className="text-2xl font-bold text-blue-400">89</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="w-4 h-4 text-yellow-400" />
                          <span className="text-gray-300">Failed Attempts (24h)</span>
                        </div>
                        <span className="text-2xl font-bold text-yellow-400">12</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Brain className="w-5 h-5 text-purple-400" />
                      AI Fraud Detection
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                        <div className="flex items-center gap-3">
                          <Flag className="w-4 h-4 text-red-400" />
                          <span className="text-gray-300">Flagged Activities</span>
                        </div>
                        <span className="text-2xl font-bold text-red-400">23</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                        <div className="flex items-center gap-3">
                          <Gauge className="w-4 h-4 text-yellow-400" />
                          <span className="text-gray-300">Risk Score</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div className="w-1/3 h-full bg-gradient-to-r from-green-500 to-yellow-500 rounded-full" />
                          </div>
                          <span className="text-lg font-bold text-yellow-400">34%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                        <div className="flex items-center gap-3">
                          <ShieldCheck className="w-4 h-4 text-green-400" />
                          <span className="text-gray-300">Encrypted Connections</span>
                        </div>
                        <span className="text-sm text-green-400 font-medium flex items-center gap-2">
                          <Lock className="w-4 h-4" />
                          AES-256 Active
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* AI Models Tab */}
            {activeTab === 'AI Models' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Brain className="w-6 h-6 text-purple-400" />
                    AI Models Management
                  </h2>
                  <p className="text-gray-400 text-sm">Monitor and manage machine learning models</p>
                </div>

                {/* Model Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {aiModels.map((model) => (
                    <motion.div 
                      key={model.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6 backdrop-blur-xl"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-3 rounded-xl ${model.name === 'YOLOv11' ? 'bg-orange-500/20' : model.name === 'TensorFlow' ? 'bg-blue-500/20' : model.name === 'GPT-4' ? 'bg-purple-500/20' : 'bg-green-500/20'}`}>
                            {model.name === 'YOLOv11' && <Target className="w-6 h-6 text-orange-400" />}
                            {model.name === 'TensorFlow' && <Layers className="w-6 h-6 text-blue-400" />}
                            {model.name === 'GPT-4' && <MessageSquare className="w-6 h-6 text-purple-400" />}
                            {model.name === 'Custom ML' && <GitBranch className="w-6 h-6 text-green-400" />}
                          </div>
                          <div>
                            <h3 className="font-semibold text-white">{model.name}</h3>
                            <p className="text-sm text-gray-400">{model.type}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(model.status)}`}>
                          {model.status}
                        </span>
                      </div>

                      <div className="space-y-3 mb-6">
                        {model.accuracy > 0 && (
                          <div className="flex items-center justify-between">
                            <span className="text-gray-400 text-sm">Accuracy</span>
                            <div className="flex items-center gap-2">
                              <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${model.accuracy >= 90 ? 'bg-green-500' : model.accuracy >= 80 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                  style={{ width: `${model.accuracy}%` }}
                                />
                              </div>
                              <span className="text-sm font-medium text-white">{model.accuracy}%</span>
                            </div>
                          </div>
                        )}
                        {model.queries && (
                          <div className="flex items-center justify-between">
                            <span className="text-gray-400 text-sm">Total Queries</span>
                            <span className="text-sm font-medium text-white">{model.queries}</span>
                          </div>
                        )}
                        {model.lastTrained && (
                          <div className="flex items-center justify-between">
                            <span className="text-gray-400 text-sm">Last Trained</span>
                            <span className="text-sm text-gray-300">{model.lastTrained}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <button className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-medium transition-colors ${
                          model.status === 'Training' 
                            ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' 
                            : 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30'
                        }`}>
                          {model.status === 'Training' ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Training...
                            </>
                          ) : (
                            <>
                              <RefreshCw className="w-4 h-4" />
                              Retrain Model
                            </>
                          )}
                        </button>
                        <button className="px-4 py-2 bg-gray-700/50 text-gray-300 rounded-xl hover:bg-gray-700 transition-colors">
                          <BarChart3 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Training History */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-green-400" />
                    Training History
                  </h3>
                  <div className="space-y-4">
                    {[
                      { model: 'YOLOv11', date: '2026-07-21', duration: '4h 32m', accuracy: '94.2%', status: 'Completed' },
                      { model: 'TensorFlow', date: '2026-07-19', duration: '2h 15m', accuracy: '91.8%', status: 'Completed' },
                      { model: 'Custom ML', date: '2026-07-24', duration: '1h 45m', accuracy: '89.3%', status: 'In Progress' },
                      { model: 'YOLOv11', date: '2026-07-14', duration: '5h 10m', accuracy: '93.8%', status: 'Completed' },
                    ].map((entry, index) => (
                      <div key={index} className="flex items-center gap-4 p-4 bg-gray-700/30 rounded-xl">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                          <Code className="w-5 h-5 text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-white">{entry.model}</p>
                          <p className="text-sm text-gray-400">{entry.date} • Duration: {entry.duration}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-white">Accuracy: {entry.accuracy}</p>
                          <span className={`text-xs ${entry.status === 'Completed' ? 'text-green-400' : 'text-yellow-400'}`}>
                            {entry.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Model Performance */}
                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    Performance Metrics
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 bg-gray-700/30 rounded-xl text-center">
                      <p className="text-3xl font-bold text-green-400">99.8%</p>
                      <p className="text-sm text-gray-400 mt-1">System Uptime</p>
                    </div>
                    <div className="p-4 bg-gray-700/30 rounded-xl text-center">
                      <p className="text-3xl font-bold text-blue-400">45ms</p>
                      <p className="text-sm text-gray-400 mt-1">Avg Response Time</p>
                    </div>
                    <div className="p-4 bg-gray-700/30 rounded-xl text-center">
                      <p className="text-3xl font-bold text-purple-400">1.2M</p>
                      <p className="text-sm text-gray-400 mt-1">Predictions Today</p>
                    </div>
                    <div className="p-4 bg-gray-700/30 rounded-xl text-center">
                      <p className="text-3xl font-bold text-yellow-400">87.5%</p>
                      <p className="text-sm text-gray-400 mt-1">Resource Usage</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminPanel;
