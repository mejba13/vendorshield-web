'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Sparkles,
  Activity,
  Shield,
  ClipboardCheck,
  AlertTriangle,
  BarChart3,
  Link2,
  Cpu,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Users,
  Globe,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatedCounter } from '@/components/dashboard/animated-counter';

/* ─── Easing ─── */
const ease = [0.25, 0.46, 0.45, 0.94] as const;

/* ─── Fade-in wrapper ─── */
function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Stats ─── */
const stats = [
  {
    value: 10000,
    suffix: '+',
    label: 'Vendors Monitored',
    icon: Globe,
    color: 'text-blue-400',
  },
  {
    value: 99,
    suffix: '.9%',
    label: 'Platform Uptime',
    icon: Zap,
    color: 'text-emerald-400',
  },
  {
    value: 60,
    suffix: '%',
    label: 'Faster Assessments',
    icon: TrendingUp,
    color: 'text-violet-400',
  },
  {
    value: 500,
    suffix: '+',
    label: 'Enterprise Clients',
    icon: Users,
    color: 'text-amber-400',
  },
];

function StatsBar() {
  return (
    <section className="relative py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <div className="relative text-center space-y-3 group">
                {/* Icon */}
                <div
                  className={cn(
                    'flex items-center justify-center w-10 h-10 mx-auto rounded-xl bg-white/[0.04] border border-white/[0.06]',
                    'group-hover:border-white/[0.1] transition-colors duration-300'
                  )}
                >
                  <stat.icon className={cn('h-5 w-5', stat.color)} />
                </div>

                {/* Counter */}
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent"
                  duration={2}
                />

                {/* Label */}
                <p className="text-xs text-white/30 font-medium uppercase tracking-wider">
                  {stat.label}
                </p>

                {/* Vertical divider */}
                {i < stats.length - 1 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-16 w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Features ─── */
const features = [
  {
    icon: Sparkles,
    title: 'AI Risk Scoring',
    description:
      'Machine learning analyzes vendor profiles across 200+ data points for instant, accurate risk scores.',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderHover: 'group-hover:border-blue-500/20',
    glowColor: 'group-hover:shadow-blue-500/[0.06]',
  },
  {
    icon: Activity,
    title: 'Real-Time Monitoring',
    description:
      '24/7 continuous monitoring of vendor security posture with instant threat alerting.',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderHover: 'group-hover:border-emerald-500/20',
    glowColor: 'group-hover:shadow-emerald-500/[0.06]',
  },
  {
    icon: Shield,
    title: 'Compliance Automation',
    description:
      'Automated tracking across SOC 2, ISO 27001, GDPR, HIPAA, and custom frameworks.',
    color: 'text-violet-400',
    bgColor: 'bg-violet-500/10',
    borderHover: 'group-hover:border-violet-500/20',
    glowColor: 'group-hover:shadow-violet-500/[0.06]',
  },
  {
    icon: ClipboardCheck,
    title: 'Smart Assessments',
    description:
      'AI-assisted questionnaires that auto-populate and validate, cutting assessment time by 60%.',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderHover: 'group-hover:border-amber-500/20',
    glowColor: 'group-hover:shadow-amber-500/[0.06]',
  },
  {
    icon: AlertTriangle,
    title: 'Threat Intelligence',
    description:
      'Live CVE tracking, dark web monitoring, and breach intelligence in your risk dashboard.',
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/10',
    borderHover: 'group-hover:border-rose-500/20',
    glowColor: 'group-hover:shadow-rose-500/[0.06]',
  },
  {
    icon: BarChart3,
    title: 'Executive Reporting',
    description:
      'Board-ready analytics with trend analysis, benchmarking, and actionable recommendations.',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    borderHover: 'group-hover:border-cyan-500/20',
    glowColor: 'group-hover:shadow-cyan-500/[0.06]',
  },
];

function FeaturesGrid() {
  return (
    <section id="features" className="relative py-20 md:py-28">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.015] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs text-primary font-semibold uppercase tracking-[0.15em] mb-4">
            Features
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] leading-tight mb-4">
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
              Manage Vendor Risk
            </span>
          </h2>
          <p className="text-muted-foreground/70 leading-relaxed">
            A comprehensive platform that replaces spreadsheets, scattered
            tools, and manual processes with intelligent automation.
          </p>
        </FadeIn>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {features.map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 0.08}>
              <div
                className={cn(
                  'group relative rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm p-6',
                  'hover:bg-white/[0.04] transition-all duration-500 h-full overflow-hidden',
                  'shadow-lg shadow-transparent',
                  feature.borderHover,
                  feature.glowColor
                )}
              >
                <div className="relative space-y-4">
                  {/* Icon */}
                  <div
                    className={cn(
                      'flex items-center justify-center w-11 h-11 rounded-xl border border-white/[0.06]',
                      feature.bgColor,
                      'group-hover:border-white/[0.1] transition-colors duration-300'
                    )}
                  >
                    <feature.icon className={cn('h-5 w-5', feature.color)} />
                  </div>

                  {/* Title */}
                  <h3 className="text-[15px] font-semibold tracking-tight text-white/90 group-hover:text-white transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-white/40 leading-relaxed group-hover:text-white/55 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>

                {/* Corner gradient on hover */}
                <div
                  className={cn(
                    'absolute -bottom-8 -right-8 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700',
                    feature.bgColor
                  )}
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ─── */
const steps = [
  {
    number: '01',
    icon: Link2,
    title: 'Connect',
    description:
      'Integrate your vendor portfolio in minutes. Import from spreadsheets, connect via API, or use our pre-built integrations.',
    color: 'text-blue-400',
    borderColor: 'border-blue-500/20',
    bgColor: 'bg-blue-500/10',
    dotColor: 'bg-blue-400',
  },
  {
    number: '02',
    icon: Cpu,
    title: 'Analyze',
    description:
      'Our AI engine automatically assesses risk across security, financial, and compliance dimensions with continuous learning.',
    color: 'text-emerald-400',
    borderColor: 'border-emerald-500/20',
    bgColor: 'bg-emerald-500/10',
    dotColor: 'bg-emerald-400',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Protect',
    description:
      'Continuous monitoring alerts you to new threats. Automated workflows and remediation keep your program running 24/7.',
    color: 'text-violet-400',
    borderColor: 'border-violet-500/20',
    bgColor: 'bg-violet-500/10',
    dotColor: 'bg-violet-400',
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs text-primary font-semibold uppercase tracking-[0.15em] mb-4">
            How It Works
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] leading-tight mb-4">
            Up and Running in{' '}
            <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
              Three Steps
            </span>
          </h2>
          <p className="text-muted-foreground/70 leading-relaxed">
            Get started in minutes, not months. Our guided onboarding makes it
            simple to protect your vendor ecosystem.
          </p>
        </FadeIn>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, i) => (
            <FadeIn key={step.number} delay={i * 0.15}>
              <div className="relative">
                {/* Connecting line */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-14 left-[calc(50%+48px)] right-[calc(-50%+48px)] h-px">
                    <div className="w-full h-full bg-gradient-to-r from-white/[0.06] via-white/[0.04] to-white/[0.06]" />
                    {/* Animated dot on line */}
                    <div
                      className={cn(
                        'absolute top-1/2 -translate-y-1/2 w-1 h-1 rounded-full',
                        step.dotColor
                      )}
                      style={{ left: '50%' }}
                    />
                    <ArrowRight className="absolute -right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 text-white/[0.08]" />
                  </div>
                )}

                <div className="text-center space-y-5">
                  {/* Step number + icon */}
                  <div className="relative inline-flex flex-col items-center gap-3">
                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.25em]">
                      Step {step.number}
                    </span>
                    <div
                      className={cn(
                        'flex items-center justify-center w-16 h-16 rounded-2xl border',
                        step.borderColor,
                        step.bgColor,
                        'transition-all duration-300 hover:scale-105'
                      )}
                    >
                      <step.icon className={cn('h-7 w-7', step.color)} />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-white/90">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Export Combined ─── */
export function FeaturesSection() {
  return (
    <>
      {/* Gradient separator */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="gradient-divider" />
      </div>

      <StatsBar />

      <div className="max-w-7xl mx-auto px-6">
        <div className="gradient-divider" />
      </div>

      <FeaturesGrid />
      <HowItWorks />
    </>
  );
}
