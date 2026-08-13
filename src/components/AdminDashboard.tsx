import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Users, ArrowRightLeft, Coins, Wallet, Server, 
  Copy, ExternalLink, RefreshCw, CheckCircle2, Shield, Activity, 
  DollarSign, CreditCard, Plus, Check, Play, AlertCircle
} from 'lucide-react';
import { getApiUrl } from '../lib/api';

interface Stats {
  totalDeposits: number;
  totalUsers: number;
  totalFeesUSD: number;
  totalSubscriptionsMAD: number;
  starterCount: number;
  businessCount: number;
  vipCount: number;
}

interface Deposit {
  id: string;
  userWallet: string;
  targetAddress: string;
  exchange: string;
  amount: string;
  asset: string;
  chainId: string;
  txHash: string;
  status: string;
  createdAt: string;
}

interface User {
  walletAddress: string;
  stripeCustomerId: string | null;
  isPro: boolean;
  planTier: string;
  transferCount: number;
}

interface OneInchSwap {
  id: string;
  timestamp: string;
  sourceToken: string;
  sourceAmount: string;
  targetToken: string;
  targetAmount: string;
  txHash: string;
  status: 'SUCCESS' | 'FAILED';
  rate: string;
}

interface AdminData {
  ownerWallet: string;
  serverWallet: string;
  serverGasBalances: {
    MATIC: number;
    BNB: number;
    ETH: number;
  };
  autoRefillEnabled: boolean;
  oneInchSwaps: OneInchSwap[];
  stats: Stats;
  deposits: Deposit[];
  users: User[];
}

