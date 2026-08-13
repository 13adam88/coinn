import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Shield, Search, Zap, Clock, AlertCircle } from 'lucide-react';

interface Exchange {
  name: string;
  badge: string;
  color: string;
  bgGlow: string;
  minDeposit: string;
  avgTime: string;
  chains: string[];
  status: 'Instant' | 'Active' | 'Fast';
  description: string;
}

const EXCHANGES: Exchange[] = [
  {
    name: 'Binance',
    badge: 'Popular',
    color: 'from-amber-400 to-yellow-500',
    bgGlow: 'bg-amber-500/10',
    minDeposit: '0.0001 ETH',
    avgTime: '< 15 secs',
    chains: ['Ethereum', 'BNB Smart Chain', 'Arbitrum', 'Optimism', 'Polygon', 'Base'],
    status: 'Instant',
    description: 'Direct 1-click memo & smart address verification for Binance CEX deposits.'
  },
  {
    name: 'KuCoin',
    badge: 'High Speed',
    color: 'from-emerald-400 to-teal-500',
    bgGlow: 'bg-emerald-500/10',
    minDeposit: '0.0005 ETH',
    avgTime: '< 30 secs',
    chains: ['Ethereum', 'Arbitrum', 'Optimism', 'Polygon', 'KCC'],
    status: 'Instant',
    description: 'Automated ERC-20 token contract matching for seamless KuCoin funding.'
  },
  {
    name: 'OKX',
    badge: 'Zero Delay',
    color: 'from-slate-200 to-slate-400',
    bgGlow: 'bg-slate-500/10',
    minDeposit: '0.0001 ETH',
    avgTime: '< 10 secs',
    chains: ['Ethereum', 'OKT Chain', 'Arbitrum', 'Polygon', 'Base'],
    status: 'Instant',
    description: 'Ultra-low gas batching support with OKX multi-chain deposit routing.'
  },
  {
    name: 'Bybit',
    badge: 'Top Rated',
    color: 'from-yellow-400 to-amber-600',
    bgGlow: 'bg-amber-500/10',
    minDeposit: '0.001 ETH',
    avgTime: '< 20 secs',
    chains: ['Ethereum', 'Arbitrum', 'Optimism', 'Base', 'Mantle'],
    status: 'Active',
    description: 'Direct EVM transfer execution with pre-flight deposit address validation.'
  },
  {
    name: 'Coinbase',
    badge: 'US Regulated',
    color: 'from-blue-400 to-blue-600',
    bgGlow: 'bg-blue-500/10',
    minDeposit: '0.00001 ETH',
    avgTime: '< 12 secs',
    chains: ['Ethereum', 'Base L2', 'Polygon', 'Arbitrum', 'Optimism'],
    status: 'Instant',
    description: 'Optimized for Coinbase & Base L2 fast 1-click deposit routing.'
  },
  {
    name: 'Kraken',
    badge: 'Secure',
    color: 'from-purple-400 to-indigo-600',
    bgGlow: 'bg-purple-500/10',
    minDeposit: '0.001 ETH',
    avgTime: '< 40 secs',
    chains: ['Ethereum', 'Polygon', 'Arbitrum', 'Optimism'],
    status: 'Fast',
    description: 'Enterprise security routing with automated checksum verification.'
  }
];

export function SupportedPlatforms() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedChain, setSelectedChain] = useState<string>('All');

  const filteredExchanges = EXCHANGES.filter((ex) => {
    const matchesSearch = ex.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ex.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesChain = selectedChain === 'All' || ex.chains.includes(selectedChain);
    return matchesSearch && matchesChain;
  });

  return (
    <section id="exchanges" className="py-20 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            Integrations & Exchanges
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Supported Centralized Exchanges
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            MetaToEx bridges your Web3 wallet directly to major centralized exchange deposit addresses without middleman custody or unnecessary steps.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
          {/* Search bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search exchange..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Chain filter pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 text-xs">
            {['All', 'Ethereum', 'Arbitrum', 'Optimism', 'Base', 'Polygon'].map((chain) => (
              <button
                key={chain}
                onClick={() => setSelectedChain(chain)}
                className={`px-3 py-1.5 rounded-lg font-bold text-xs whitespace-nowrap transition-all ${
                  selectedChain === chain
                    ? 'bg-white text-slate-950 shadow-md shadow-white/10'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {chain}
              </button>
            ))}
          </div>
        </div>

        {/* Exchanges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExchanges.map((ex, idx) => (
            <motion.div
              key={ex.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group relative bg-slate-900/80 hover:bg-slate-900 rounded-2xl p-6 border border-slate-800/80 hover:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/5 flex flex-col justify-between"
            >
              <div>
                {/* Top header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg text-white shadow-inner bg-gradient-to-br ${ex.color}`}>
                      {ex.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg flex items-center gap-2">
                        {ex.name}
                      </h3>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        Avg Time: {ex.avgTime}
                      </span>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {ex.status}
                  </span>
                </div>

                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  {ex.description}
                </p>

                {/* Specs */}
                <div className="space-y-2 mb-4 bg-slate-950/60 p-3 rounded-lg border border-slate-800/60 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Min Deposit:</span>
                    <span className="font-mono text-slate-200">{ex.minDeposit}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Pre-flight Checks:</span>
                    <span className="text-emerald-400 font-medium">Verified Format</span>
                  </div>
                </div>

                {/* Supported chains */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Supported Networks
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ex.chains.map((chain) => (
                      <span
                        key={chain}
                        className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px] font-mono border border-slate-700/50"
                      >
                        {chain}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-blue-400 group-hover:text-blue-300">
                <span>Start Transfer to {ex.name}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {filteredExchanges.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-sm">
            No exchange found matching your filters. Try selecting "All" networks.
          </div>
        )}

      </div>
    </section>
  );
}
