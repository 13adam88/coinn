import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, ShieldAlert, Sparkles } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQS: FAQItem[] = [
  {
    category: 'Security',
    question: 'Does MetaToEx ever hold or take custody of my crypto?',
    answer: 'No. MetaToEx is 100% non-custodial. All transfers are constructed directly on your client device and signed securely inside your Web3 wallet. Funds travel straight from your address to your target exchange deposit address on the blockchain.'
  },
  {
    category: 'Exchanges',
    question: 'Which exchanges and networks are supported?',
    answer: 'We support 1-click deposit routing for Binance, KuCoin, OKX, Bybit, Coinbase, and Kraken. Supported chains include Ethereum Mainnet, Arbitrum One, Optimism, Base L2, Polygon POS, and BNB Smart Chain.'
  },
  {
    category: 'Execution',
    question: 'How does MetaToEx prevent sending to invalid or wrong-format addresses?',
    answer: 'MetaToEx runs real-time regex checksum validation and contract bytecode checks on any address you paste. If an address fails EVM format validation, the "Transfer Funds" button is automatically disabled to prevent accidental fund loss.'
  },
  {
    category: 'Speed & Gas',
    question: 'How fast are transactions processed and what are the gas fees?',
    answer: 'Transfers are broadcast directly to the blockchain mempool in sub-seconds. Once signed in your wallet, block confirmation depends on the selected network (e.g., ~12s on Ethereum Mainnet, ~1s on Arbitrum/Base). Gas fees are paid directly to network validators; MetaToEx charges zero extra hidden markup on standard transfers.'
  },
  {
    category: 'Pricing',
    question: 'What is the difference between Free Tier and Pro Tier?',
    answer: 'The Free Tier allows up to $10,000 in monthly bridging volume with standard gas estimation. MetaToEx Pro ($29/mo) unlocks unlimited bridging volume, Flashbot MEV frontrunning protection, priority multi-RPC failovers, and 24/7 dedicated support.'
  },
  {
    category: 'Compatibility',
    question: 'Can I use MetaToEx with mobile wallets or hardware wallets?',
    answer: 'Yes! MetaToEx integrates RainbowKit and WalletConnect v2. You can use MetaMask Mobile, Trust Wallet, Ledger via MetaMask, Trezor, Coinbase Wallet, or any WalletConnect compatible application on desktop or mobile.'
  }
];

export function FAQAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Web3 Transfer FAQ
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Everything you need to know about 1-click Web3 Wallet to Exchange transfers.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.question}
                className="bg-slate-900/80 rounded-xl border border-slate-800 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-white hover:text-blue-400 transition-colors focus:outline-none cursor-pointer"
                >
                  <span className="text-base sm:text-lg flex items-center gap-3">
                    <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono font-normal">
                      {faq.category}
                    </span>
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-blue-400' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-slate-800/60 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Support CTA */}
        <div className="mt-12 p-6 bg-slate-900/50 rounded-2xl border border-slate-800 text-center space-y-3">
          <p className="text-slate-300 text-sm">
            Have a question that isn't answered here?
          </p>
          <a
            href="#deployment"
            className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 hover:text-blue-300 underline"
          >
            <span>Read our Vercel Launch & Web3 Config Guide</span>
          </a>
        </div>

      </div>
    </section>
  );
}