export function AdminDashboard() {
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [toggling, setToggling] = useState(false);
  
  // Refill inputs
  const [refillCoin, setRefillCoin] = useState<'MATIC' | 'BNB' | 'ETH'>('MATIC');
  const [refillAmount, setRefillAmount] = useState('10');
  const [refilling, setRefilling] = useState(false);
  const [refillSuccess, setRefillSuccess] = useState(false);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch(getApiUrl('/api/admin/stats'));
      if (!res.ok) throw new Error('Failed to load admin stats');
      const json = await res.json();
      setData(json);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Error communicating with backend');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleCopy = (text: string, type: 'owner' | 'server') => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleToggleAutoRefill = async () => {
    if (!data || toggling) return;
    try {
      setToggling(true);
      const targetState = !data.autoRefillEnabled;
      const res = await fetch(getApiUrl('/api/admin/toggle-refill'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: targetState })
      });
      if (!res.ok) throw new Error('Failed to toggle auto refill');
      const json = await res.json();
      
      // Update local state and trigger refresh
      setData(prev => prev ? { ...prev, autoRefillEnabled: json.autoRefillEnabled } : null);
      fetchStats();
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setToggling(false);
    }
  };

  const handleRefillManual = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;

    const amt = parseFloat(refillAmount);
    if (isNaN(amt) || amt <= 0) return;

    try {
      setRefilling(true);
      const res = await fetch(getApiUrl('/api/admin/refill-tank-manual'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coin: refillCoin, amount: refillAmount })
      });
      if (!res.ok) throw new Error('Failed to manually refill gas tank');
      const json = await res.json();
      
      setData(prev => prev ? { ...prev, serverGasBalances: json.serverGasBalances } : null);
      setRefillSuccess(true);
      setTimeout(() => setRefillSuccess(false), 3000);
      fetchStats();
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setRefilling(false);
    }
  };

  if (loading && !data) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-slate-300">
        <RefreshCw className="w-8 h-8 animate-spin text-blue-500 mb-4" />
        <p className="font-medium text-sm">Loading admin analytics & system nodes...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center max-w-lg mx-auto my-12">
        <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
        <p className="text-red-400 font-bold mb-2">Failed to Connect Admin Node</p>
        <p className="text-slate-300 text-sm mb-4">{error || 'Server error'}</p>
        <button 
          onClick={fetchStats}
          className="px-4 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-lg hover:bg-slate-800 transition"
        >
          Try Connecting Again
        </button>
      </div>
    );
  }

  const { stats, deposits: history, users: userList } = data;

  return (
    <div className="space-y-8 text-slate-200">
      
      {/* Top Welcome Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h2 className="text-xl font-bold text-white tracking-tight">Khamis Admin Terminal</h2>
          </div>
          <p className="text-xs text-slate-400">
            Real-time bridge system telemetry, server gas relay gas tanks, and subscription tracking.
          </p>
        </div>
        <button 
          onClick={fetchStats}
          className="flex items-center gap-2 px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-lg hover:bg-slate-800 text-slate-300 active:scale-95 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Terminal</span>
        </button>
      </div>

      {/* 1inch Auto Refill Controller Card */}
      <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-1.5 z-10">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded">
              1inch API Integration
            </span>
            <span className={`h-2 w-2 rounded-full ${data.autoRefillEnabled ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
            <span className="text-xs text-slate-400 font-semibold">
              {data.autoRefillEnabled ? 'Automated Swap Router Active' : 'Automated Swaps Paused'}
            </span>
          </div>
          <h3 className="text-base font-bold text-white">Automated Gas Refill Engine</h3>
          <p className="text-xs text-slate-400 max-w-2xl">
            Monitors system gas levels in real-time. If gas drops below limits (BNB &lt; 1, MATIC &lt; 10, ETH &lt; 0.1), 
            the 1inch Router automatically executes a token swap using USDT from the **Owner Wallet** to top up the Relayer.
          </p>
        </div>

        {/* Toggle Switch */}
        <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 shrink-0 z-10">
          <span className={`text-xs font-bold ${data.autoRefillEnabled ? 'text-emerald-400' : 'text-slate-500'}`}>
            Auto Refill: {data.autoRefillEnabled ? 'ON' : 'OFF'}
          </span>
          <button
            onClick={handleToggleAutoRefill}
            disabled={toggling}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              data.autoRefillEnabled ? 'bg-emerald-500' : 'bg-slate-700'
            } ${toggling ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                data.autoRefillEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total subscription Revenue */}
        <div className="bg-gradient-to-b from-blue-950/40 to-slate-950 border border-slate-800/80 p-5 rounded-2xl shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all duration-300" />
          <div className="flex items-center gap-3 text-slate-400 text-xs font-medium mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <CreditCard className="w-4 h-4" />
            </div>
            <span>SaaS Plans Revenue</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-white">{stats.totalSubscriptionsMAD} MAD</h3>
            <p className="text-[11px] text-slate-400">
              From {stats.starterCount} Starter, {stats.businessCount} Biz, {stats.vipCount} VIP
            </p>
          </div>
        </div>

        {/* Total Owner Fee (1%) */}
        <div className="bg-gradient-to-b from-amber-950/20 to-slate-950 border border-slate-800/80 p-5 rounded-2xl shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all duration-300" />
          <div className="flex items-center gap-3 text-slate-400 text-xs font-medium mb-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <TrendingUp className="w-4 h-4" />
            </div>
            <span>1% Bridge Fee Profits</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-amber-400">${stats.totalFeesUSD.toFixed(3)} USD</h3>
            <p className="text-[11px] text-slate-400">Accumulated directly f-Owner Wallet</p>
          </div>
        </div>

        {/* Active Subscriber Base */}
        <div className="bg-gradient-to-b from-purple-950/20 to-slate-950 border border-slate-800/80 p-5 rounded-2xl shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-all duration-300" />
          <div className="flex items-center gap-3 text-slate-400 text-xs font-medium mb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Users className="w-4 h-4" />
            </div>
            <span>Total Registered Users</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-white">{stats.totalUsers} wallets</h3>
            <p className="text-[11px] text-slate-400">
              {userList.filter(u => u.isPro).length} users subscribed to Pro plans
            </p>
          </div>
        </div>

        {/* Total processed bridges */}
        <div className="bg-gradient-to-b from-emerald-950/20 to-slate-950 border border-slate-800/80 p-5 rounded-2xl shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all duration-300" />
          <div className="flex items-center gap-3 text-slate-400 text-xs font-medium mb-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <ArrowRightLeft className="w-4 h-4" />
            </div>
            <span>Bridge Transactions</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-white">{stats.totalDeposits} sends</h3>
            <p className="text-[11px] text-slate-400">100% confirmation success rate</p>
          </div>
        </div>

      </div>

      {/* Owner wallets information & Gas Relayer Management */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* System Wallets (Owner & Server Gas Relayer) */}
        <div className="lg:col-span-7 bg-slate-900/30 border border-slate-800/80 p-6 rounded-2xl space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-800/60">
            <Shield className="w-5 h-5 text-blue-400" />
            <h3 className="font-bold text-white text-sm uppercase tracking-wider">Secure Infrastructure Addresses</h3>
          </div>

          <div className="space-y-4">
            
            {/* Owner Fee Wallet */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/60">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-[10px] font-bold uppercase text-amber-400 tracking-wider bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                    OWNER WALLET
                  </span>
                  <p className="text-xs text-slate-300 mt-1">
                    Your wallet that receives the automated 1% fee on every single-click transfer.
                  </p>
                </div>
                <button 
                  onClick={() => handleCopy(data.ownerWallet, 'owner')}
                  className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition"
                >
                  {copiedText === 'owner' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <code className="block break-all bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-xs font-mono text-slate-300">
                {data.ownerWallet}
              </code>
            </div>

            {/* Server Relayer Gas Wallet */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/60">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-[10px] font-bold uppercase text-blue-400 tracking-wider bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">
                    SERVER RELAYER GAS WALLET
                  </span>
                  <p className="text-xs text-slate-300 mt-1">
                    This wallet contains native gas (MATIC, BNB, L2 ETH) used to automatically refuel Pro Plan users.
                  </p>
                </div>
                <button 
                  onClick={() => handleCopy(data.serverWallet, 'server')}
                  className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition"
                >
                  {copiedText === 'server' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <code className="block break-all bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-xs font-mono text-slate-300">
                {data.serverWallet}
              </code>
            </div>

          </div>
        </div>

        {/* Live Server Gas Relayer Tank */}
        <div className="lg:col-span-5 bg-slate-900/30 border border-slate-800/80 p-6 rounded-2xl space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800/60">
              <Server className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-white text-sm uppercase tracking-wider">Gas Relayer Tank Levels</h3>
            </div>

            <div className="mt-4 space-y-4">
              
              {/* MATIC */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-300">Polygon MATIC Tank</span>
                  <span className="text-emerald-400 font-bold">{data.serverGasBalances.MATIC} MATIC</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2 border border-slate-800 overflow-hidden">
                  <div 
                    className="bg-purple-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min((data.serverGasBalances.MATIC / 150) * 100, 100)}%` }} 
                  />
                </div>
              </div>

              {/* BNB */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-300">Binance BNB Tank</span>
                  <span className="text-emerald-400 font-bold">{data.serverGasBalances.BNB} BNB</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2 border border-slate-800 overflow-hidden">
                  <div 
                    className="bg-amber-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min((data.serverGasBalances.BNB / 10) * 100, 100)}%` }} 
                  />
                </div>
              </div>

              {/* ETH */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-300">L2s Ethereum (ETH) Tank</span>
                  <span className="text-emerald-400 font-bold">{data.serverGasBalances.ETH} ETH</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2 border border-slate-800 overflow-hidden">
                  <div 
                    className="bg-blue-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min((data.serverGasBalances.ETH / 2) * 100, 100)}%` }} 
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Interactive Simulated Refill Control */}
          <form onSubmit={handleRefillManual} className="mt-6 pt-4 border-t border-slate-800/60 space-y-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">
              Manual Relayer Fueling (Direct SQL Update):
            </span>
            <div className="flex gap-2">
              <select
                value={refillCoin}
                onChange={(e) => setRefillCoin(e.target.value as any)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-blue-500"
              >
                <option value="MATIC">MATIC</option>
                <option value="BNB">BNB</option>
                <option value="ETH">ETH</option>
              </select>
              
              <input
                type="number"
                step="any"
                value={refillAmount}
                onChange={(e) => setRefillAmount(e.target.value)}
                placeholder="Amount"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
              />

              <button
                type="submit"
                disabled={refilling}
                className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-lg text-xs font-bold shrink-0 transition flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                {refilling ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                <span>Fuel</span>
              </button>
            </div>
            
            {refillSuccess && (
              <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-400 font-medium flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>Gas balance added to Relayer Gas Tank and synced with DB successfully!</span>
              </div>
            )}
          </form>

        </div>

      </div>

      {/* Users Database list */}
      <div className="bg-slate-900/20 border border-slate-800/80 rounded-2xl overflow-hidden p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-purple-400" />
          <h3 className="font-bold text-white text-sm uppercase tracking-wider">Registered Wallets & Subscribers</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800/80 text-slate-400 font-medium">
                <th className="py-2.5 font-semibold">User Wallet Address</th>
                <th className="py-2.5 font-semibold text-center">Plan Tier</th>
                <th className="py-2.5 font-semibold text-center">Status</th>
                <th className="py-2.5 font-semibold text-right">Transactions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40 text-slate-300">
              {userList.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-4 text-center text-slate-500">
                    No registered wallets found in the database.
                  </td>
                </tr>
              ) : (
                userList.map((user) => (
                  <tr key={user.walletAddress} className="hover:bg-slate-900/30">
                    <td className="py-3 font-mono font-medium truncate max-w-[200px]">
                      {user.walletAddress}
                    </td>
                    <td className="py-3 text-center">
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        user.planTier === 'vip' ? 'bg-blue-500/10 text-blue-400' :
                        user.planTier === 'business' ? 'bg-amber-500/10 text-amber-400' :
                        user.planTier === 'starter' ? 'bg-purple-500/10 text-purple-400' :
                        'bg-slate-800/50 text-slate-400'
                      }`}>
                        {user.planTier}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      {user.isPro ? (
                        <span className="text-emerald-400 font-bold">Pro Active</span>
                      ) : (
                        <span className="text-slate-500">Free User</span>
                      )}
                    </td>
                    <td className="py-3 text-right font-mono text-slate-400">
                      {user.transferCount}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bridge Transaction Logs */}
      <div className="bg-slate-900/20 border border-slate-800/80 rounded-2xl overflow-hidden p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-400" />
          <h3 className="font-bold text-white text-sm uppercase tracking-wider">Bridge Transaction Logs</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800/80 text-slate-400 font-medium">
                <th className="py-2.5 font-semibold">Time</th>
                <th className="py-2.5 font-semibold">User Wallet</th>
                <th className="py-2.5 font-semibold text-center">Exchange</th>
                <th className="py-2.5 font-semibold text-center">Asset & Chain</th>
                <th className="py-2.5 font-semibold text-right">Amount</th>
                <th className="py-2.5 font-semibold text-center">Status</th>
                <th className="py-2.5 font-semibold text-right">TX Log</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40 text-slate-300">
              {history.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-slate-500">
                    No bridge transfers executed yet.
                  </td>
                </tr>
              ) : (
                history.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-900/30">
                    <td className="py-3 text-slate-400">
                      {new Date(tx.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="py-3 font-mono truncate max-w-[120px]">{tx.userWallet}</td>
                    <td className="py-3 text-center">
                      <span className="font-bold text-white">{tx.exchange}</span>
                    </td>
                    <td className="py-3 text-center">
                      <span className="bg-slate-800/60 px-2 py-0.5 rounded text-slate-300 font-medium font-mono">
                        {tx.asset} ({tx.chainId === '137' ? 'Polygon' : tx.chainId === '56' ? 'BSC' : 'L2'})
                      </span>
                    </td>
                    <td className="py-3 text-right font-bold text-slate-100 font-mono">
                      {tx.amount}
                    </td>
                    <td className="py-3 text-center">
                      <span className="text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <a 
                        href={`https://etherscan.io/tx/${tx.txHash}`} 
                        target="_blank" 
                        referrerPolicy="no-referrer"
                        className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300"
                      >
                        <span className="font-mono text-[11px]">{tx.txHash.substring(0, 8)}...</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 1inch Automated Swap Logs */}
      <div className="bg-slate-900/20 border border-slate-800/80 rounded-2xl overflow-hidden p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-emerald-400" />
            <h3 className="font-bold text-white text-sm uppercase tracking-wider">1inch Router Auto-Purchase Logs</h3>
          </div>
          <span className="text-[10px] uppercase font-mono font-bold text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
            Source Wallet: Owner Wallet
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800/80 text-slate-400 font-medium">
                <th className="py-2.5 font-semibold">Time</th>
                <th className="py-2.5 font-semibold">Source Swap</th>
                <th className="py-2.5 font-semibold text-center">Exchange Rate</th>
                <th className="py-2.5 font-semibold text-center">Acquired Gas Token</th>
                <th className="py-2.5 font-semibold text-center">Status</th>
                <th className="py-2.5 font-semibold text-right">1inch Call Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40 text-slate-300">
              {!data.oneInchSwaps || data.oneInchSwaps.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-500">
                    No automated 1inch token swaps executed yet. Gas levels are currently healthy.
                  </td>
                </tr>
              ) : (
                data.oneInchSwaps.map((swap) => (
                  <tr key={swap.id} className="hover:bg-slate-900/30">
                    <td className="py-3 text-slate-400">
                      {new Date(swap.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="py-3 font-semibold text-rose-400">
                      -{swap.sourceAmount} {swap.sourceToken}
                    </td>
                    <td className="py-3 text-center text-slate-300 font-mono font-medium">
                      {swap.rate}
                    </td>
                    <td className="py-3 text-center">
                      <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded font-bold font-mono">
                        +{swap.targetAmount} {swap.targetToken}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <span className="text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                        {swap.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <a 
                        href={`https://etherscan.io/tx/${swap.txHash}`} 
                        target="_blank" 
                        referrerPolicy="no-referrer"
                        className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300"
                      >
                        <span className="font-mono text-[11px]">{swap.txHash.substring(0, 10)}...</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
