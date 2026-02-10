'use client';

import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ShieldAlert,
  Lock,
  Globe,
  TrendingUp,
  Newspaper,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { MonitoringEvent } from '@/types';

const eventIcons: Record<string, React.ElementType> = {
  vulnerability_found: ShieldAlert,
  ssl_expiry: Lock,
  breach_detected: AlertTriangle,
  dns_change: Globe,
  security_rating_change: TrendingUp,
  news_alert: Newspaper,
  certificate_issue: Lock,
};

const severityConfig = {
  critical: {
    badge: 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/20',
    dot: 'bg-red-500',
    glow: 'shadow-[0_0_8px_hsl(0,84%,60%,0.3)]',
  },
  high: {
    badge: 'bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/20',
    dot: 'bg-orange-500',
    glow: 'shadow-[0_0_8px_hsl(25,95%,53%,0.3)]',
  },
  medium: {
    badge: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/20',
    dot: 'bg-amber-500',
    glow: '',
  },
  low: {
    badge: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    dot: 'bg-emerald-500',
    glow: '',
  },
};

interface ThreatFeedProps {
  events: MonitoringEvent[];
  vendorNames: Record<string, string>;
}

export function ThreatFeed({ events, vendorNames }: ThreatFeedProps) {
  return (
    <div className="space-y-1">
      {events.map((event, index) => {
        const Icon = eventIcons[event.type] || AlertTriangle;
        const config = severityConfig[event.severity];
        const isUrgent = event.severity === 'critical' || event.severity === 'high';

        return (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.4,
              delay: index * 0.1,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            whileHover={{ x: 4, backgroundColor: 'hsl(var(--accent) / 0.5)' }}
            className="group relative flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-colors"
          >
            {/* Severity indicator line */}
            <div className="flex flex-col items-center gap-1 pt-0.5">
              <div className={`relative ${config.dot} rounded-full`}>
                <div className={`status-dot ${isUrgent ? 'live' : ''} ${config.dot}`} />
              </div>
              {index < events.length - 1 && (
                <div className="w-px flex-1 bg-border/50 min-h-[20px]" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex items-center gap-2">
                <div className={`flex items-center justify-center w-7 h-7 rounded-lg bg-muted/80 ${isUrgent ? config.glow : ''}`}>
                  <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
                <Badge
                  variant="outline"
                  className={`text-[10px] px-1.5 py-0 h-4 font-semibold uppercase tracking-wider border ${config.badge}`}
                >
                  {event.severity}
                </Badge>
              </div>
              <p className="text-sm font-medium leading-snug line-clamp-1 group-hover:text-primary transition-colors">
                {event.title}
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium">{vendorNames[event.vendorId] || 'Unknown'}</span>
                <span className="opacity-40">|</span>
                <span>{formatRelativeTime(event.detectedAt)}</span>
              </div>
            </div>

            {/* Hover arrow */}
            <motion.div
              className="opacity-0 group-hover:opacity-100 pt-2"
              transition={{ duration: 0.15 }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="text-muted-foreground"
              >
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
