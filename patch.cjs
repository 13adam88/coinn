const fs = require('fs');
let code = fs.readFileSync('src/components/TransferDashboard.tsx', 'utf8');

// Replace TOKENS_BY_NETWORK block
code = code.replace(/const TOKENS_BY_NETWORK:.*?};/s, `const TOKENS_BY_NETWORK: Record<string, { symbol: string; name: string; address?: \`0x\${string}\` }[]> = {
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
  '1': [
    { symbol: 'ETH', name: 'Ethereum' },
    { symbol: 'USDT', address: '0xdAC17F958D2ee523a2206206994597C13D831ec7', name: 'Tether USD' },
    { symbol: 'USDC', address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', name: 'USD Coin' },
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

const CHEAPEST_NETWORK_ORDER = ['137', '42161', '10', '8453', '56', '11155111', '1'];
`);

// Replace the useReadContracts block
const blockToReplace = /const currentNetworkTokens.*?const selectedTokenObj = availableTokens\.find\(t => t\.symbol === selectedTokenSymbol\) \|\| availableTokens\[0\];/s;
code = code.replace(blockToReplace, `const currentNetworkTokens = TOKENS_BY_NETWORK[networkId] || TOKENS_BY_NETWORK['137'];
  const selectedTokenObj = currentNetworkTokens.find(t => t.symbol === selectedTokenSymbol) || currentNetworkTokens[0];`);

// Fix Token Selector Map
code = code.replace(/\{availableTokens\.map\(\(t\) => \(/g, '{ALL_UNIQUE_TOKENS.map((t) => (');

// Remove handleNetworkChange resetting selected token, actually, let's keep it resetting or not.
// Wait, the user wants: "select token -> network changes automatically"
// So we need a custom handleTokenChange.

// We need to inject handleTokenChange before handleNetworkChange
code = code.replace(/\/\/ Network Switch Handler/, `// Token Change Handler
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

  // Network Switch Handler`);

code = code.replace(/<Select value=\{selectedTokenObj\?\.symbol\} onValueChange=\{setSelectedTokenSymbol\}>/g, '<Select value={selectedTokenSymbol || "USDT"} onValueChange={handleTokenChange}>');

// Also update the label text
code = code.replace(/1\. Select Coin \(Auto-Detected\)/g, '1. Select Coin');

fs.writeFileSync('src/components/TransferDashboard.tsx', code);
