import { useState } from 'react';
import { useSendTransaction, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther, parseUnits, isAddress, erc20Abi } from 'viem';

// The ABI for our custom ProtocolFeeRouter (Model 2)
const PROTOCOL_FEE_ROUTER_ABI = [
  {
    "name": "routeNative",
    "type": "function",
    "stateMutability": "payable",
    "inputs": [{ "name": "target", "type": "address" }]
  },
  {
    "name": "routeERC20",
    "type": "function",
    "stateMutability": "nonpayable",
    "inputs": [
      { "name": "token", "type": "address" },
      { "name": "target", "type": "address" },
      { "name": "amount", "type": "uint256" }
    ]
  }
];

// Address where the ProtocolFeeRouter smart contract is deployed
const ROUTER_ADDRESS = "0xYourDeployedRouterAddressHere";

export type DepositParams = {
  assetType: 'native' | 'erc20';
  tokenAddress?: string; // Required if assetType is 'erc20'
  targetAddress: string;
  amount: string;
  decimals?: number; // Defaults to 18 for native, should be passed for ERC20
  useFeeRouter?: boolean; // Set to true to use Model 2 (Smart Contract Fee)
};

export function useCryptoDeposit() {
  const [customError, setCustomError] = useState<string | null>(null);

  // Wagmi Hooks for Native Transfer
  const { 
    sendTransaction, 
    data: nativeHash,
    isPending: isNativePending, 
    error: nativeError 
  } = useSendTransaction();

  // Wagmi Hooks for Smart Contract Interactions (ERC20 standard or Router)
  const {
    writeContract,
    data: contractHash,
    isPending: isContractPending,
    error: contractError
  } = useWriteContract();

  // Track the active transaction hash
  const txHash = nativeHash || contractHash;

  // Wait for the transaction to be mined
  const {
    isLoading: isMining,
    isSuccess,
    error: receiptError
  } = useWaitForTransactionReceipt({ hash: txHash });

  const deposit = (params: DepositParams) => {
    setCustomError(null);
    
    const { assetType, tokenAddress, targetAddress, amount, decimals = 18, useFeeRouter = false } = params;

    // Validation
    if (!isAddress(targetAddress)) {
      setCustomError("Invalid target address format.");
      return;
    }

    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setCustomError("Invalid transfer amount.");
      return;
    }

    const rawAmount = assetType === 'native' ? parseEther(amount) : parseUnits(amount, decimals);

    try {
      if (useFeeRouter) {
        // --- MODEL 2: Protocol Fee Smart Contract Execution ---
        // Warning for ERC-20: Users MUST approve() the ROUTER_ADDRESS first before calling this!
        if (assetType === 'native') {
          (writeContract as any)({
            address: ROUTER_ADDRESS as `0x${string}`,
            abi: PROTOCOL_FEE_ROUTER_ABI,
            functionName: 'routeNative',
            args: [targetAddress as `0x${string}`],
            value: rawAmount
          });
        } else {
          if (!tokenAddress || !isAddress(tokenAddress)) {
            setCustomError("Invalid ERC-20 token contract address.");
            return;
          }
          (writeContract as any)({
            address: ROUTER_ADDRESS as `0x${string}`,
            abi: PROTOCOL_FEE_ROUTER_ABI,
            functionName: 'routeERC20',
            args: [
              tokenAddress as `0x${string}`, 
              targetAddress as `0x${string}`, 
              rawAmount
            ]
          });
        }
      } else {
        // --- STANDARD EXECUTION (Direct Transfer) ---
        if (assetType === 'native') {
          sendTransaction({
            to: targetAddress as `0x${string}`,
            value: rawAmount
          });
        } else {
          if (!tokenAddress || !isAddress(tokenAddress)) {
            setCustomError("Invalid ERC-20 token contract address.");
            return;
          }
          (writeContract as any)({
            address: tokenAddress as `0x${string}`,
            abi: erc20Abi,
            functionName: 'transfer',
            args: [targetAddress as `0x${string}`, rawAmount]
          });
        }
      }
    } catch (err: any) {
       setCustomError(err.message || "An unexpected error occurred during preparation.");
    }
  };

  // Centralized Error Parsing
  const rawError = nativeError || contractError || receiptError;
  let parsedError = customError;

  if (!parsedError && rawError) {
    const message = rawError.message.toLowerCase();
    
    if (message.includes('user rejected') || message.includes('rejected by user')) {
      parsedError = "Transaction was rejected in your wallet.";
    } else if (message.includes('insufficient funds') || message.includes('exceeds balance')) {
      parsedError = "Insufficient funds for gas or transaction amount.";
    } else if (message.includes('intrinsic gas too low') || message.includes('gas required exceeds')) {
      parsedError = "Network gas fees are too high or incorrectly estimated.";
    } else {
      parsedError = rawError.message.split('\n')[0];
    }
  }

  // Derive unified state
  let txState: 'Idle' | 'Awaiting Signature' | 'Transaction Mining' | 'Success' | 'Error' = 'Idle';
  if (isNativePending || isContractPending) txState = 'Awaiting Signature';
  else if (txHash && isMining) txState = 'Transaction Mining';
  else if (isSuccess) txState = 'Success';
  else if (parsedError) txState = 'Error';

  return {
    deposit,
    txState,
    isPending: isNativePending || isContractPending,
    isMining,
    isSuccess,
    error: parsedError,
    txHash
  };
}
