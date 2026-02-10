'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import {
  ShieldCheck,
  ArrowRight,
  Play,
  Lock,
  Eye,
  CheckCircle2,
  Zap,
  Sparkles,
  Users,
  Globe,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/* ─── Easing ─── */
const ease = [0.25, 0.46, 0.45, 0.94] as const;

/* ─── Navigation ─── */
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

/* ─── Badge Data ─── */
const badges = [
  {
    Icon: Lock,
    label: 'Encrypted',
    pos: 'top-[2%] left-[2%]',
    delay: 0.8,
    color: 'text-blue-400',
  },
  {
    Icon: Eye,
    label: 'Monitored',
    pos: 'top-[6%] right-[2%]',
    delay: 0.9,
    color: 'text-emerald-400',
  },
  {
    Icon: CheckCircle2,
    label: 'Compliant',
    pos: 'bottom-[6%] left-[0%]',
    delay: 1.0,
    color: 'text-violet-400',
  },
  {
    Icon: Zap,
    label: 'AI-Powered',
    pos: 'bottom-[2%] right-[0%]',
    delay: 1.1,
    color: 'text-amber-400',
  },
];

/* ─── Particle Data ─── */
const particles = [
  { left: '18%', top: '22%', d: 3.0, del: 0 },
  { left: '78%', top: '18%', d: 3.5, del: 0.5 },
  { left: '52%', top: '85%', d: 2.8, del: 1.0 },
  { left: '28%', top: '68%', d: 4.0, del: 1.5 },
  { left: '82%', top: '52%', d: 2.5, del: 0.8 },
  { left: '42%', top: '15%', d: 3.2, del: 1.2 },
  { left: '65%', top: '75%', d: 2.8, del: 0.3 },
  { left: '15%', top: '45%', d: 3.6, del: 0.7 },
];

