import React, { useState } from 'react';
import { Hero } from '@/components/landing/Hero';
import { SupportedPlatforms } from '@/components/landing/SupportedPlatforms';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { SecurityBenefits } from '@/components/landing/SecurityBenefits';
import { PricingTable } from '@/components/landing/PricingTable';
import { FAQAccordion } from '@/components/landing/FAQAccordion';
import { VercelDeploymentGuide } from '@/components/landing/VercelDeploymentGuide';
import { AdminDashboard } from '@/components/AdminDashboard';
import { Shield, ArrowLeft, Terminal } from 'lucide-react';

export default function HomePage() {
  const [isAdminMode, setIsAdminMode] = useState(false);

  const toggleAdminMode = () => {
    setIsAdminMode(!isAdminMode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isAdminMode) {
    return (
      <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
        {/* Admin Header controls */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 w-full">
          <button
            onClick={toggleAdminMode}
            className="group inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded-xl text-xs font-bold transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Public Bridge</span>
          </button>
        </div>

        {/* Main Admin Console Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <AdminDashboard />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 relative">
      {/* Section 1: Hero Section */}
      <Hero />

      {/* Section 2: Supported Platforms Grid */}
      <SupportedPlatforms />

      {/* Section 3: How It Works (3 Steps) */}
      <HowItWorks />

      {/* Section 4: Security & Benefits Section */}
      <SecurityBenefits />

      {/* Section 5: Pricing Table */}
      <PricingTable />

      {/* Section 6: FAQ Accordion */}
      <FAQAccordion />

      {/* Section 7: Vercel Deployment Guide & Checklist */}
      <VercelDeploymentGuide />

      {/* Floating Admin Portal Button */}
      <button
        onClick={toggleAdminMode}
        title="Open Admin Terminal"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs rounded-full shadow-lg shadow-blue-500/30 hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all duration-300 border border-white/10 cursor-pointer"
      >
        <Shield className="w-4 h-4 animate-pulse" />
        <span>Admin Terminal</span>
      </button>
    </div>
  );
}
