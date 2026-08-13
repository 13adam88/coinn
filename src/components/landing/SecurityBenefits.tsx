import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, KeyRound, Zap, Lock, Cpu, EyeOff, Check, Sparkles } from 'lucide-react';

export function SecurityBenefits() {
  const benefits = [
    {
      title: 'Non-Custodial Architecture',
      description: 'Your assets never touch a central wallet or custodial pool. MetaToEx directly routes transactions straight from your self-custody Web3 wallet to your CEX deposit address.',
      icon: ShieldCheck,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20',
    },
    {
      title: 'Zero Private Key Storage',
      description: 'We do not collect, request, or store seed phrases or private keys. You maintain 100% cryptographic authority over every transaction prompt.',
      icon: KeyRound,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20',
    },
    {
      title: 'Ultra-Fast Execution',
      description: 'Powered by Viem and gas-optimized RPC endpoints. Transactions sign instantly and broadcast directly to memory pools for lightning-fast block inclusion.',
      icon: Zap,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20',
    },
    {
      title: 'Address Checksum Protection',
      description: 'Automated EVM regex validation prevents costly typos and misrouted funds before wallet signing popups occur.',
      icon: Cpu,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/20',
    }
  ];

  return (
    <section id="security" className="py-20 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5" />
            Institutional Security
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Built for Maximum Security & Speed
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Trade with total peace of mind knowing your cryptographic keys remain strictly on your client device.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-slate-900/60 p-8 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-all flex items-start space-x-5 group"
              >
                <div className={`p-3.5 rounded-xl border ${benefit.bg} shrink-0`}>
                  <Icon className={`w-7 h-7 ${benefit.color}`} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Comparison Table / Key Differences */}
        <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-white text-center mb-6">
            MetaToEx vs Traditional Manual Transfer
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            {/* MetaToEx Column */}
            <div className="bg-blue-950/30 p-6 rounded-xl border border-blue-500/30 space-y-3">
              <span className="font-bold text-blue-400 uppercase tracking-wider text-xs block mb-2">
                ⚡ With MetaToEx
              </span>
              <div className="flex items-center gap-2 text-slate-200">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>1-Click direct execution</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Automated address checksum verification</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Built-in gas buffer estimation</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero custodial risk or middleman fees</span>
              </div>
            </div>

            {/* Manual Way */}
            <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3 text-slate-400">
              <span className="font-bold text-slate-500 uppercase tracking-wider text-xs block mb-2">
                🐢 Traditional Manual Copy-Paste
              </span>
              <div className="flex items-center gap-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Multiple window switching & manual copy-paste risk</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Clipboard malware address replacement danger</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Accidental gas undershooting & stuck transactions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Time consuming multi-step confirmation</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
