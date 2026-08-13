import { connectorsForWallets } from '@rainbow-me/rainbowkit';
import {
  metaMaskWallet,
  trustWallet,
  coinbaseWallet,
  injectedWallet,
  rabbyWallet,
  walletConnectWallet,
  rainbowWallet,
} from '@rainbow-me/rainbowkit/wallets';
import { createConfig, http } from 'wagmi';
import { 
  mainnet, 
  sepolia, 
  polygon, 
  optimism, 
  arbitrum, 
  base 
} from 'wagmi/chains';

// Get your Project ID at https://cloud.walletconnect.com/ or https://cloud.reown.com
const envProjectId = ((import.meta as any).env?.VITE_WALLETCONNECT_PROJECT_ID as string);
const projectId = (envProjectId && envProjectId !== 'YOUR_WALLETCONNECT_PROJECT_ID' && envProjectId !== 'YOUR_PROJECT_ID') 
  ? envProjectId 
  : '3a7006d6460fa1f92d225e608297d769';

const connectors = connectorsForWallets(
  [
    {
      groupName: 'Popular Wallets',
      wallets: [
        metaMaskWallet,
        trustWallet,
        coinbaseWallet,
        injectedWallet,
        rabbyWallet,
        walletConnectWallet,
        rainbowWallet,
      ],
    },
  ],
  {
    appName: 'MetaToEx - Web3 Wallet to Exchange Bridge',
    projectId,
  }
);

export const config = createConfig({
  connectors,
  chains: [mainnet, polygon, optimism, arbitrum, base, sepolia],
  transports: {
    [mainnet.id]: http(),
    [polygon.id]: http(),
    [optimism.id]: http(),
    [arbitrum.id]: http(),
    [base.id]: http(),
    [sepolia.id]: http(),
  },
  ssr: false,
});

