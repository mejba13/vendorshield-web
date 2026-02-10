'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldCheck, Quote } from 'lucide-react';

/* ─── Easing ─── */
const ease = [0.25, 0.46, 0.45, 0.94] as const;

/* ─── Auth Shield Visual ─── */
function AuthShieldVisual() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Large ambient glow */}
      <div className="absolute w-[400px] h-[400px] bg-[hsl(217,91%,60%)]/[0.05] rounded-full blur-[100px]" />

      {/* Outer ring */}
      <div
        className="absolute w-[320px] h-[320px] rounded-full border border-[hsl(217,91%,60%)]/[0.06] animate-spin"
        style={{ animationDuration: '60s' }}
      />

      {/* Middle ring */}
      <div
        className="absolute w-[240px] h-[240px] rounded-full border border-dashed border-[hsl(217,91%,60%)]/[0.08] animate-spin"
        style={{ animationDuration: '45s', animationDirection: 'reverse' }}
      />

      {/* Inner ring */}
      <div
        className="absolute w-[160px] h-[160px] rounded-full border border-[hsl(217,91%,60%)]/[0.12]"
        style={{
          boxShadow:
            'inset 0 0 60px hsl(217 91% 60% / 0.04), 0 0 40px hsl(217 91% 60% / 0.02)',
        }}
      />

      {/* Orbital dot */}
      <div
        className="absolute w-[320px] h-[320px] animate-spin"
        style={{ animationDuration: '25s' }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[hsl(217,91%,60%)]/50 shadow-[0_0_8px_hsl(217_91%_60%/0.4)]" />
      </div>

      {/* Reverse orbital dot */}
      <div
        className="absolute w-[240px] h-[240px] animate-spin"
        style={{ animationDuration: '18s', animationDirection: 'reverse' }}
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-emerald-400/50 shadow-[0_0_6px_hsl(160_75%_46%/0.4)]" />
      </div>

      {/* Center shield */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.8,
          delay: 0.3,
          type: 'spring',
          stiffness: 150,
          damping: 20,
        }}
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[hsl(217,91%,60%)]/[0.12] backdrop-blur-sm border border-[hsl(217,91%,60%)]/[0.15]">
          <ShieldCheck className="h-8 w-8 text-[hsl(217,91%,60%)]" />
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Floating Stats ─── */
const floatingStats = [
  {
    label: 'Risk Score',
    value: '92%',
    color: 'text-emerald-400',
    position: 'top-[22%] right-8',
    delay: 0.8,
    direction: { x: 20, y: 0 },
  },
  {
    label: 'Vendors',
    value: '2,847',
    color: 'text-[hsl(217,91%,60%)]',
    position: 'bottom-[30%] left-8',
    delay: 1.0,
    direction: { x: -20, y: 0 },
  },
  {
    label: 'Compliance',
    value: '98.5%',
    color: 'text-violet-400',
    position: 'top-[45%] left-6',
    delay: 1.2,
    direction: { x: -15, y: 10 },
  },
];

/* ─── Particle Data ─── */
const authParticles = [
  { left: '15%', top: '20%', d: 3.5, del: 0 },
  { left: '80%', top: '30%', d: 4.0, del: 0.5 },
  { left: '25%', top: '75%', d: 3.0, del: 1.0 },
  { left: '70%', top: '65%', d: 3.8, del: 1.5 },
  { left: '45%', top: '15%', d: 3.2, del: 0.3 },
  { left: '85%', top: '80%', d: 2.8, del: 0.8 },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-[1.1fr_1fr]">
      {/* Left side - Animated Brand Panel */}
      <div className="hidden lg:flex relative overflow-hidden auth-panel">
        {/* Background layers */}
        <div className="absolute inset-0 mesh-gradient opacity-50" />
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="absolute inset-0 grid-bg opacity-20" />

        {/* Decorative gradient orbs */}
        <div className="absolute top-20 -right-20 w-[350px] h-[350px] bg-[hsl(217,91%,60%)]/[0.06] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-[280px] h-[280px] bg-purple-500/[0.04] rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-[200px] h-[200px] bg-emerald-500/[0.03] rounded-full blur-[80px] pointer-events-none" />

        {/* Content */}
        <div className="relative flex flex-col justify-between p-10 w-full z-10">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[hsl(217,91%,60%)] shadow-lg shadow-[hsl(217,91%,60%)]/25 transition-shadow duration-300 group-hover:shadow-[hsl(217,91%,60%)]/40">
                <ShieldCheck className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                VendorShield AI
              </span>
            </Link>
          </motion.div>

          {/* Center - Shield Visual */}
          <div className="flex-1 flex items-center justify-center relative">
            <AuthShieldVisual />

            {/* Floating stat cards */}
            {floatingStats.map((stat) => (
              <motion.div
                key={stat.label}
                className={`absolute ${stat.position}`}
                initial={{
                  opacity: 0,
                  x: stat.direction.x,
                  y: stat.direction.y,
                }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: stat.delay, ease }}
              >
                <div className="glass-stat rounded-lg px-3.5 py-2.5 animate-float-gentle">
                  <p className="text-[10px] text-white/35 uppercase tracking-wider font-medium">
                    {stat.label}
                  </p>
                  <p className={`text-lg font-bold ${stat.color}`}>
                    {stat.value}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Floating particles */}
            {authParticles.map((p, i) => (
              <motion.div
                key={`auth-particle-${i}`}
                className="absolute w-[2px] h-[2px] rounded-full bg-[hsl(217,91%,60%)]/25"
                style={{ left: p.left, top: p.top }}
                animate={{ y: [0, -8, 0], opacity: [0.1, 0.4, 0.1] }}
                transition={{
                  duration: p.d,
                  repeat: Infinity,
                  delay: p.del,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          {/* Bottom - Testimonial + Badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease }}
            className="space-y-5"
          >
            {/* Testimonial */}
            <div className="glass-stat rounded-xl p-5 max-w-sm">
              <Quote className="h-5 w-5 text-[hsl(217,91%,60%)]/20 mb-3" />
              <p className="text-[13px] text-white/60 leading-relaxed">
                &ldquo;VendorShield AI has transformed how we manage third-party
                risk. What used to take weeks now takes hours, and we have
                complete visibility into our vendor ecosystem.&rdquo;
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                <div className="flex items-center justify-center w-7 h-7 rounded-full bg-[hsl(217,91%,60%)]/15 text-[hsl(217,91%,60%)] text-[10px] font-bold">
                  SC
                </div>
                <div>
                  <p className="text-xs font-semibold text-white/80">
                    Sarah Chen
                  </p>
                  <p className="text-[10px] text-white/35">
                    CISO, TechCorp Inc.
                  </p>
                </div>
              </div>
            </div>

            {/* Compliance badges */}
            <div className="flex items-center gap-3">
              {['SOC 2 Type II', 'ISO 27001', 'GDPR'].map((badge) => (
                <span
                  key={badge}
                  className="text-[10px] font-medium text-white/20 px-2.5 py-1 rounded-full border border-white/[0.06] bg-white/[0.02]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right side - Auth Form */}
      <div className="flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
            className="lg:hidden flex items-center justify-center gap-2.5 mb-8"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary shadow-lg shadow-primary/20">
              <ShieldCheck className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight">
              VendorShield AI
            </span>
          </motion.div>

          {children}
        </div>
      </div>
    </div>
  );
}
