import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, CreditCard, ShieldCheck, Zap, ArrowRight, Loader2, Globe } from 'lucide-react';
import { useAccount } from 'wagmi';
import { getApiUrl } from '../../lib/api';

// ==============================================================================
// Crypto Bridge Pro - Pricing Table Component (Pure English)
// ==============================================================================

interface Plan {
  id: 'starter' | 'business' | 'vip';
  name: string;
  subtitle: string;
  priceUSD: number;
  priceMAD: number;
  popular?: boolean;
  network: string;
  gasQuota: string;
  badgeColor: string;
  features: string[];
}

const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Pro Starter',
    subtitle: 'Essential bridge access for Polygon & BSC Networks',
    priceUSD: 5,
    priceMAD: 50,
    network: 'Polygon (MATIC) + BSC (BNB)',
    gasQuota: '0.05 MATIC + 0.001 BNB Monthly Gas Tank',
    badgeColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    features: [
      '1-Click stablecoin transfers (USDT, USDC)',
      'Access to Polygon & BSC Networks',
      'Automated 1% Owner Fee Deduction',
      'Binance, KuCoin, OKX & Bybit Deposit Support',
      'Standard 24h Ticket Support',
      'Unlimited Monthly Bridge Transactions'
    ]
  },
  {
    id: 'business',
    name: 'Pro Business',
    subtitle: 'Optimized for L2 Rollups (Arbitrum, Optimism, Base)',
    priceUSD: 30,
    priceMAD: 300,
    popular: true,
    network: 'Arbitrum + Optimism + Base L2s',
    gasQuota: '0.005 L2 ETH Monthly Gas Tank',
    badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    features: [
      'Transfers on Arbitrum, Optimism, Base L2s + Polygon & BSC',
      'Automated 1% Owner Fee Deduction',
      'Automated 99% Direct CEX Forwarding',
      'Sub-cent Gas Fees & High Speed Block Times',
      'Server Gas Relayer Tank support',
      'Priority 24/7 Support via Email & Discord'
    ]
  },
  {
    id: 'vip',
    name: 'Pro VIP',
    subtitle: 'Full access to all Pro networks & custom VIP features',
    priceUSD: 100,
    priceMAD: 1000,
    network: 'All Networks (L2s, BSC, Polygon)',
    gasQuota: '0.01 ETH & 0.05 BNB Gas Tank',
    badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    features: [
      'All Networks Unlocked: Polygon, Arbitrum, Optimism, Base, BSC',
      'Automated 1% Owner Fee Deduction',
      'MEV Protection & Private Transaction Relayer',
      'High-Speed Priority RPC Nodes for fast execution',
      'Dedicated Gas Relayer quota across all supported chains',
      'VIP Telegram Channel & 1-on-1 Developer Access'
    ]
  }
];

export function PricingTable() {
  const { address } = useAccount();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [currency, setCurrency] = useState<'USD' | 'MAD'>('USD');

  const handleCheckout = async (planId: 'starter' | 'business' | 'vip') => {
    try {
      setLoadingPlan(planId);
      const res = await fetch(getApiUrl('/api/checkout'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          walletAddress: address || '0xUserWalletAddress',
          currency,
          plan: planId
        }),
      });
      const data = await res.json();
      
      // Save to localStorage so that the plan is immediately applied in the UI
      localStorage.setItem('demo_subscribed_plan', planId);
      window.dispatchEvent(new CustomEvent('plan-upgraded', { detail: { plan: planId } }));

      if (data.url) {
        // Show success alert and update UI instantly. Then redirect as a secondary action.
        alert(`🎉 Subscription Plan ${planId.toUpperCase()} Activated Successfully f Demo Mode!`);
        window.location.href = data.url;
      } else {
        alert(data.message || 'Subscription Plan Activated Successfully!');
        window.location.reload();
      }
    } catch (err: any) {
      console.error(err);
      alert('Error during PayPal checkout session creation.');
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section id="pricing" className="py-20 bg-slate-900/60 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Monthly Subscription Plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Flexible Subscription Plans (3 Pro Plans)
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Choose your subscription tier to unlock automated bridging across Polygon, Binance Smart Chain, or Ethereum Mainnet with Server Gas Relayer support.
          </p>

          {/* Currency Toggle Switch */}
          <div className="pt-2 flex justify-center">
            <div className="inline-flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800">
              <button
                onClick={() => setCurrency('USD')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  currency === 'USD' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                USD ($ Dollars)
              </button>
              <button
                onClick={() => setCurrency('MAD')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  currency === 'MAD' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                MAD (Dirhams)
              </button>
            </div>
          </div>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`rounded-2xl p-8 flex flex-col justify-between relative transition-all ${
                plan.popular 
                  ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-amber-500 shadow-2xl shadow-amber-500/10' 
                  : 'bg-slate-950 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-[11px] uppercase tracking-wider shadow-lg flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Most Popular
                </div>
              )}

              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-2xl font-black text-white tracking-tight">{plan.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 leading-snug">{plan.subtitle}</p>
                  </div>
                  <span className={`text-[11px] px-2.5 py-1 rounded-full font-semibold border ${plan.badgeColor}`}>
                    {plan.network.split(' ')[0]}
                  </span>
                </div>

                {/* Price Display */}
                <div className="my-6 flex items-baseline">
                  <span className="text-4xl font-black text-white tracking-tight">
                    {currency === 'USD' ? `$${plan.priceUSD}` : `${plan.priceMAD}`}
                  </span>
                  <span className="text-xl font-bold text-emerald-400 ml-1.5">
                    {currency === 'USD' ? 'USD' : 'MAD'}
                  </span>
                  <span className="text-slate-400 text-xs ml-1 font-medium">/ month</span>
                </div>

                {/* Network Badge */}
                <div className="mb-6 space-y-2">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs flex items-center gap-2.5">
                    <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                    <div>
                      <span className="text-slate-400 text-[10px] block font-medium">Unlocked Chain:</span>
                      <span className="font-bold text-white">{plan.network}</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs flex items-center gap-2.5">
                    <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <span className="text-slate-400 text-[10px] block font-medium">Gas Relayer Quota:</span>
                      <span className="font-semibold text-amber-300">{plan.gasQuota}</span>
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 pt-4 border-t border-slate-800/80 text-xs text-slate-300">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Included Plan Features:
                  </p>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Checkout Action Button */}
              <div className="mt-8">
                <button
                  onClick={() => handleCheckout(plan.id)}
                  disabled={loadingPlan === plan.id}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    plan.popular
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-lg shadow-amber-500/20'
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
                  }`}
                >
                  {loadingPlan === plan.id ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Redirecting to PayPal...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      <span>Subscribe Now with PayPal ({currency === 'USD' ? `$${plan.priceUSD}` : `${plan.priceMAD} MAD`})</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Guarantee */}
        <div className="mt-12 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Instant PayPal Subscriptions • Cancel Anytime • Non-Custodial Smart Contract Security</span>
        </div>

      </div>
    </section>
  );
}
