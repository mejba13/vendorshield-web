'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Building2,
  AlertTriangle,
  ClipboardCheck,
  Shield,
  TrendingDown,
  TrendingUp,
  Activity,
  Zap,
  Eye,
  ArrowUpRight,
  Layers,
  Radar,
  ShieldCheck,
  CircleAlert,
  ChevronRight,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  mockDashboardStats,
  mockRiskTrends,
  mockMonitoringEvents,
  mockVendors,
} from '@/lib/mock-data';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { AnimatedCounter } from '@/components/dashboard/animated-counter';
import { ThreatFeed } from '@/components/dashboard/threat-feed';

/* ─── Animation Variants ─── */
const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

/* ─── Color Config ─── */
const SEVERITY = {
  critical: { color: '#ef4444', bg: 'bg-red-500', light: 'bg-red-500/10 text-red-600 dark:text-red-400' },
  high: { color: '#f97316', bg: 'bg-orange-500', light: 'bg-orange-500/10 text-orange-600 dark:text-orange-400' },
  medium: { color: '#eab308', bg: 'bg-amber-500', light: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
  low: { color: '#22c55e', bg: 'bg-emerald-500', light: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
};

const CHART_GRADIENTS = {
  critical: { start: '#ef444480', end: '#ef444408' },
  high: { start: '#f9731670', end: '#f9731608' },
  medium: { start: '#eab30860', end: '#eab30808' },
  low: { start: '#22c55e60', end: '#22c55e08' },
};

/* ─── KPI Config ─── */
const kpiCards = [
  {
    title: 'Total Vendors',
    icon: Building2,
    getValue: (s: typeof mockDashboardStats) => s.totalVendors,
    trend: { value: '+12', label: 'this month', direction: 'up' as const },
    accent: 'from-blue-500 to-blue-600',
    iconBg: 'bg-blue-500/10 text-blue-500 dark:text-blue-400',
    borderAccent: 'group-hover:border-blue-500/20',
  },
  {
    title: 'Active Risks',
    icon: AlertTriangle,
    getValue: (s: typeof mockDashboardStats) => s.activeRisks,
    trend: { value: '-3', label: 'from last week', direction: 'down' as const },
    accent: 'from-red-500 to-red-600',
    iconBg: 'bg-red-500/10 text-red-500 dark:text-red-400',
    borderAccent: 'group-hover:border-red-500/20',
  },
  {
    title: 'Pending Assessments',
    icon: ClipboardCheck,
    getValue: (s: typeof mockDashboardStats) => s.pendingAssessments,
    trend: { value: '5', label: 'due this week', direction: 'neutral' as const },
    accent: 'from-amber-500 to-amber-600',
    iconBg: 'bg-amber-500/10 text-amber-500 dark:text-amber-400',
    borderAccent: 'group-hover:border-amber-500/20',
  },
  {
    title: 'Compliance Score',
    icon: Shield,
    getValue: (s: typeof mockDashboardStats) => s.complianceCoverage,
    suffix: '%',
    accent: 'from-emerald-500 to-emerald-600',
    iconBg: 'bg-emerald-500/10 text-emerald-500 dark:text-emerald-400',
    borderAccent: 'group-hover:border-emerald-500/20',
  },
];

/* ─── Vendor lookup ─── */
const vendorNames: Record<string, string> = {};
mockVendors.forEach((v) => { vendorNames[v.id] = v.name; });

/* ─── Custom Tooltip ─── */
interface TooltipPayloadEntry {
  color: string;
  dataKey: string;
  value: number;
}

function ChartTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="premium-tooltip px-3.5 py-2.5 space-y-1">
      <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-muted-foreground capitalize">{entry.dataKey}</span>
          <span className="font-semibold ml-auto tabular-nums">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

/* ─── Section Wrapper ─── */
function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   DASHBOARD PAGE
   ═══════════════════════════════════════════════════ */
export default function DashboardPage() {
  const stats = mockDashboardStats;

  const criticalityData = [
    { name: 'Critical', value: stats.vendorsByCriticality.critical, fill: SEVERITY.critical.color },
    { name: 'High', value: stats.vendorsByCriticality.high, fill: SEVERITY.high.color },
    { name: 'Medium', value: stats.vendorsByCriticality.medium, fill: SEVERITY.medium.color },
    { name: 'Low', value: stats.vendorsByCriticality.low, fill: SEVERITY.low.color },
  ];

  const riskData = [
    { name: 'Critical', value: stats.risksBySeverity.critical, fill: SEVERITY.critical.color },
    { name: 'High', value: stats.risksBySeverity.high, fill: SEVERITY.high.color },
    { name: 'Medium', value: stats.risksBySeverity.medium, fill: SEVERITY.medium.color },
    { name: 'Low', value: stats.risksBySeverity.low, fill: SEVERITY.low.color },
  ];

  const totalRisks = riskData.reduce((sum, d) => sum + d.value, 0);
  const urgentAlerts = mockMonitoringEvents.filter(
    (e) => e.severity === 'critical' || e.severity === 'high'
  ).length;

  return (
    <div className="space-y-6 pb-8 relative">
      {/* Ambient mesh */}
      <div className="fixed inset-0 pointer-events-none -z-10 mesh-gradient opacity-50" />

      {/* ══════ HEADER ══════ */}
      <Section>
        <motion.div variants={fadeUp}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight">Security Overview</h1>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <div className="status-dot live bg-emerald-500" />
                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    Operational
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Monitor vendors, track compliance, and respond to threats in real-time.
              </p>
            </div>
            <motion.div variants={fadeIn} className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 border border-border/40 text-xs">
                <Radar className="h-3.5 w-3.5 text-primary animate-[spin_8s_linear_infinite]" />
                <span className="text-muted-foreground">Monitoring</span>
                <span className="font-bold">{stats.totalVendors}</span>
                <span className="text-muted-foreground">vendors</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Section>

      {/* ══════ KPI CARDS ══════ */}
      <Section className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((kpi, index) => {
          const Icon = kpi.icon;
          const value = kpi.getValue(stats);
          return (
            <motion.div key={kpi.title} variants={fadeUp}>
              <div className={`group relative overflow-hidden rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-5 transition-all duration-300 hover:shadow-lg hover:shadow-black/[0.03] dark:hover:shadow-black/[0.15] ${kpi.borderAccent}`}>
                {/* Top accent line */}
                <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${kpi.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="flex items-start justify-between mb-3">
                  <p className="text-xs font-medium text-muted-foreground">{kpi.title}</p>
                  <div className={`flex items-center justify-center w-8 h-8 rounded-lg ${kpi.iconBg} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <AnimatedCounter
                  value={value}
                  suffix={kpi.suffix || ''}
                  className="text-2xl font-bold tracking-tight"
                  duration={1 + index * 0.15}
                />

                {kpi.trend && (
                  <div className="flex items-center gap-1.5 mt-2">
                    {kpi.trend.direction === 'up' && (
                      <span className="flex items-center gap-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <TrendingUp className="h-3 w-3" />{kpi.trend.value}
                      </span>
                    )}
                    {kpi.trend.direction === 'down' && (
                      <span className="flex items-center gap-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <TrendingDown className="h-3 w-3" />{kpi.trend.value}
                      </span>
                    )}
                    {kpi.trend.direction === 'neutral' && (
                      <span className="flex items-center gap-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                        <Zap className="h-3 w-3" />{kpi.trend.value}
                      </span>
                    )}
                    <span className="text-[11px] text-muted-foreground">{kpi.trend.label}</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </Section>

      {/* ══════ RISK TRENDS + SECURITY POSTURE + RISK BREAKDOWN ══════ */}
      <Section className="grid gap-4 lg:grid-cols-12">
        {/* Risk Trends Chart — 7 cols */}
        <motion.div variants={fadeUp} className="lg:col-span-7">
          <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden h-full">
            <div className="flex items-center justify-between px-5 pt-5 pb-1">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <Activity className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold">Risk Trends</h3>
                </div>
                <p className="text-[11px] text-muted-foreground">6-month severity distribution</p>
              </div>
              <div className="hidden sm:flex items-center gap-3">
                {Object.entries(SEVERITY).map(([level, { color }]) => (
                  <div key={level} className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-[10px] text-muted-foreground capitalize">{level}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="h-[280px] px-2 pb-3">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockRiskTrends} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                  <defs>
                    {Object.entries(CHART_GRADIENTS).map(([key, { start, end }]) => (
                      <linearGradient key={key} id={`g-${key}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={start} />
                        <stop offset="100%" stopColor={end} />
                      </linearGradient>
                    ))}
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.4} vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} dy={6} />
                  <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} dx={-2} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="low" stackId="1" stroke={SEVERITY.low.color} strokeWidth={1.5} fill="url(#g-low)" />
                  <Area type="monotone" dataKey="medium" stackId="1" stroke={SEVERITY.medium.color} strokeWidth={1.5} fill="url(#g-medium)" />
                  <Area type="monotone" dataKey="high" stackId="1" stroke={SEVERITY.high.color} strokeWidth={1.5} fill="url(#g-high)" />
                  <Area type="monotone" dataKey="critical" stackId="1" stroke={SEVERITY.critical.color} strokeWidth={2} fill="url(#g-critical)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

        {/* Security Posture + Risk Breakdown — 5 cols */}
        <motion.div variants={scaleIn} className="lg:col-span-5 grid gap-4 grid-rows-[auto_1fr]">
          {/* Security Score Card */}
          <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold">Security Posture</h3>
            </div>
            <div className="flex items-center gap-6">
              {/* Score ring — compact */}
              <div className="relative shrink-0">
                <svg width="100" height="100" viewBox="0 0 100 100" className="arc-glow">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--muted))" strokeWidth="6" />
                  <motion.circle
                    cx="50" cy="50" r="40" fill="none"
                    stroke={stats.complianceCoverage >= 70 ? '#22c55e' : stats.complianceCoverage >= 50 ? '#eab308' : '#ef4444'}
                    strokeWidth="6" strokeLinecap="round"
                    strokeDasharray={251.2}
                    initial={{ strokeDashoffset: 251.2 }}
                    animate={{ strokeDashoffset: 251.2 - (stats.complianceCoverage / 100) * 251.2 }}
                    transition={{ duration: 1.8, ease: [0.34, 1.56, 0.64, 1] as const }}
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <AnimatedCounter value={stats.complianceCoverage} suffix="%" className="text-xl font-bold" duration={1.8} />
                </div>
              </div>
              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-3 flex-1">
                {[
                  { label: 'Avg Risk Score', value: stats.averageRiskScore, color: 'text-foreground' },
                  { label: 'Expiring Certs', value: stats.expiringCertifications, color: 'text-amber-500' },
                  { label: 'Active Risks', value: stats.activeRisks, color: 'text-red-500' },
                  { label: 'Total Vendors', value: stats.totalVendors, color: 'text-primary' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-2 rounded-lg bg-muted/40">
                    <p className={`text-base font-bold ${stat.color}`}>
                      <AnimatedCounter value={stat.value} duration={1.5} />
                    </p>
                    <p className="text-[10px] text-muted-foreground font-medium mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Risk Breakdown Bars */}
          <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold">Risk Breakdown</h3>
              </div>
              <span className="text-xs text-muted-foreground font-medium">{totalRisks} total</span>
            </div>
            <div className="space-y-3">
              {riskData.map((item, index) => {
                const pct = totalRisks > 0 ? (item.value / totalRisks) * 100 : 0;
                return (
                  <div key={item.name} className="flex items-center gap-3">
                    <div className="flex items-center gap-2 w-16 shrink-0">
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.fill }} />
                      <span className="text-xs text-muted-foreground">{item.name}</span>
                    </div>
                    <div className="flex-1 h-2 rounded-full bg-muted/60 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.fill }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.9, delay: 0.3 + index * 0.1, ease: [0.34, 1.56, 0.64, 1] as const }}
                      />
                    </div>
                    <span className="text-xs font-bold tabular-nums w-5 text-right">{item.value}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </Section>

      {/* ══════ THREAT FEED + VENDOR CRITICALITY ══════ */}
      <Section className="grid gap-4 lg:grid-cols-2">
        {/* Live Threat Feed */}
        <motion.div variants={fadeUp}>
          <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden h-full">
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <div className="flex items-center gap-2">
                <CircleAlert className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold">Live Threat Feed</h3>
              </div>
              <Badge variant="outline" className="bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20 text-[10px] font-semibold">
                {urgentAlerts} urgent
              </Badge>
            </div>
            <div className="px-3 pb-4">
              <ThreatFeed events={mockMonitoringEvents} vendorNames={vendorNames} />
            </div>
          </div>
        </motion.div>

        {/* Vendor Criticality Donut + Legend */}
        <motion.div variants={scaleIn}>
          <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden h-full">
            <div className="flex items-center gap-2 px-5 pt-5 pb-2">
              <Layers className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold">Vendor Criticality</h3>
            </div>
            <div className="flex items-center gap-4 px-5 pb-5">
              {/* Donut */}
              <div className="h-[180px] w-[180px] shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={criticalityData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value" strokeWidth={0}>
                      {criticalityData.map((entry, i) => (
                        <Cell key={`c-${i}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip content={<ChartTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              {/* Legend */}
              <div className="flex-1 space-y-2">
                {criticalityData.map((item) => {
                  const pct = stats.totalVendors > 0 ? Math.round((item.value / stats.totalVendors) * 100) : 0;
                  return (
                    <div key={item.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/40 transition-colors">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.fill }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium">{item.name}</p>
                        <p className="text-[10px] text-muted-foreground">{pct}% of vendors</p>
                      </div>
                      <span className="text-sm font-bold tabular-nums">{item.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* ══════ VENDOR PORTFOLIO + QUICK INSIGHTS ══════ */}
      <Section className="grid gap-4 lg:grid-cols-12">
        {/* Vendor Portfolio — 8 cols */}
        <motion.div variants={fadeUp} className="lg:col-span-8">
          <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold">Vendor Portfolio</h3>
              </div>
              <span className="text-xs text-muted-foreground font-medium">{stats.totalVendors} total</span>
            </div>

            <div className="grid grid-cols-5 gap-2.5">
              {[
                { label: 'Active', count: stats.vendorsByStatus.active, color: '#22c55e' },
                { label: 'In Review', count: stats.vendorsByStatus.pending_review, color: '#eab308' },
                { label: 'Assessing', count: stats.vendorsByStatus.under_assessment, color: '#3b82f6' },
                { label: 'Inactive', count: stats.vendorsByStatus.inactive, color: '#94a3b8' },
                { label: 'Terminated', count: stats.vendorsByStatus.terminated, color: '#ef4444' },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  whileHover={{ scale: 1.03 }}
                  className="relative p-3 rounded-lg bg-muted/30 border border-transparent hover:border-border/50 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[10px] text-muted-foreground font-medium">{item.label}</span>
                  </div>
                  <p className="text-xl font-bold tracking-tight">
                    <AnimatedCounter value={item.count} duration={0.8 + index * 0.1} />
                  </p>
                  <ArrowUpRight className="absolute top-2.5 right-2.5 h-3 w-3 text-muted-foreground/0 group-hover:text-muted-foreground/50 transition-all" />
                </motion.div>
              ))}
            </div>

            {/* Composition bar */}
            <div className="mt-4 pt-3 border-t border-border/30">
              <div className="flex gap-0.5 h-2 rounded-full overflow-hidden bg-muted/30">
                {[
                  { count: stats.vendorsByStatus.active, color: '#22c55e' },
                  { count: stats.vendorsByStatus.pending_review, color: '#eab308' },
                  { count: stats.vendorsByStatus.under_assessment, color: '#3b82f6' },
                  { count: stats.vendorsByStatus.inactive, color: '#94a3b8' },
                  { count: stats.vendorsByStatus.terminated, color: '#ef4444' },
                ].map((seg, i) => (
                  <motion.div
                    key={i}
                    className="h-full rounded-full"
                    style={{ backgroundColor: seg.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(seg.count / stats.totalVendors) * 100}%` }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: [0.34, 1.56, 0.64, 1] as const }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Insights — 4 cols */}
        <motion.div variants={scaleIn} className="lg:col-span-4">
          <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-5 h-full">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold">Quick Insights</h3>
            </div>
            <div className="space-y-1.5">
              {[
                { label: 'Critical vendors without assessment', value: '3', severity: 'critical' as const, icon: AlertTriangle },
                { label: 'Certs expiring in 30 days', value: String(stats.expiringCertifications), severity: 'high' as const, icon: Shield },
                { label: 'Vendors above risk threshold', value: '5', severity: 'medium' as const, icon: TrendingUp },
                { label: 'Overdue assessments', value: '2', severity: 'low' as const, icon: ClipboardCheck },
              ].map((insight, i) => {
                const Icon = insight.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    whileHover={{ x: 3 }}
                    className="group flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted/40 transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-center w-7 h-7 rounded-md shrink-0" style={{ backgroundColor: `${SEVERITY[insight.severity].color}15` }}>
                      <Icon className="h-3.5 w-3.5" style={{ color: SEVERITY[insight.severity].color }} />
                    </div>
                    <p className="text-xs flex-1 min-w-0 leading-snug group-hover:text-foreground text-muted-foreground transition-colors">
                      {insight.label}
                    </p>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="text-sm font-bold tabular-nums" style={{ color: SEVERITY[insight.severity].color }}>
                        {insight.value}
                      </span>
                      <ChevronRight className="h-3 w-3 text-muted-foreground/0 group-hover:text-muted-foreground/50 transition-all" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </Section>
    </div>
  );
}
