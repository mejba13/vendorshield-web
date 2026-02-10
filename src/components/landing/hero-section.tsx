'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import {
  ShieldCheck,
  ArrowRight,
  Play,
  Users,
  Globe,
  Zap,
  Activity,
  CheckCircle2,
  Shield,
  Search,
  Bell,
  Lock,
  Eye,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════════════ */

const ease = [0.25, 0.46, 0.45, 0.94] as const;

/* ═══════════════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════════════ */

export function LandingNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <div className="flex h-14 items-center justify-between rounded-2xl border border-white/[0.06] bg-black/40 backdrop-blur-2xl px-5 shadow-2xl shadow-black/20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-lg shadow-primary/25 transition-all duration-300 group-hover:shadow-primary/50">
                <ShieldCheck className="h-[18px] w-[18px] text-primary-foreground" />
              </div>
              <div className="absolute -inset-1 rounded-xl bg-primary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <span className="font-bold text-[15px] tracking-tight text-white">
              VendorShield
            </span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {['Features', 'How It Works', 'Testimonials'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="relative px-3.5 py-2 text-[13px] text-white/50 hover:text-white/90 transition-colors duration-200 group"
              >
                {item}
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary rounded-full group-hover:w-5 transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-2.5">
            <Link href="/login">
              <Button
                variant="ghost"
                size="sm"
                className="text-[13px] text-white/60 hover:text-white hover:bg-white/[0.06] hidden sm:inline-flex h-9"
              >
                Log In
              </Button>
            </Link>
            <Link href="/register">
              <Button
                size="sm"
                className="text-[13px] h-9 shadow-lg shadow-primary/25 relative overflow-hidden"
              >
                Get Started
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════
   FLOATING METRIC CARD
   ═══════════════════════════════════════════════════ */

interface FloatingMetricProps {
  icon: React.ElementType;
  label: string;
  value: string;
  accentColor: string;
  delay: number;
  className?: string;
  pulse?: boolean;
}

function FloatingMetric({
  icon: Icon,
  label,
  value,
  accentColor,
  delay,
  className,
  pulse,
}: FloatingMetricProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease }}
      className={cn('absolute z-20 hidden lg:block', className)}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay * 1.5,
        }}
        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-black/70 backdrop-blur-2xl border border-white/[0.08] shadow-2xl shadow-black/50"
      >
        <div
          className={cn(
            'relative flex items-center justify-center w-8 h-8 rounded-lg',
            accentColor
          )}
        >
          <Icon className="h-4 w-4 text-white" />
          {pulse && (
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
          )}
        </div>
        <div>
          <p className="text-[13px] font-bold text-white">{value}</p>
          <p className="text-[10px] text-white/40">{label}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   DASHBOARD MOCKUP — The conversion centerpiece
   ═══════════════════════════════════════════════════ */

const riskData = [
  { label: 'Critical', value: 3, max: 20, color: 'bg-red-500' },
  { label: 'High', value: 8, max: 20, color: 'bg-amber-500' },
  { label: 'Medium', value: 14, max: 20, color: 'bg-yellow-400' },
  { label: 'Low', value: 18, max: 20, color: 'bg-emerald-400' },
];

const vendorRows = [
  { name: 'Acme Corp', status: 'Approved', risk: 'Low', dot: 'bg-emerald-400' },
  { name: 'CloudNet Inc', status: 'In Review', risk: 'Medium', dot: 'bg-amber-400' },
  { name: 'DataSys Pro', status: 'Approved', risk: 'Low', dot: 'bg-emerald-400' },
  { name: 'SecureVault', status: 'Flagged', risk: 'High', dot: 'bg-red-400' },
];

