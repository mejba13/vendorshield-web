'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import {
  Star,
  ArrowRight,
  ShieldCheck,
  ExternalLink,
  MessageCircle,
  Users2,
  Quote,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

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

/* ─── Testimonials ─── */
const testimonials = [
  {
    quote:
      'VendorShield reduced our assessment cycle from weeks to days. The AI scoring is remarkably accurate and our board loves the reports.',
    name: 'Sarah Mitchell',
    role: 'CISO',
    company: 'Meridian Health',
    initials: 'SM',
    color: 'bg-blue-500/15 text-blue-400',
    borderHover: 'hover:border-blue-500/20',
  },
  {
    quote:
      'The real-time monitoring caught a critical vulnerability in one of our key vendors before it became a breach. That alone justified the investment.',
    name: 'James Park',
    role: 'VP of Security',
    company: 'Atlas Financial',
    initials: 'JP',
    color: 'bg-emerald-500/15 text-emerald-400',
    borderHover: 'hover:border-emerald-500/20',
  },
  {
    quote:
      'Finally, a TPRM platform that actually saves time instead of creating more work. The AI questionnaire automation is a game-changer.',
    name: 'Elena Rodriguez',
    role: 'Compliance Director',
    company: 'Nexus Systems',
    initials: 'ER',
    color: 'bg-violet-500/15 text-violet-400',
    borderHover: 'hover:border-violet-500/20',
  },
];

function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-20 md:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.015] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs text-primary font-semibold uppercase tracking-[0.15em] mb-4">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] leading-tight mb-4">
            Trusted by{' '}
            <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
              Security Leaders
            </span>
          </h2>
          <p className="text-muted-foreground/70 leading-relaxed">
            See why hundreds of organizations choose VendorShield to protect
            their vendor ecosystem.
          </p>
        </FadeIn>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <div
                className={cn(
                  'group relative rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm p-6 h-full',
                  'transition-all duration-500',
                  t.borderHover
                )}
              >
                {/* Quote icon */}
                <Quote className="h-8 w-8 text-primary/[0.08] mb-4" />

                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="h-3.5 w-3.5 fill-amber-400/80 text-amber-400/80"
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm text-white/50 leading-relaxed mb-6 group-hover:text-white/65 transition-colors duration-300">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/[0.04]">
                  <div
                    className={cn(
                      'flex items-center justify-center w-9 h-9 rounded-full text-xs font-bold',
                      t.color
                    )}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white/80 leading-tight">
                      {t.name}
                    </p>
                    <p className="text-xs text-white/30 leading-tight">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ─── */
const ctaBenefits = [
  'No credit card required',
  '14-day free trial',
  'Cancel anytime',
];

function CtaSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          className="relative rounded-2xl border border-white/[0.06] overflow-hidden"
        >
          {/* Background layers */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.06] via-transparent to-cyan-500/[0.04]" />
          <div className="absolute inset-0 mesh-gradient opacity-30" />

          {/* Decorative orbs */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-52 h-52 bg-cyan-500/[0.06] rounded-full blur-[80px] pointer-events-none" />

          {/* Subtle grid overlay */}
          <div className="absolute inset-0 grid-bg opacity-20" />

          <div className="relative text-center px-6 py-16 md:py-20">
            {/* Shield icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-blue-600 shadow-xl shadow-primary/30 mb-6"
            >
              <ShieldCheck className="h-7 w-7 text-white" />
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] leading-tight mb-4 max-w-2xl mx-auto">
              Ready to Transform Your{' '}
              <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                Vendor Risk Management
              </span>
              ?
            </h2>

            <p className="text-white/40 leading-relaxed max-w-lg mx-auto mb-8">
              Join 500+ organizations using AI-powered intelligence to protect
              their vendor ecosystem. Start your free 14-day trial today.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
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
                Schedule Demo
              </Button>
            </div>

            {/* Benefits list */}
            <div className="flex flex-wrap items-center justify-center gap-6">
              {ctaBenefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-1.5 text-xs text-white/30"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400/50" />
                  {benefit}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
const footerLinks = {
  Product: ['Features', 'Pricing', 'Security', 'Integrations', 'API'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Resources: ['Documentation', 'Support', 'Community', 'Changelog'],
  Legal: ['Privacy', 'Terms', 'Cookies', 'GDPR'],
};

const socialIcons = [MessageCircle, Users2, ExternalLink];

function Footer() {
  return (
    <footer className="border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary shadow-sm shadow-primary/20">
                <ShieldCheck className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-sm tracking-tight text-white/90">
                VendorShield
              </span>
            </Link>
            <p className="text-xs text-white/30 leading-relaxed max-w-[200px]">
              AI-powered third-party risk management for modern enterprises.
            </p>
            <div className="flex items-center gap-2.5">
              {socialIcons.map((Icon, i) => (
                <button
                  key={i}
                  className="flex items-center justify-center w-8 h-8 rounded-lg border border-white/[0.06] text-white/30 hover:text-white/60 hover:border-white/[0.1] hover:bg-white/[0.03] transition-all duration-200"
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-3">
              <p className="text-[10px] font-semibold text-white/25 uppercase tracking-[0.15em]">
                {category}
              </p>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/35 hover:text-white/70 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} VendorShield AI. All rights
            reserved.
          </p>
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
        </div>
      </div>
    </footer>
  );
}

/* ─── Export Combined ─── */
export function TrustSection() {
  return (
    <>
      <TestimonialsSection />
      <CtaSection />
      <Footer />
    </>
  );
}
