'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Building2,
  ClipboardCheck,
  AlertTriangle,
  Shield,
  Activity,
  FileText,
  Settings,
  PanelLeftClose,
  PanelLeft,
  ShieldCheck,
  Sparkles,
  LogOut,
  ChevronDown,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAppStore } from '@/store/app-store';
import { useAuthStore } from '@/store/auth-store';
import { useRouter } from 'next/navigation';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

/* ─── Navigation Config ─── */
const mainNav = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Vendors', href: '/vendors', icon: Building2 },
  { name: 'Assessments', href: '/assessments', icon: ClipboardCheck },
  { name: 'Risks', href: '/risks', icon: AlertTriangle },
  { name: 'Compliance', href: '/compliance', icon: Shield },
  { name: 'Monitoring', href: '/monitoring', icon: Activity },
];

const bottomNav = [
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useAppStore();
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`
    : 'U';

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-screen flex flex-col',
          'bg-card backdrop-blur-2xl border-r border-border/50',
          'transition-[width] duration-300 ease-out',
          sidebarCollapsed ? 'w-[68px]' : 'w-[260px]'
        )}
      >
        {/* Ambient gradient wash — echoes the dashboard's mesh-gradient */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-none">
          <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-primary/[0.06] to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/40 to-transparent" />
        </div>

        {/* ──── Brand ──── */}
        <div
          className={cn(
            'relative flex items-center shrink-0 h-16',
            sidebarCollapsed ? 'justify-center px-3' : 'justify-between pl-4 pr-3'
          )}
        >
          <Link href="/dashboard" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/30 transition-all duration-300 group-hover:shadow-primary/50 group-hover:scale-105">
                <ShieldCheck className="h-[18px] w-[18px] text-primary-foreground" />
              </div>
              {/* Logo ambient glow */}
              <div className="absolute -inset-1 rounded-xl bg-primary/20 blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </div>
            <AnimatePresence mode="wait">
              {!sidebarCollapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -4 }}
                  transition={{ duration: 0.15 }}
                  className="flex flex-col"
                >
                  <span className="font-bold text-[15px] tracking-tight leading-tight">
                    VendorShield
                  </span>
                  <span className="text-[10px] font-medium text-primary/60 tracking-wider uppercase leading-tight">
                    AI Platform
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </Link>

          <AnimatePresence mode="wait">
            {!sidebarCollapsed && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.1 }}
                onClick={toggleSidebar}
                className="flex items-center justify-center h-7 w-7 rounded-lg text-muted-foreground/30 hover:text-muted-foreground hover:bg-accent/60 transition-all duration-150"
              >
                <PanelLeftClose className="h-4 w-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Gradient separator */}
        <div className="relative mx-4 h-px">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-border/60 to-transparent" />
        </div>

        {/* ──── Navigation ──── */}
        <nav className="relative flex-1 overflow-y-auto overflow-x-hidden px-2.5 pt-4 pb-3">
          {/* Section label */}
          <AnimatePresence mode="wait">
            {!sidebarCollapsed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[10px] font-semibold text-muted-foreground/35 uppercase tracking-[0.12em] px-3 mb-2"
              >
                Navigation
              </motion.p>
            )}
          </AnimatePresence>

          <div className="space-y-0.5">
            {mainNav.map((item) => (
              <NavItem
                key={item.name}
                item={item}
                isActive={pathname === item.href || pathname.startsWith(item.href + '/')}
                collapsed={sidebarCollapsed}
              />
            ))}
          </div>

          {/* Gradient separator */}
          <div className="my-4 mx-2">
            <div className="h-px bg-gradient-to-r from-transparent via-border/40 to-transparent" />
          </div>

          {/* Section label */}
          <AnimatePresence mode="wait">
            {!sidebarCollapsed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[10px] font-semibold text-muted-foreground/35 uppercase tracking-[0.12em] px-3 mb-2"
              >
                System
              </motion.p>
            )}
          </AnimatePresence>

          <div className="space-y-0.5">
            {bottomNav.map((item) => (
              <NavItem
                key={item.name}
                item={item}
                isActive={pathname === item.href || pathname.startsWith(item.href + '/')}
                collapsed={sidebarCollapsed}
              />
            ))}
          </div>
        </nav>

        {/* ──── Upgrade Banner ──── */}
        <AnimatePresence mode="wait">
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative mx-2.5 mb-3"
            >
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gradient-to-r from-primary/[0.12] via-primary/[0.06] to-transparent border border-primary/[0.15] hover:border-primary/30 hover:from-primary/[0.18] transition-all duration-300 group overflow-hidden">
                {/* Shimmer on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/[0.06] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />

                <div className="relative flex items-center justify-center w-7 h-7 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors shrink-0">
                  <Zap className="h-3.5 w-3.5 text-primary" />
                </div>
                <div className="relative flex-1 text-left min-w-0">
                  <p className="text-[12px] font-semibold leading-tight truncate">
                    Upgrade to Pro
                  </p>
                  <p className="text-[10px] text-muted-foreground/40 leading-tight mt-0.5">
                    Advanced AI analysis
                  </p>
                </div>
                <Sparkles className="relative h-3.5 w-3.5 text-primary/40 group-hover:text-primary/80 transition-colors shrink-0" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom gradient separator */}
        <div className={cn('h-px', sidebarCollapsed ? 'mx-2' : 'mx-3')}>
          <div className="h-full bg-gradient-to-r from-transparent via-border/50 to-transparent" />
        </div>

        {/* ──── User Profile ──── */}
        <div className={cn('relative shrink-0', sidebarCollapsed ? 'p-2' : 'p-2.5')}>
          {sidebarCollapsed ? (
            <div className="flex flex-col items-center gap-1.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={toggleSidebar}
                    className="flex items-center justify-center w-full h-9 rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    <PanelLeft className="h-4 w-4 text-muted-foreground/40" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={8}>
                  Expand
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="flex items-center justify-center w-full h-9 rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="relative">
                      <Avatar className="h-7 w-7 ring-1 ring-border/60">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback className="bg-primary/15 text-primary text-[10px] font-bold">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-card shadow-[0_0_6px_theme(colors.emerald.500/0.5)]" />
                    </div>
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={8}>
                  {user ? `${user.firstName} ${user.lastName}` : 'User'}
                </TooltipContent>
              </Tooltip>
            </div>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-xl hover:bg-accent/50 transition-all duration-200 group">
                  <div className="relative shrink-0">
                    <Avatar className="h-8 w-8 ring-1 ring-border/60">
                      <AvatarImage src={user?.avatar} />
                      <AvatarFallback className="bg-primary/15 text-primary text-[11px] font-bold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-card shadow-[0_0_6px_theme(colors.emerald.500/0.5)]" />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-[13px] font-medium truncate leading-tight">
                      {user ? `${user.firstName} ${user.lastName}` : 'User'}
                    </p>
                    <p className="text-[11px] text-muted-foreground/45 truncate capitalize leading-tight">
                      {user?.role.replace('_', ' ') || 'Guest'}
                    </p>
                  </div>
                  <ChevronDown className="h-3 w-3 text-muted-foreground/25 shrink-0 group-hover:text-muted-foreground/50 transition-colors" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                side="top"
                className="w-[232px] mb-1"
              >
                <div className="px-3 py-2.5">
                  <p className="text-sm font-medium">
                    {user ? `${user.firstName} ${user.lastName}` : 'User'}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {user?.email || 'user@example.com'}
                  </p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer text-destructive focus:text-destructive"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-3.5 w-3.5" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </aside>
    </TooltipProvider>
  );
}

/* ─── Nav Item ─── */
interface NavItemProps {
  item: { name: string; href: string; icon: React.ElementType };
  isActive: boolean;
  collapsed: boolean;
}

function NavItem({ item, isActive, collapsed }: NavItemProps) {
  const Icon = item.icon;

  const content = (
    <Link
      href={item.href}
      className={cn(
        'group relative flex items-center gap-3 rounded-lg text-[13px] font-medium transition-all duration-200 overflow-hidden',
        isActive
          ? 'text-foreground'
          : 'text-muted-foreground/65 hover:text-foreground hover:bg-accent/50',
        collapsed ? 'justify-center p-2' : 'px-3 py-2'
      )}
    >
      {/* Active state: gradient fill + accent bar */}
      {isActive && (
        <motion.div
          layoutId="sidebar-active-pill"
          className="absolute inset-0"
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          style={{ zIndex: 0 }}
        >
          <div
            className={cn(
              'absolute inset-0 rounded-lg',
              collapsed
                ? 'bg-primary/[0.12] border border-primary/[0.15]'
                : 'bg-gradient-to-r from-primary/[0.14] via-primary/[0.06] to-transparent border border-primary/[0.1]'
            )}
          />
          {/* Left accent bar with glow */}
          {!collapsed && (
            <div
              className="absolute left-0 top-[6px] bottom-[6px] w-[3px] rounded-full bg-primary"
              style={{
                boxShadow: '0 0 8px hsl(var(--primary) / 0.6), 0 0 16px hsl(var(--primary) / 0.2)',
              }}
            />
          )}
        </motion.div>
      )}

      <div
        className={cn(
          'relative z-10 flex items-center justify-center shrink-0 transition-colors duration-200',
          isActive
            ? 'text-primary'
            : 'text-muted-foreground/50 group-hover:text-muted-foreground'
        )}
      >
        <Icon
          className={cn(
            'shrink-0',
            collapsed ? 'h-[18px] w-[18px]' : 'h-4 w-4'
          )}
        />
      </div>

      <AnimatePresence mode="wait">
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -4 }}
            transition={{ duration: 0.12 }}
            className="relative z-10 truncate"
          >
            {item.name}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent side="right" sideOffset={10}>
          <span className="text-xs font-medium">{item.name}</span>
        </TooltipContent>
      </Tooltip>
    );
  }

  return content;
}