function DashboardMockup() {
  const RING_R = 24;
  const CIRCUMFERENCE = 2 * Math.PI * RING_R;

  return (
    <div className="relative">
      {/* Ambient glow */}
      <div className="absolute -inset-10 bg-primary/[0.07] rounded-[40px] blur-[100px]" />

      {/* Perspective wrapper */}
      <div style={{ perspective: 1200 }}>
        <motion.div
          initial={{ opacity: 0, rotateY: -14, rotateX: 6, scale: 0.85 }}
          animate={{ opacity: 1, rotateY: -5, rotateX: 2, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.4, ease }}
          className="relative w-[340px] sm:w-[400px] md:w-[460px] lg:w-[520px]"
        >
          {/* Dashboard card */}
          <div className="rounded-2xl border border-white/[0.08] bg-[hsl(226,25%,9%)]/95 backdrop-blur-xl shadow-2xl shadow-black/60 overflow-hidden">
            {/* Scan line glow */}
            <motion.div
              className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent z-10"
              animate={{ opacity: [0.2, 0.8, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.05] bg-white/[0.02]">
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="text-[10px] font-medium text-white/25 ml-1.5">
                  VendorShield AI — Dashboard
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-20 h-5 rounded-md bg-white/[0.03] border border-white/[0.05] flex items-center px-1.5 gap-1">
                  <Search className="h-2.5 w-2.5 text-white/15" />
                  <span className="text-[8px] text-white/15">Search…</span>
                </div>
                <div className="relative">
                  <Bell className="h-3.5 w-3.5 text-white/20" />
                  <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-red-400" />
                </div>
              </div>
            </div>

            {/* Dashboard body */}
            <div className="p-4 space-y-3">
              {/* Shield Score + Risk Distribution */}
              <div className="grid grid-cols-2 gap-3">
                {/* Shield Score */}
                <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-3">
                  <p className="text-[8px] uppercase tracking-[0.15em] text-white/25 mb-2.5 font-medium">
                    Shield Score
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14 shrink-0">
                      <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                        <circle
                          cx="28"
                          cy="28"
                          r={RING_R}
                          fill="none"
                          stroke="hsl(217 91% 60% / 0.08)"
                          strokeWidth="4"
                        />
                        <motion.circle
                          cx="28"
                          cy="28"
                          r={RING_R}
                          fill="none"
                          stroke="url(#scoreGradient)"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray={CIRCUMFERENCE}
                          initial={{ strokeDashoffset: CIRCUMFERENCE }}
                          animate={{
                            strokeDashoffset: CIRCUMFERENCE * (1 - 0.88),
                          }}
                          transition={{ duration: 1.5, delay: 1.0, ease }}
                        />
                        <defs>
                          <linearGradient
                            id="scoreGradient"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                          >
                            <stop offset="0%" stopColor="hsl(217 91% 60%)" />
                            <stop offset="100%" stopColor="hsl(160 75% 46%)" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-white">88</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-emerald-400 font-semibold">
                        Strong
                      </p>
                      <p className="text-[8px] text-white/20 mt-0.5">
                        +4 this week
                      </p>
                    </div>
                  </div>
                </div>

                {/* Risk Distribution */}
                <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-3">
                  <p className="text-[8px] uppercase tracking-[0.15em] text-white/25 mb-2.5 font-medium">
                    Risk Distribution
                  </p>
                  <div className="space-y-2">
                    {riskData.map((item, idx) => (
                      <div key={item.label} className="flex items-center gap-2">
                        <span className="text-[7px] text-white/25 w-7 shrink-0 font-medium">
                          {item.label}
                        </span>
                        <div className="flex-1 h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                          <motion.div
                            className={cn('h-full rounded-full', item.color)}
                            initial={{ width: '0%' }}
                            animate={{
                              width: `${(item.value / item.max) * 100}%`,
                            }}
                            transition={{
                              duration: 0.8,
                              delay: 1.2 + idx * 0.1,
                              ease,
                            }}
                          />
                        </div>
                        <span className="text-[7px] text-white/30 w-2.5 text-right tabular-nums">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Vendor Table */}
              <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] overflow-hidden">
                <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.04]">
                  <p className="text-[8px] uppercase tracking-[0.15em] text-white/25 font-medium">
                    Active Vendors
                  </p>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[7px] text-emerald-400/60">Live</span>
                  </div>
                </div>
                <div className="divide-y divide-white/[0.03]">
                  {vendorRows.map((v, idx) => (
                    <motion.div
                      key={v.name}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 1.4 + idx * 0.08,
                        ease,
                      }}
                      className="flex items-center justify-between px-3 py-2 hover:bg-white/[0.015] transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div className={cn('w-1.5 h-1.5 rounded-full', v.dot)} />
                        <span className="text-[10px] text-white/60 font-medium">
                          {v.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[8px] text-white/25">
                          {v.status}
                        </span>
                        <span
                          className={cn(
                            'text-[7px] px-1.5 py-0.5 rounded font-medium',
                            v.risk === 'Low' &&
                              'bg-emerald-500/10 text-emerald-400',
                            v.risk === 'Medium' &&
                              'bg-amber-500/10 text-amber-400',
                            v.risk === 'High' && 'bg-red-500/10 text-red-400'
                          )}
                        >
                          {v.risk}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Top gradient border accent */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent pointer-events-none" />
        </motion.div>
      </div>

      {/* Floating metric cards */}
      <FloatingMetric
        icon={Shield}
        label="Threats Blocked"
        value="12 Today"
        accentColor="bg-blue-500/20"
        delay={1.4}
        className="-top-6 -right-6 xl:-right-14"
      />
      <FloatingMetric
        icon={CheckCircle2}
        label="Compliance Rate"
        value="98.7%"
        accentColor="bg-emerald-500/20"
        delay={1.6}
        className="-bottom-4 -left-4 xl:-left-12"
      />
      <FloatingMetric
        icon={Activity}
        label="AI Monitoring"
        value="Active"
        accentColor="bg-violet-500/20"
        delay={1.8}
        className="top-1/3 -left-6 xl:-left-16"
        pulse
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   HERO DATA
   ═══════════════════════════════════════════════════ */

const heroStats = [
  { icon: Users, value: '2,500+', label: 'Security Teams' },
  { icon: Globe, value: '50K+', label: 'Vendors Assessed' },
  { icon: Zap, value: '< 60s', label: 'Threat Detection' },
];

const companies = [
  'Acme Corp',
  'Nexus Inc',
  'Quantum Systems',
  'Apex Security',
  'TechVault',
  'DataForge',
  'CyberNova',
  'ShieldTech',
];

/* ═══════════════════════════════════════════════════
   SECURITY FEATURE PILLS
   ═══════════════════════════════════════════════════ */

const securityFeatures = [
  { icon: Lock, label: 'End-to-End Encrypted' },
  { icon: Eye, label: 'Real-Time Monitoring' },
  { icon: ShieldCheck, label: 'SOC 2 Compliant' },
];

/* ═══════════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════════ */

export function HeroSection() {
  const trustRef = useRef(null);
  const trustInView = useInView(trustRef, { once: true, margin: '-40px' });

  return (
    <>
      <LandingNav />

      <section className="relative min-h-screen flex items-center pt-24 pb-32 overflow-hidden">
        {/* ── Background Layers ── */}
        <div className="absolute inset-0 bg-[hsl(228,25%,5%)]" />
        <div className="absolute inset-0 mesh-gradient opacity-70" />
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="absolute inset-0 grid-bg opacity-25" />

        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-10 -right-32 w-[600px] h-[600px] bg-primary/[0.06] rounded-full blur-[180px] pointer-events-none"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-40 -left-32 w-[500px] h-[500px] bg-violet-600/[0.04] rounded-full blur-[150px] pointer-events-none"
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/[0.02] rounded-full blur-[200px] pointer-events-none" />

        {/* Scan line sweep */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"
            animate={{ top: ['-5%', '105%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        {/* ── Main Content ── */}
        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-[1fr,auto] gap-16 lg:gap-10 items-center">
            {/* Left — Text Content */}
            <div className="space-y-8 max-w-xl">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/[0.08] border border-primary/[0.15] backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                  </span>
                  <span className="text-primary font-semibold text-xs tracking-wide">
                    Next-Gen TPRM Platform
                  </span>
                  <ArrowRight className="h-3 w-3 text-primary/50" />
                </div>
              </motion.div>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[3.75rem] font-extrabold tracking-[-0.04em] leading-[1.06]"
              >
                AI-Powered Defense
                <br />
                for Your Entire{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Vendor Ecosystem
                  </span>
                  <motion.span
                    className="absolute -bottom-1.5 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-blue-400 to-cyan-400 rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.9, ease }}
                    style={{ transformOrigin: 'left' }}
                  />
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5, ease }}
                className="text-base sm:text-lg text-white/50 leading-relaxed max-w-md"
              >
                Automate third-party risk assessments, detect supply chain
                threats in real-time, and maintain continuous compliance — all
                from one intelligent platform.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6, ease }}
                className="flex flex-wrap items-center gap-4"
              >
                <Link href="/register">
                  <Button
                    size="lg"
                    className="h-12 px-8 text-sm font-semibold shadow-xl shadow-primary/30 group"
                  >
                    Start Free Trial
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 px-8 text-sm font-semibold border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] text-white/80 hover:text-white backdrop-blur-sm"
                >
                  <Play className="mr-2 h-4 w-4 fill-current" />
                  Watch Demo
                </Button>
              </motion.div>

              {/* Security feature pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.75 }}
                className="flex flex-wrap gap-3"
              >
                {securityFeatures.map((feat, idx) => (
                  <motion.div
                    key={feat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.8 + idx * 0.08, ease }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-[11px] text-white/40"
                  >
                    <feat.icon className="h-3 w-3 text-primary/50" />
                    {feat.label}
                  </motion.div>
                ))}
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="flex flex-wrap items-center gap-8 pt-2"
              >
                {heroStats.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 1.0 + idx * 0.1,
                      ease,
                    }}
                    className="flex items-center gap-2.5"
                  >
                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                      <item.icon className="h-4 w-4 text-primary/60" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white/90 tabular-nums">
                        {item.value}
                      </p>
                      <p className="text-[11px] text-white/30">{item.label}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right — Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex justify-center lg:justify-end"
            >
              <DashboardMockup />
            </motion.div>
          </div>
        </div>

        {/* ── Trust Bar ── */}
        <motion.div
          ref={trustRef}
          initial={{ opacity: 0, y: 20 }}
          animate={trustInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className="absolute bottom-6 left-0 right-0 max-w-7xl mx-auto px-6"
        >
          <div className="border-t border-white/[0.04] pt-6">
            <p className="text-center text-[10px] text-white/15 uppercase tracking-[0.2em] font-semibold mb-5">
              Trusted by security teams at leading enterprises
            </p>
            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
              <div className="flex animate-marquee items-center gap-12 md:gap-16 w-max">
                {[...companies, ...companies].map((name, idx) => (
                  <span
                    key={`${name}-${idx}`}
                    className="text-sm md:text-base font-bold text-white/[0.07] tracking-tight whitespace-nowrap select-none shrink-0"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
