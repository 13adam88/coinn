import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, CheckSquare, Server, Database, Globe, Cpu, Copy, Check, Terminal, ExternalLink } from 'lucide-react';

export function VercelDeploymentGuide() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const envVars = [
    { name: 'VITE_WALLETCONNECT_PROJECT_ID', desc: 'Required for RainbowKit/WalletConnect modal', example: 'c4f...89a' },
    { name: 'DATABASE_URL', desc: 'PostgreSQL connection string (Neon or Supabase)', example: 'postgres://user:pass@ep-cool-123.us-east-2.aws.neon.tech/neondb?sslmode=require' },
    { name: 'STRIPE_SECRET_KEY', desc: 'Stripe backend API key for Pro billing', example: 'sk_live_51M...' },
    { name: 'STRIPE_WEBHOOK_SECRET', desc: 'Signing secret for Stripe webhook validation', example: 'whsec_...' },
    { name: 'RPC_URL_ETHEREUM', desc: 'Resilient Alchemy/Infura Mainnet RPC URL', example: 'https://eth-mainnet.g.alchemy.com/v2/YOUR-KEY' },
    { name: 'RPC_URL_ARBITRUM', desc: 'Arbitrum One RPC Endpoint', example: 'https://arb-mainnet.g.alchemy.com/v2/YOUR-KEY' },
  ];

  return (
    <section id="deployment" className="py-20 bg-slate-900 border-t border-slate-800 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            Vercel Launch Blueprint
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Vercel Web3 Deployment Checklist
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Follow this comprehensive deployment guide to launch MetaToEx on Vercel with zero-downtime production Web3 configurations.
          </p>
        </div>

        <div className="space-y-12">
          
          {/* Step 1: Env Vars */}
          <div className="bg-slate-950 rounded-2xl p-8 border border-slate-800 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold text-lg">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Server className="w-5 h-5 text-blue-400" />
                  Environment Variables Checklist (Vercel Dashboard)
                </h3>
                <p className="text-xs text-slate-400">
                  Configure these secrets in Vercel Project Settings &gt; Environment Variables:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {envVars.map((v) => (
                <div key={v.name} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div>
                    <span className="font-mono font-bold text-blue-400 text-sm block mb-1">
                      {v.name}
                    </span>
                    <span className="text-slate-400">{v.desc}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="bg-slate-950 px-3 py-1.5 rounded border border-slate-800 font-mono text-slate-300 text-[11px] truncate max-w-[240px]">
                      {v.example}
                    </code>
                    <button
                      onClick={() => copyToClipboard(v.name, v.name)}
                      className="p-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                      title="Copy Key Name"
                    >
                      {copiedKey === v.name ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ))}
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-300 text-xs">
                <strong>Reown / WalletConnect Domain Allowlist Note:</strong> If you specify a custom <code>VITE_WALLETCONNECT_PROJECT_ID</code> from cloud.reown.com or cloud.walletconnect.com, ensure you add your deployment URL (or <code>*.run.app</code> / custom domain) under <em>Project Settings &gt; Domain Allowlist</em> on cloud.reown.com, or leave domain restriction disabled during preview.
              </div>
            </div>
          </div>

          {/* Step 2: DB Migration */}
          <div className="bg-slate-950 rounded-2xl p-8 border border-slate-800 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center font-bold text-lg">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Database className="w-5 h-5 text-purple-400" />
                  Database Migrations (Neon / Supabase PostgreSQL)
                </h3>
                <p className="text-xs text-slate-400">
                  Provision a serverless PostgreSQL database on Neon.tech or Supabase and push the schema.
                </p>
              </div>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
              <div className="text-slate-400 flex items-center justify-between">
                <span>// Step 2.1: Run Drizzle / Prisma schema push in build step</span>
                <Terminal className="w-4 h-4 text-slate-500" />
              </div>
              <div className="bg-slate-950 p-3 rounded text-emerald-400 border border-slate-800">
                npm run db:push
              </div>
              <p className="text-slate-400 text-[11px] font-sans">
                In Vercel Build Command settings, append: <code className="text-white">npm run db:push && npm run build</code> to automatically apply migration steps on deploy.
              </p>
            </div>
          </div>

          {/* Step 3: Custom Domain & SSL */}
          <div className="bg-slate-950 rounded-2xl p-8 border border-slate-800 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold text-lg">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-emerald-400" />
                  Custom Domain & Web3 SSL Setup
                </h3>
                <p className="text-xs text-slate-400">
                  Secure domain records for Web3 wallet RPC whitelist origin requirements.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="font-bold text-white block">A Record (Root Domain)</span>
                <p className="text-slate-400">Type: <code className="text-blue-400 font-mono">A</code></p>
                <p className="text-slate-400">Name: <code className="text-blue-400 font-mono">@</code></p>
                <p className="text-slate-400">Value: <code className="text-emerald-400 font-mono">76.76.21.21</code> (Vercel Anycast)</p>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="font-bold text-white block">CNAME Record (Subdomain)</span>
                <p className="text-slate-400">Type: <code className="text-blue-400 font-mono">CNAME</code></p>
                <p className="text-slate-400">Name: <code className="text-blue-400 font-mono">www</code></p>
                <p className="text-slate-400">Value: <code className="text-emerald-400 font-mono">cname.vercel-dns.com</code></p>
              </div>
            </div>
          </div>

          {/* Step 4: Web3 Resilient Config */}
          <div className="bg-slate-950 rounded-2xl p-8 border border-slate-800 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-600/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold text-lg">
                4
              </div>
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-amber-400" />
                  Resilient RPC Failover & Viem Batching Configuration
                </h3>
                <p className="text-xs text-slate-400">
                  Prevent rate limits and dropped transactions with Viem fallback transports.
                </p>
              </div>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2 font-mono text-xs">
              <span className="text-slate-400">// Viem Fallback Transport Setup in src/lib/web3/wagmi.ts</span>
              <pre className="bg-slate-950 p-4 rounded text-slate-300 overflow-x-auto border border-slate-800 leading-relaxed text-[11px]">
{`import { fallback, http } from 'viem';
import { mainnet } from 'wagmi/chains';

export const resilientMainnetTransport = fallback([
  http(process.env.RPC_URL_ALCHEMY),
  http(process.env.RPC_URL_INFURA),
  http('https://cloudflare-eth.com'),
], {
  rank: true, // Auto-selects fastest responsive node
  retryCount: 3,
});`}
              </pre>
            </div>
          </div>

          {/* Step 5: Backend / Database */}
          <div className="bg-slate-950 rounded-2xl p-8 border border-slate-800 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-bold text-lg">
                5
              </div>
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Database className="w-5 h-5 text-indigo-400" />
                  Backend / Database (Ila knti ghat7tajo mn b3d)
                </h3>
                <p className="text-xs text-slate-400">
                  Integrate Supabase for a robust, free-tier backend (PostgreSQL + Auth + Storage).
                </p>
              </div>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-4 text-xs">
              <div className="text-slate-300">
                <strong className="text-white block mb-2">Why Supabase?</strong>
                Supabase offers an excellent free tier for new Web3 projects, giving you a full PostgreSQL database, user authentication (which you can link to Web3 wallets), and edge functions.
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950 p-4 rounded border border-slate-800 space-y-2">
                  <span className="font-bold text-indigo-400 block">1. Create Project</span>
                  <p className="text-slate-400">Go to <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">supabase.com</a> and start a new project for free.</p>
                </div>
                <div className="bg-slate-950 p-4 rounded border border-slate-800 space-y-2">
                  <span className="font-bold text-indigo-400 block">2. Add Env Vars</span>
                  <p className="text-slate-400">Add <code className="text-emerald-400 font-mono">SUPABASE_URL</code> and <code className="text-emerald-400 font-mono">SUPABASE_ANON_KEY</code> to your Vercel Environment Variables.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
