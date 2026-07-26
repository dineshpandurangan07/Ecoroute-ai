import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

export function formatCurrency(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

export function timeAgo(date: string): string {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: 'text-yellow-400 bg-yellow-400/10',
    assigned: 'text-blue-400 bg-blue-400/10',
    in_progress: 'text-purple-400 bg-purple-400/10',
    collected: 'text-green-400 bg-green-400/10',
    resolved: 'text-green-400 bg-green-400/10',
    active: 'text-green-400 bg-green-400/10',
    idle: 'text-yellow-400 bg-yellow-400/10',
    maintenance: 'text-red-400 bg-red-400/10',
    charging: 'text-blue-400 bg-blue-400/10',
  };
  return colors[status] || 'text-gray-400 bg-gray-400/10';
}

export function getSeverityColor(severity: string): string {
  const colors: Record<string, string> = {
    low: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    high: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
    critical: 'text-red-400 bg-red-400/10 border-red-400/20',
  };
  return colors[severity] || 'text-gray-400 bg-gray-400/10';
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    organic: '🥬', plastic: '♻️', hazardous: '☢️', medical: '🏥',
    ewaste: '💻', construction: '🏗️', mixed: '🗑️',
  };
  return icons[category] || '🗑️';
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    organic: 'Organic Waste', plastic: 'Plastic Waste', hazardous: 'Hazardous',
    medical: 'Medical Waste', ewaste: 'E-Waste', construction: 'Construction', mixed: 'Mixed Waste',
  };
  return labels[category] || category;
}

export function generateRouteSVG(): string {
  return `M10,80 Q52,10 95,80 T180,80`;
}

export function calculateEfficiency(collected: number, target: number): number {
  return Math.round((collected / target) * 100);
}

export function getRiskColor(risk: string): string {
  const colors: Record<string, string> = {
    low: '#10b981', medium: '#f59e0b', high: '#f97316', critical: '#ef4444',
  };
  return colors[risk] || '#6b7280';
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}
