import React from 'react';
import { Providers } from '@/components/providers';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { ShieldCheck, ArrowRightLeft, Sparkles, BookOpen } from 'lucide-react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <div className="min-h-screen bg-slate-950 text-slate-100 antialiased font-sans flex flex-col selection:bg-blue-500 selection:text-white">
        {/* Header Navigation */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <a href="#" className="flex items-center space-x-2 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300">
                  <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                    <ArrowRightLeft className="w-5 h-5 text-blue-400 group-hover:rotate-180 transition-transform duration-500" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-xl tracking-tight text-white flex items-center gap-1.5">
                    Crypto Bridge Pro
                    <span className="text-[10px] font-semibold uppercase tracking-widest px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      SaaS
                    </span>
                  </span>
                </div>
              </a>
            </div>

            {/* Nav links */}
            <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium text-slate-300">
              <a href="#exchanges" className="hover:text-blue-400 transition-colors">Exchanges</a>
              <a href="#how-it-works" className="hover:text-blue-400 transition-colors">How It Works</a>
              <a href="#security" className="hover:text-blue-400 transition-colors">Security</a>
              <a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</a>
              <a href="#faq" className="hover:text-blue-400 transition-colors">FAQ</a>
              <a href="#deployment" className="hover:text-blue-400 transition-colors flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-blue-300">
                <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                Vercel Guide
              </a>
            </nav>

            {/* Connect Wallet Button */}
            <div className="flex items-center space-x-4">
              <ConnectButton showBalance={false} chainStatus="icon" accountStatus="avatar" />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800/80 bg-slate-950 py-12 text-slate-400 text-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-4 md:col-span-1">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                    M
                  </div>
                  <span className="font-bold text-white text-lg">MetaToEx</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  The fastest, non-custodial 1-click crypto bridge from MetaMask or Trust Wallet directly to Binance, KuCoin, OKX, Bybit, and Coinbase deposit addresses.
                </p>
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>100% Non-Custodial & Audited Routing</span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">Supported Exchanges</h4>
                <ul className="space-y-2 text-xs">
                  <li><a href="#exchanges" className="hover:text-white transition-colors">Binance Bridge</a></li>
                  <li><a href="#exchanges" className="hover:text-white transition-colors">KuCoin Deposit</a></li>
                  <li><a href="#exchanges" className="hover:text-white transition-colors">OKX Direct Route</a></li>
                  <li><a href="#exchanges" className="hover:text-white transition-colors">Bybit Bridge</a></li>
                  <li><a href="#exchanges" className="hover:text-white transition-colors">Coinbase Wallet Send</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">Chains & Specs</h4>
                <ul className="space-y-2 text-xs">
                  <li><span className="text-slate-300">Ethereum Mainnet</span></li>
                  <li><span className="text-slate-300">Arbitrum One</span></li>
                  <li><span className="text-slate-300">Optimism Mainnet</span></li>
                  <li><span className="text-slate-300">Base L2</span></li>
                  <li><span className="text-slate-300">Polygon POS</span></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">Resources</h4>
                <ul className="space-y-2 text-xs">
                  <li><a href="#deployment" className="hover:text-white transition-colors">Vercel Deployment Checklist</a></li>
                  <li><a href="#faq" className="hover:text-white transition-colors">Web3 Transfer FAQ</a></li>
                  <li><a href="#security" className="hover:text-white transition-colors">Security Architecture</a></li>
                  <li><a href="#pricing" className="hover:text-white transition-colors">Pro Membership</a></li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
              <p>© {new Date().getFullYear()} MetaToEx Inc. All rights reserved. Non-custodial bridging technology.</p>
              <div className="flex space-x-6">
                <a href="#security" className="hover:text-slate-300">Privacy Policy</a>
                <a href="#security" className="hover:text-slate-300">Terms of Service</a>
                <a href="#deployment" className="hover:text-slate-300">Vercel Config</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Providers>
  );
}

