// ==============================================================================
// Crypto Bridge Pro - Smart Contract ABI & Configuration
// ==============================================================================
// Had l-fichier kay7to3i 3la l-ABI dyal Smart Contract "CryptoBridgePro"
// w 3anaween l-contracts f kulla réseau (Polygon, BSC, Ethereum)
// ==============================================================================

export const CRYPTO_BRIDGE_PRO_ABI = [
  {
    "inputs": [
      { "internalType": "address payable", "name": "_ownerWallet", "type": "address" }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "address", "name": "userWallet", "type": "address" },
      { "indexed": true, "internalType": "address", "name": "cexDepositAddress", "type": "address" },
      { "indexed": false, "internalType": "uint256", "name": "totalAmount", "type": "uint256" },
      { "indexed": false, "internalType": "uint256", "name": "netAmountSent", "type": "uint256" },
      { "indexed": false, "internalType": "uint256", "name": "feeAmount", "type": "uint256" },
      { "indexed": false, "internalType": "string", "name": "networkName", "type": "string" },
      { "indexed": false, "internalType": "uint256", "name": "timestamp", "type": "uint256" }
    ],
    "name": "BridgeTransferExecuted",
    "type": "event"
  },
  {
    "inputs": [
      { "internalType": "address payable", "name": "_cexDepositAddress", "type": "address" },
      { "internalType": "string", "name": "_networkName", "type": "string" }
    ],
    "name": "bridgeNativeCoin",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "address", "name": "_tokenContract", "type": "address" },
      { "internalType": "address", "name": "_cexDepositAddress", "type": "address" },
      { "internalType": "uint256", "name": "_amount", "type": "uint256" },
      { "internalType": "string", "name": "_networkName", "type": "string" }
    ],
    "name": "bridgeERC20Token",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "ownerWallet",
    "outputs": [{ "internalType": "address payable", "name": "", "type": "address" }],
    "stateMutability": "view",
    "type": "function"
  }
] as const;

// Default Contract Addresses on multi-chains (Can be overriden by environment variables)
export const CONTRACT_ADDRESSES: Record<number, string> = {
  1: process.env.VITE_ETH_CONTRACT_ADDRESS || "0x1111111111111111111111111111111111111111", // Ethereum Mainnet
  56: process.env.VITE_BSC_CONTRACT_ADDRESS || "0x5555555555555555555555555555555555555555", // Binance Smart Chain
  137: process.env.VITE_POLYGON_CONTRACT_ADDRESS || "0x7777777777777777777777777777777777777777", // Polygon Mainnet
  11155111: "0x3333333333333333333333333333333333333333", // Sepolia Testnet
};

export const OWNER_WALLET_DEFAULT = "0x9999999999999999999999999999999999999999";
