#!/bin/bash
sed -i 's/import React, { useState, useEffect, useMemo } from '\''react'\'';/import React, { useState, useEffect } from '\''react'\'';/' src/components/TransferDashboard.tsx
sed -i 's/import { useAccount, useBalance, useSwitchChain, useReadContracts } from '\''wagmi'\'';/import { useAccount, useBalance, useSwitchChain } from '\''wagmi'\'';/' src/components/TransferDashboard.tsx
sed -i 's/import { isAddress, erc20Abi } from '\''viem'\'';/import { isAddress } from '\''viem'\'';/' src/components/TransferDashboard.tsx
