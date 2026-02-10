'use client';

import { useEffect } from 'react';
import { HeroSection } from '@/components/landing/hero-section';
import { FeaturesSection } from '@/components/landing/features-section';
import { TrustSection } from '@/components/landing/trust-section';

export default function LandingPage() {
  // Force dark mode for the landing page
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <HeroSection />
      <FeaturesSection />
      <TrustSection />
    </div>
  );
}