/* ─── Shield Animation ─── */
function ShieldAnimation() {
  return (
    <div className="relative w-[320px] h-[320px] md:w-[440px] md:h-[440px]">
      {/* Ambient glow */}
      <div className="absolute inset-[15%] rounded-full bg-primary/[0.07] blur-[80px]" />

      {/* Outermost ring */}
      <div
        className="absolute inset-0 rounded-full border border-primary/[0.06] animate-spin"
        style={{ animationDuration: '90s' }}
      />

      {/* Outer dashed ring */}
      <div
        className="absolute inset-[6%] rounded-full border border-dashed border-primary/[0.1] animate-spin"
        style={{ animationDuration: '50s' }}
      />

      {/* Middle ring - reverse rotation */}
      <div
        className="absolute inset-[14%] rounded-full border border-primary/[0.15] animate-spin"
        style={{ animationDuration: '35s', animationDirection: 'reverse' }}
      />

      {/* Inner glow ring */}
      <div
        className="absolute inset-[26%] rounded-full border border-primary/20"
        style={{
          boxShadow:
            'inset 0 0 80px hsl(217 91% 60% / 0.06), 0 0 50px hsl(217 91% 60% / 0.03)',
        }}
      />

      {/* Innermost ring */}
      <div className="absolute inset-[36%] rounded-full border border-primary/10" />

      {/* Orbital dots */}
      <div
        className="absolute inset-[6%] animate-spin"
        style={{ animationDuration: '20s' }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary/70 shadow-[0_0_8px_hsl(217_91%_60%/0.5)]" />
      </div>
      <div
        className="absolute inset-[14%] animate-spin"
        style={{ animationDuration: '15s', animationDirection: 'reverse' }}
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-emerald-400/70 shadow-[0_0_8px_hsl(160_75%_46%/0.5)]" />
      </div>
      <div
        className="absolute inset-[26%] animate-spin"
        style={{ animationDuration: '25s' }}
      >
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-violet-400/60 shadow-[0_0_6px_hsl(262_83%_58%/0.4)]" />
      </div>

      {/* Center shield */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.3,
            type: 'spring',
            stiffness: 120,
            damping: 14,
          }}
          className="relative"
        >
          <div className="flex h-20 w-20 md:h-[100px] md:w-[100px] items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-blue-600 shadow-2xl shadow-primary/40">
            <ShieldCheck className="h-10 w-10 md:h-12 md:w-12 text-white" />
          </div>
          <div className="absolute -inset-10 rounded-3xl bg-primary/[0.12] blur-3xl -z-10" />
        </motion.div>
      </div>

      {/* Floating badges */}
      {badges.map((badge) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.5, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, delay: badge.delay, ease }}
          className={cn('absolute', badge.pos)}
        >
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.06] backdrop-blur-xl border border-white/[0.08] shadow-xl">
            <badge.Icon className={cn('h-3.5 w-3.5', badge.color)} />
            <span className="text-[11px] font-medium text-white/80">
              {badge.label}
            </span>
          </div>
        </motion.div>
      ))}

      {/* Floating particles */}
      {particles.map((p, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-[3px] h-[3px] rounded-full bg-primary/30"
          style={{ left: p.left, top: p.top }}
          animate={{ y: [0, -10, 0], opacity: [0.15, 0.5, 0.15] }}
          transition={{
            duration: p.d,
            repeat: Infinity,
            delay: p.del,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/* ─── Hero Stats ─── */
const heroStats = [
  { icon: Users, value: '500+', label: 'Teams' },
  { icon: Globe, value: '10K+', label: 'Vendors' },
  { icon: Zap, value: '99.9%', label: 'Uptime' },
];

/* ─── Company Names ─── */
const companies = [
  'Acme Corp',
  'Nexus Inc',
  'Quantum Systems',
  'Apex Security',
  'TechVault',
  'DataForge',
];

/* ─── Hero Section ─── */
export function HeroSection() {
  const logosRef = useRef(null);
  const logosInView = useInView(logosRef, { once: true, margin: '-40px' });

  return (
    <>
      <LandingNav />

      <section className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-[hsl(228,25%,6%)]" />
        <div className="absolute inset-0 mesh-gradient opacity-60" />
        <div className="absolute inset-0 dot-grid opacity-20" />

        {/* Subtle grid lines */}
        <div className="absolute inset-0 grid-bg opacity-40" />

        {/* Decorative gradient orbs */}
        <div className="absolute top-20 -right-40 w-[500px] h-[500px] bg-primary/[0.07] rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute -bottom-32 -left-40 w-[400px] h-[400px] bg-purple-500/[0.05] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-emerald-500/[0.04] rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-[200px] h-[200px] bg-cyan-500/[0.03] rounded-full blur-[80px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
            {/* Text Content */}
            <div className="space-y-8">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/[0.08] border border-primary/[0.15] backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  <span className="text-primary font-semibold text-xs tracking-wide">
                    AI-Powered TPRM Platform
                  </span>
                  <ArrowRight className="h-3 w-3 text-primary/50" />
                </div>
              </motion.div>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease }}
                className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-[-0.035em] leading-[1.06]"
              >
                Secure Your{' '}
                <br className="hidden sm:block" />
                Vendor Ecosystem{' '}
                <br className="hidden sm:block" />
                <span className="bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  with AI Intelligence
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease }}
                className="text-[17px] text-muted-foreground/80 leading-relaxed max-w-[520px]"
              >
                Automate third-party risk assessments, monitor threats in
                real-time, and maintain continuous compliance — all powered by
                advanced AI.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease }}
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
                  className="h-12 px-8 text-sm font-semibold border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] text-white/80 hover:text-white"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Watch Demo
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap items-center gap-8 pt-2"
              >
                {heroStats.map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                      <item.icon className="h-3.5 w-3.5 text-primary/60" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white/90">
                        {item.value}
                      </p>
                      <p className="text-[11px] text-muted-foreground/50">
                        {item.label}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Shield Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease }}
              className="flex justify-center lg:justify-end"
            >
              <ShieldAnimation />
            </motion.div>
          </div>
        </div>

        {/* Logo trust bar */}
        <motion.div
          ref={logosRef}
          initial={{ opacity: 0, y: 20 }}
          animate={logosInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-6"
        >
          <div className="border-t border-white/[0.04] pt-8">
            <p className="text-center text-[10px] text-white/20 uppercase tracking-[0.2em] font-semibold mb-6">
              Trusted by leading security teams worldwide
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 md:gap-x-14">
              {companies.map((name) => (
                <span
                  key={name}
                  className="text-sm md:text-base font-bold text-white/[0.08] tracking-tight hover:text-white/[0.18] transition-colors duration-500 select-none"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
