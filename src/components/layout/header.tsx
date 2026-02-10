'use client';

import { Bell, Search, Moon, Sun, Command } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/store/app-store';
import { cn } from '@/lib/utils';

const notifications = [
  {
    title: 'Critical CVE detected',
    description: 'Okta - CVE-2024-12345 requires immediate attention',
    severity: 'critical' as const,
    time: '2m ago',
  },
  {
    title: 'Assessment due soon',
    description: 'Datadog assessment due in 5 days',
    severity: 'medium' as const,
    time: '1h ago',
  },
  {
    title: 'Certificate expiring',
    description: 'Salesforce SOC 2 expires in 30 days',
    severity: 'high' as const,
    time: '3h ago',
  },
];

const severityDot: Record<string, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-amber-500',
  low: 'bg-emerald-500',
};

export function Header() {
  const { sidebarCollapsed, theme, setTheme } = useAppStore();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-30 h-16',
        'bg-background/60 backdrop-blur-xl border-b border-border/40',
        'transition-all duration-300 ease-in-out',
        sidebarCollapsed ? 'left-[68px]' : 'left-[260px]'
      )}
    >
      <div className="flex h-full items-center justify-between px-6">
        {/* Search */}
        <button className="flex items-center gap-3 h-9 px-4 rounded-xl bg-muted/50 hover:bg-muted/80 border border-border/40 transition-colors w-full max-w-sm group">
          <Search className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <span className="text-sm text-muted-foreground flex-1 text-left">
            Search vendors, risks...
          </span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-background/80 border border-border/50 text-[10px] font-medium text-muted-foreground/70">
            <Command className="h-2.5 w-2.5" />K
          </kbd>
        </button>

        {/* Right side actions */}
        <div className="flex items-center gap-1.5 ml-4">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="h-9 w-9 rounded-xl hover:bg-muted/80"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative h-9 w-9 rounded-xl hover:bg-muted/80"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-0">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/40">
                <DropdownMenuLabel className="p-0 text-sm font-semibold">
                  Notifications
                </DropdownMenuLabel>
                <Badge
                  variant="secondary"
                  className="text-[10px] h-5 px-1.5 font-semibold"
                >
                  {notifications.length} new
                </Badge>
              </div>
              <div className="py-1">
                {notifications.map((notif, i) => (
                  <DropdownMenuItem
                    key={i}
                    className="flex items-start gap-3 px-4 py-3 cursor-pointer focus:bg-accent/60"
                  >
                    <div className={cn('w-2 h-2 rounded-full mt-1.5 shrink-0', severityDot[notif.severity])} />
                    <div className="flex-1 min-w-0 space-y-0.5">
                      <p className="text-sm font-medium leading-tight">{notif.title}</p>
                      <p className="text-xs text-muted-foreground leading-snug line-clamp-1">
                        {notif.description}
                      </p>
                    </div>
                    <span className="text-[10px] text-muted-foreground/60 shrink-0 pt-0.5">
                      {notif.time}
                    </span>
                  </DropdownMenuItem>
                ))}
              </div>
              <DropdownMenuSeparator className="m-0" />
              <DropdownMenuItem className="justify-center py-2.5 text-xs text-primary font-medium cursor-pointer">
                View all notifications
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
