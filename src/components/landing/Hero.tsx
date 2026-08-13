import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, Layers, Lock, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { TransferDashboard } from '@/components/TransferDashboard';

export function Hero() {
  const scrollToApp = () => {
    const el = document.getElementById('app-widget');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-slate-950">
      {/* Background Glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Text Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Top Announcement Tag */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 shadow-sm"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-blue-400 font-semibold">MetaToEx V2.0</span>
              <span className="text-slate-500">•</span>
              <span>Zero Slippage 1-Click Bridge</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]"
            >
              Bridge Crypto from <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">
                MetaMask or Trust Wallet
              </span> to Any Exchange
            </motion.h1>

            {/* Subheadline (Exact text as required) */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              Instant Crypto Transfer from MetaMask or Trust Wallet to Binance/KuCoin with 1-Click.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={scrollToApp}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-base shadow-xl shadow-blue-600/30 hover:shadow-blue-600/50 hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Launch App</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#how-it-works"
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-semibold text-base transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <span>How It Works</span>
              </a>
            </motion.div>

            {/* Feature Pills */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0 text-xs text-slate-400 font-medium"
            >
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/80 px-3 py-2 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Non-Custodial</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/80 px-3 py-2 rounded-lg">
                <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Sub-Second Routing</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/80 px-3 py-2 rounded-lg col-span-2 sm:col-span-1">
                <Lock className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Zero Private Key Access</span>
              </div>
            </motion.div>

            {/* Proof metrics */}
            <div className="pt-6 border-t border-slate-800/60 flex items-center justify-center lg:justify-start gap-8">
              <div>
                <p className="text-2xl font-black text-white">$140M+</p>
                <p className="text-xs text-slate-400">Total Transferred Volume</p>
              </div>
              <div className="w-px h-8 bg-slate-800" />
              <div>
                <p className="text-2xl font-black text-white">120,000+</p>
                <p className="text-xs text-slate-400">Successful 1-Clicks</p>
              </div>
              <div className="w-px h-8 bg-slate-800 hidden sm:block" />
              <div className="hidden sm:block">
                <p className="text-2xl font-black text-white">0.00%</p>
                <p className="text-xs text-slate-400">Fund Loss Rate</p>
              </div>
            </div>

          </div>

          {/* Right UI Mockup / Interactive Widget Container */}
          <div className="lg:col-span-5 relative" id="app-widget">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 opacity-20 blur-xl"></div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* App Badge Header */}
              <div className="mb-3 flex items-center justify-between text-xs font-medium px-2">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  Live App Sandbox
                </span>
                <span className="text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[11px]">
                  EVM Mainnet & Testnets Active
                </span>
              </div>

              {/* Render Transfer Dashboard Component directly in the Hero */}
              <TransferDashboard />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
