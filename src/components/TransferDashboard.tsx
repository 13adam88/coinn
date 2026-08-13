import React, { useState, useEffect } from 'react';
import { useAccount, useBalance, useSwitchChain } from 'wagmi';
import { isAddress } from 'viem';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, AlertCircle, CheckCircle2, ArrowRight, Sparkles, Wallet, Lock, ShieldCheck, Send, Fuel, Zap } from 'lucide-react';
import { getApiUrl } from '../lib/api';

// ==============================================================================
// Crypto Bridge Pro - Transfer Dashboard Component (Pure English)
// ==============================================================================

const EXCHANGES = ['Binance', 'KuCoin', 'OKX', 'Bybit', 'Coinbase', 'Kraken'];

const TOKENS_BY_NETWORK: Record<string, { symbol: string; name: string; address?: `0x${string}` }[]> = {
  '137': [
    { symbol: 'MATIC', name: 'Polygon MATIC' },
    { symbol: 'USDT', address: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F', name: 'Tether USD' },
    { symbol: 'USDC', address: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359', name: 'USD Coin' },
  ],
  '42161': [
    { symbol: 'ETH', name: 'Arbitrum ETH' },
    { symbol: 'USDT', address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9', name: 'Tether USD' },
    { symbol: 'USDC', address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831', name: 'USD Coin' },
  ],
  '10': [
    { symbol: 'ETH', name: 'Optimism ETH' },
    { symbol: 'USDT', address: '0x94b008aA00579c1307B0EF2c499aD98a8ce58e58', name: 'Tether USD' },
    { symbol: 'USDC', address: '0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85', name: 'USD Coin' },
  ],
  '8453': [
    { symbol: 'ETH', name: 'Base ETH' },
    { symbol: 'USDC', address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', name: 'USD Coin' },
  ],
  '56': [
    { symbol: 'BNB', name: 'BNB' },
    { symbol: 'USDT', address: '0x55d398326f99059fF775485246999027B3197955', name: 'Tether USD' },
    { symbol: 'USDC', address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d', name: 'USD Coin' },
  ],
  '11155111': [
    { symbol: 'ETH', name: 'Sepolia ETH' },
  ]
};

const ALL_UNIQUE_TOKENS = [
  { symbol: 'USDT', name: 'Tether USD' },
  { symbol: 'USDC', name: 'USD Coin' },
  { symbol: 'ETH', name: 'Ethereum' },
  { symbol: 'MATIC', name: 'Polygon MATIC' },
  { symbol: 'BNB', name: 'Binance Coin' },
];

const CHEAPEST_NETWORK_ORDER = ['137', '42161', '10', '8453', '56', '11155111'];


export function TransferDashboard() {
  const { address, isConnected, chain } = useAccount();
  const { chains, switchChain } = useSwitchChain();
  
  // State variables
  const [networkId, setNetworkId] = useState<string>('137'); // 137 = Polygon by default
  const [exchange, setExchange] = useState<string>('Binance');
  const [selectedTokenSymbol, setSelectedTokenSymbol] = useState<string>('');
  const [depositAddress, setDepositAddress] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [addressError, setAddressError] = useState<string>('');
  
  // User Subscription Plan status fetched from server
  const [userPlan, setUserPlan] = useState<'free' | 'starter' | 'business' | 'vip'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('demo_subscribed_plan');
      if (saved) return saved as any;
    }
    return 'free';
  });
  const [loadingStatus, setLoadingStatus] = useState<boolean>(false);

  // Auto Gas Refill states
  const [isRefillingGas, setIsRefillingGas] = useState<boolean>(false);
  const [gasRefillMessage, setGasRefillMessage] = useState<string | null>(null);
  
  // Transfer Execution states
  const [isSending, setIsSending] = useState<boolean>(false);
  const [txResult, setTxResult] = useState<{
    success: boolean;
    txHash?: string;
    feeAmount?: string;
    netAmountSent?: string;
    error?: string;
  } | null>(null);

  const currentNetworkTokens = TOKENS_BY_NETWORK[networkId] || TOKENS_BY_NETWORK['137'];
  const selectedTokenObj = currentNetworkTokens.find(t => t.symbol === selectedTokenSymbol) || currentNetworkTokens[0];

  // Wagmi Balance Hook for Selected Token
  const { data: balanceData } = useBalance({ 
    address,
    token: selectedTokenObj?.address
  });

  // Listen to instant custom events for plan upgrades (perfect for iframe sandbox testing)
  useEffect(() => {
    const handleUpgrade = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail?.plan) {
        setUserPlan(customEvent.detail.plan);
      }
    };
    window.addEventListener('plan-upgraded', handleUpgrade);
    return () => window.removeEventListener('plan-upgraded', handleUpgrade);
  }, []);

  // Fetch User Plan from server
  useEffect(() => {
    // If a plan is saved locally, ensure it is set as a fallback
    const saved = localStorage.getItem('demo_subscribed_plan');
    if (saved) {
      setUserPlan(saved as any);
    }

    if (address) {
      setLoadingStatus(true);
      fetch(getApiUrl(`/api/user/status/${address}`))
        .then(res => res.json())
        .then(data => {
          if (data.planTier && data.planTier !== 'free') {
            setUserPlan(data.planTier);
            localStorage.setItem('demo_subscribed_plan', data.planTier);
          }
        })
        .catch(err => console.error('Error fetching plan status:', err))
        .finally(() => setLoadingStatus(false));
    }
  }, [address]);

  // Set initial network based on connected chain
  useEffect(() => {
    if (chain) {
      setNetworkId(chain.id.toString());
    }
  }, [chain]);

  // Validate Binance/KuCoin Deposit Address (EVM Format)
  useEffect(() => {
    if (depositAddress && !isAddress(depositAddress)) {
      setAddressError('Invalid EVM deposit address format. Please check your exchange address.');
    } else {
      setAddressError('');
    }
  }, [depositAddress]);

  // Token Change Handler
  const handleTokenChange = (symbol: string) => {
    setSelectedTokenSymbol(symbol);
    
    // Find networks supporting this token
    const networksForToken = Object.keys(TOKENS_BY_NETWORK).filter(netId => 
      TOKENS_BY_NETWORK[netId].some(t => t.symbol === symbol)
    );
    
    // Find cheapest
    const autoNetwork = CHEAPEST_NETWORK_ORDER.find(netId => networksForToken.includes(netId));
    
    if (autoNetwork && autoNetwork !== networkId) {
      setNetworkId(autoNetwork);
      const targetChainId = parseInt(autoNetwork);
      if (switchChain && chain?.id !== targetChainId) {
        switchChain({ chainId: targetChainId });
      }
    }
  };

  // Network Switch Handler
  const handleNetworkChange = (value: string) => {
    setNetworkId(value);
    
    const targetChainId = parseInt(value);
    if (switchChain && chain?.id !== targetChainId) {
      switchChain({ chainId: targetChainId });
    }
  };

  // Set MAX amount
  const setMaxAmount = () => {
    if (balanceData) {
      const maxVal = Number(balanceData.formatted) * 0.98; // Leave 2% buffer for gas
      setAmount(maxVal > 0 ? maxVal.toFixed(6).replace(/\.?0+$/, '') : '0');
    }
  };

  // Auto Refill Gas Handler
  const handleAutoGasRefill = async () => {
    if (!isConnected || !address) return;
    try {
      setIsRefillingGas(true);
      setGasRefillMessage(null);

      const res = await fetch(getApiUrl('/api/gas/auto-refill'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userWallet: address,
          network: networkId
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setGasRefillMessage(data.message);
      } else {
        setGasRefillMessage('Failed to auto-refill gas from server wallet.');
      }
    } catch (err: any) {
      console.error(err);
      setGasRefillMessage('Network error connecting to gas relayer server.');
    } finally {
      setIsRefillingGas(false);
    }
  };

  // 1% Fee and 99% Payout calculation
  const numAmount = parseFloat(amount || '0');
  const feeAmount = (numAmount * 0.01).toFixed(6); // 1% Fee to Owner
  const netAmount = (numAmount * 0.99).toFixed(6); // 99% to Binance/KuCoin

  // Main Send Transfer Handler
  const handleSendTransfer = async () => {
    if (!isConnected || !address) return;
    if (!depositAddress || addressError) return;
    if (!amount || isNaN(numAmount) || numAmount <= 0) return;

    try {
      setIsSending(true);
      setTxResult(null);

      // Call Backend Transfer API
      const response = await fetch(getApiUrl('/api/transfer/execute'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userWallet: address,
          targetCexAddress: depositAddress,
          amount,
          network: networkId,
          exchange,
          asset: selectedTokenObj.symbol
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setTxResult({
          success: true,
          txHash: data.txHash,
          feeAmount: data.feeAmount,
          netAmountSent: data.netAmountSent
        });
      } else {
        setTxResult({
          success: false,
          error: data.error || 'Transaction execution failed.'
        });
      }
    } catch (err: any) {
      console.error(err);
      setTxResult({
        success: false,
        error: err.message || 'Server connection error occurred.'
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Card className="w-full max-w-xl mx-auto shadow-2xl bg-slate-950 border-slate-800 text-slate-100">
      <CardHeader className="border-b border-slate-900 pb-4">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-2xl font-black text-white flex items-center gap-2">
              <Send className="w-5 h-5 text-blue-500" />
              Crypto Bridge Pro
            </CardTitle>
            <CardDescription className="text-xs text-slate-400 mt-1">
              Instant Non-Custodial Transfer from MetaMask or Trust Wallet to Centralized Exchanges
            </CardDescription>
          </div>
          {/* User Plan Badge */}
          <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border ${
            userPlan === 'vip' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
            userPlan === 'business' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
            userPlan === 'starter' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' :
            'bg-slate-800 text-slate-400 border-slate-700'
          }`}>
            Plan: {userPlan.toUpperCase()}
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        {/* 1. Network & Exchange Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Token Selector */}
          <div className="space-y-2">
            <Label className="text-xs font-bold text-slate-300">1. Select Coin</Label>
            <Select value={selectedTokenSymbol || "USDT"} onValueChange={handleTokenChange}>
              <SelectTrigger className="w-full bg-slate-900 text-white border-slate-800 font-bold rounded-lg h-11 px-3 cursor-pointer">
                <SelectValue placeholder="Select Coin" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-800 text-slate-100">
                {ALL_UNIQUE_TOKENS.map((t) => (
                  <SelectItem key={t.symbol} value={t.symbol} className="hover:bg-slate-800 font-medium cursor-pointer">
                    {t.name} ({t.symbol})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Network Selector */}
          <div className="space-y-2">
            <Label className="text-xs font-bold text-slate-300">2. Select Network</Label>
            <Select value={networkId} onValueChange={handleNetworkChange} disabled={!isConnected}>
              <SelectTrigger className="w-full bg-slate-900 text-white border-slate-800 font-bold rounded-lg h-11 px-3 cursor-pointer">
                <SelectValue placeholder="Select Network" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-800 text-slate-100">
                <SelectItem value="137" className="hover:bg-slate-800 font-medium cursor-pointer">
                  Polygon Network
                </SelectItem>
                <SelectItem value="42161" className="hover:bg-slate-800 font-medium cursor-pointer">
                  Arbitrum One
                </SelectItem>
                <SelectItem value="10" className="hover:bg-slate-800 font-medium cursor-pointer">
                  Optimism Mainnet
                </SelectItem>
                <SelectItem value="8453" className="hover:bg-slate-800 font-medium cursor-pointer">
                  Base L2
                </SelectItem>
                <SelectItem value="56" className="hover:bg-slate-800 font-medium cursor-pointer">
                  BSC - Binance Chain
                </SelectItem>
                <SelectItem value="11155111" className="hover:bg-slate-800 font-medium cursor-pointer">
                  Sepolia Testnet
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Exchange Selector */}
          <div className="space-y-2">
            <Label className="text-xs font-bold text-slate-300">3. Target Exchange</Label>
            <Select value={exchange} onValueChange={setExchange}>
              <SelectTrigger className="w-full bg-slate-900 text-white border-slate-800 font-bold rounded-lg h-11 px-3 cursor-pointer">
                <SelectValue placeholder="Select Exchange" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-800 text-slate-100">
                {EXCHANGES.map((ex) => (
                  <SelectItem key={ex} value={ex} className="hover:bg-slate-800 font-medium cursor-pointer">
                    {ex}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

        </div>

        {/* Gas Relayer Auto Top-Up Section */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
                <Fuel className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Server Gas Relayer Tank</span>
                <span className="text-[10px] text-slate-400 block">Auto cover & refill gas fees directly from server wallet</span>
              </div>
            </div>
            <Button
              type="button"
              size="sm"
              onClick={handleAutoGasRefill}
              disabled={!isConnected || isRefillingGas}
              className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold h-8 px-3 rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              {isRefillingGas ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Refill Gas...
                </>
              ) : (
                <>
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  Refill Gas
                </>
              )}
            </Button>
          </div>
          {gasRefillMessage && (
            <div className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/40 border border-emerald-900/60 p-2 rounded-lg flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{gasRefillMessage}</span>
            </div>
          )}
        </div>

        {/* 2. Binance/KuCoin Deposit Address Input */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label className="text-xs font-bold text-slate-300">
              4. {exchange} Deposit Address
            </Label>
            <button
              type="button"
              onClick={() => setDepositAddress('0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045')}
              className="text-[11px] text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              Demo Address
            </button>
          </div>
          <Input
            placeholder="0x... (Paste your Binance, KuCoin, or Exchange deposit address)"
            value={depositAddress}
            onChange={(e) => setDepositAddress(e.target.value)}
            className={`font-mono bg-slate-900 border-slate-800 text-white h-11 ${
              addressError ? 'border-red-500' : ''
            }`}
          />
          {addressError && <p className="text-xs text-red-400 font-medium">{addressError}</p>}
        </div>

        {/* 3. Amount Input & Max Button */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label className="text-xs font-bold text-slate-300">5. Amount</Label>
            {isConnected && balanceData && (
              <span className="text-xs text-slate-400">
                Balance: {Number(balanceData.formatted).toFixed(4)} {balanceData.symbol}
              </span>
            )}
          </div>
          <div className="relative">
            <Input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="pr-16 font-mono text-lg bg-slate-900 border-slate-800 text-white h-12"
            />
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={setMaxAmount}
              className="absolute right-1 top-1 bottom-1 h-auto text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white"
            >
              MAX
            </Button>
          </div>
        </div>

        {/* 4. Automated 1% Fee & 99% Breakdown Display */}
        {numAmount > 0 && (
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Total Transfer Amount:</span>
              <span className="font-mono text-white font-bold">{numAmount} {selectedTokenObj.symbol}</span>
            </div>
            <div className="flex justify-between text-amber-400">
              <span>Platform Fee (1% Owner Fee):</span>
              <span className="font-mono font-bold">-{feeAmount} {selectedTokenObj.symbol}</span>
            </div>
            <div className="flex justify-between text-emerald-400 text-sm font-bold pt-2 border-t border-slate-800">
              <span>Net Amount Delivered to {exchange} (99%):</span>
              <span className="font-mono">{netAmount} {selectedTokenObj.symbol}</span>
            </div>
          </div>
        )}

        {/* Status Alerts */}
        {txResult && !txResult.success && (
          <Alert variant="destructive" className="bg-red-950/50 border-red-900 text-red-200">
            <AlertCircle className="h-4 w-4 text-red-400" />
            <AlertTitle>Transfer Failed</AlertTitle>
            <AlertDescription className="text-xs">{txResult.error}</AlertDescription>
          </Alert>
        )}

        {txResult && txResult.success && (
          <Alert className="bg-emerald-950/50 border-emerald-800 text-emerald-200">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <AlertTitle className="text-emerald-400 font-bold">Transfer Completed Successfully!</AlertTitle>
            <AlertDescription className="text-xs space-y-1 mt-2">
              <p>Sent {txResult.netAmountSent} directly to your {exchange} deposit address.</p>
              <p className="font-mono text-[10px] text-slate-400 break-all">Hash: {txResult.txHash}</p>
            </AlertDescription>
          </Alert>
        )}

      </CardContent>

      <CardFooter className="flex flex-col gap-3 border-t border-slate-900 pt-4">
        {/* Main Send Transfer Button */}
        <Button
          onClick={handleSendTransfer}
          disabled={!isConnected || !depositAddress || !!addressError || !amount || numAmount <= 0 || isSending}
          className="w-full h-14 text-lg font-black bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-xl shadow-blue-600/20 cursor-pointer rounded-xl transition-all"
        >
          {isSending ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Executing Bridge Transfer...
            </>
          ) : !isConnected ? (
            <>
              <Wallet className="mr-2 h-5 w-5" />
              Connect Wallet First
            </>
          ) : (
            <>
              Send Transfer (Send 99% with 1% Fee)
              <ArrowRight className="ml-2 h-5 w-5" />
            </>
          )}
        </Button>

        {/* Security Note */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Non-custodial smart contract routing. 1% platform fee auto-deducted.</span>
        </div>
      </CardFooter>
    </Card>
  );
}
