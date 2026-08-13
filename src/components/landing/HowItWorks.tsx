import React from 'react';
import { motion } from 'motion/react';
import { Wallet, Building2, Send, CheckCircle2, ArrowRight } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Connect Web3 Wallet',
      subtext: 'Step 1: Connect Wallet',
      description: 'Connect your MetaMask, Trust Wallet, or any WalletConnect compatible browser extension wallet in 1 click. No registration or KYC required.',
      icon: Wallet,
      color: 'from-amber-500 to-orange-500',
      badge: 'Instant Auth',
      details: ['Supports MetaMask, Trust Wallet, Coinbase Wallet', 'Zero account registration', 'Multi-chain wallet auto-detection']
    },
    {
      number: '02',
      title: 'Choose Exchange & Paste Address',
      subtext: 'Step 2: Choose Exchange & Paste Deposit Address',
      description: 'Select target CEX (Binance, KuCoin, OKX, Bybit) and paste your exchange deposit address. Our contract auto-validates EVM checksums.',
      icon: Building2,
      color: 'from-blue-500 to-indigo-500',
      badge: 'Smart Validation',
      details: ['Automatic EVM address format validation', 'Asset type selection (Native or ERC-20)', 'Gas estimate & max balance helper']
    },
    {
      number: '03',
      title: 'One-Click Confirm & Transfer',
      subtext: 'Step 3: One-click Confirm & Transfer',
      description: 'Click confirm to broadcast transaction directly onto the blockchain. Funds land safely in your exchange deposit account.',
      icon: Send,
      color: 'from-emerald-500 to-teal-500',
      badge: '1-Click Execution',
      details: ['Direct transaction routing without wrappers', 'Real-time mining state indicator', 'On-chain transaction hash verification']
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-900/50 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            3-Step Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How MetaToEx Works
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Eliminate complex cross-wallet manual transfers with our streamlined 1-click Web3 bridging process.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative bg-slate-950 rounded-2xl p-8 border border-slate-800 hover:border-slate-700 transition-all duration-300 flex flex-col justify-between group shadow-xl"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${step.color} p-0.5 shadow-lg`}>
                      <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <span className="font-mono text-3xl font-black text-slate-700 group-hover:text-blue-500/40 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <span className="text-[11px] font-semibold text-blue-400 uppercase tracking-widest block mb-1">
                    {step.subtext}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Bullet checklist */}
                  <div className="space-y-2 pt-4 border-t border-slate-900">
                    {step.details.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 flex items-center gap-2 text-xs font-semibold text-slate-400 group-hover:text-white transition-colors">
                  <span>Learn more about step {idx + 1}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-blue-400" />
                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
