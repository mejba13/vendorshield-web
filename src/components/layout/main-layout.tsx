'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { Sidebar } from './sidebar';
import { Header } from './header';
import { useAuthStore } from '@/store/auth-store';
import { useAppStore } from '@/store/app-store';
import { cn } from '@/lib/utils';
import { mockUser } from '@/lib/mock-data';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { sidebarCollapsed, theme } = useAppStore();
  const { isAuthenticated, setUser, setLoading, isLoading } = useAuthStore();
  const router = useRouter();

  // Initialize with mock user for development (remove when API is ready)
  useEffect(() => {
    // Check for token in localStorage
    const token = localStorage.getItem('access_token');
    if (token) {
      // TODO: Validate token with API
      setUser(mockUser);
    }
    setLoading(false);
  }, [setUser, setLoading]);

  // Apply theme class to document
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // For development, auto-login with mock user
      // Remove this block when API is ready
      setUser(mockUser);
      localStorage.setItem('access_token', 'mock_token');
      // Uncomment below for real auth
      // router.push('/login');
    }
  }, [isLoading, isAuthenticated, router, setUser]);

  return (
    <>
      {/* Modern Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          >
            {/* Top progress bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-muted overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: '0%', x: '0%' }}
                animate={{
                  width: ['0%', '40%', '70%', '85%'],
                  x: ['0%', '0%', '0%', '0%'],
                }}
                transition={{
                  duration: 2.5,
                  ease: [0.25, 0.46, 0.45, 0.94] as const,
                  repeat: Infinity,
                }}
              />
            </div>

            {/* Center content */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col items-center gap-6"
            >
              {/* Logo */}
              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/20">
                  <ShieldCheck className="h-7 w-7 text-primary-foreground" />
                </div>
                <div className="absolute inset-0 rounded-2xl bg-primary/20 animate-ping" style={{ animationDuration: '2s' }} />
              </motion.div>

              {/* Brand */}
              <div className="flex flex-col items-center gap-1.5">
                <h1 className="text-lg font-semibold tracking-tight">VendorShield</h1>
                <p className="text-xs text-muted-foreground font-medium tracking-wide uppercase">
                  Loading your workspace
                </p>
              </div>

              {/* Inline progress bar */}
              <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary/80 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{
                    duration: 1.8,
                    ease: [0.25, 0.46, 0.45, 0.94] as const,
                    repeat: Infinity,
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* App Shell */}
      {!isLoading && (
        <div className="min-h-screen bg-background">
          <Sidebar />
          <Header />
          <main
            className={cn(
              'pt-16 transition-all duration-300 ease-in-out min-h-screen',
              sidebarCollapsed ? 'pl-[68px]' : 'pl-[260px]'
            )}
          >
            <div className="p-6">{children}</div>
          </main>
        </div>
      )}
    </>
  );
}
