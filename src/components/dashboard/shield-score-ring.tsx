'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { AnimatedCounter } from './animated-counter';

interface ShieldScoreRingProps {
  score: number;
  maxScore?: number;
  label?: string;
}

export function ShieldScoreRing({
  score,
  maxScore = 100,
  label = 'Security Posture',
}: ShieldScoreRingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const percentage = (score / maxScore) * 100;

  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (percentage / 100) * circumference;

  const getScoreColor = () => {
    if (percentage >= 75) return { stroke: 'hsl(160, 84%, 39%)', glow: 'glow-green' };
    if (percentage >= 50) return { stroke: 'hsl(38, 92%, 50%)', glow: 'glow-amber' };
    return { stroke: 'hsl(0, 84%, 60%)', glow: 'glow-red' };
  };

  const { stroke, glow } = getScoreColor();

  return (
    <div ref={ref} className="flex flex-col items-center gap-3">
      <div className={`relative ${glow} rounded-full`}>
        <svg width="200" height="200" viewBox="0 0 200 200" className="arc-glow">
          {/* Background track */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Score arc */}
          <motion.circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={stroke}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset: strokeOffset } : {}}
            transition={{ duration: 2, ease: [0.34, 1.56, 0.64, 1] }}
            transform="rotate(-90 100 100)"
          />
          {/* Gradient overlay for arc */}
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor={stroke} />
            </linearGradient>
          </defs>
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5, type: 'spring', stiffness: 200 }}
          >
            <ShieldCheck className="h-7 w-7 text-primary mb-1" />
          </motion.div>
          <AnimatedCounter
            value={score}
            suffix="%"
            className="text-3xl font-bold tracking-tight"
            duration={2}
          />
        </div>
      </div>
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
    </div>
  );
}
