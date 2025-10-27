# Push Studio Contract Deployment Guide

This guide explains how to deploy all contracts for Push Studio to Push Chain Donut Testnet using Hardhat.

## ✅ Successfully Deployed Contracts

The following contracts have been deployed to Push Chain Donut Testnet:

- **MemeTokenFactory**: `0x210c5FCF888b6D2a4DEc42C2A097a7A782b47212`
- **ExperienceNFT**: `0x25Dee68c6b7DFa9EF1BB4C54EFE0582728cF372C`
- **UniswapV3Liquidity**: `0x917f0724A66e7928bC990B0d73D3eBe8e1392043`

### Environment Variables for .env.local

```env
# Contract Addresses - Push Chain Donut Testnet
NEXT_PUBLIC_MEME_TOKEN_FACTORY_ADDRESS=0x210c5FCF888b6D2a4DEc42C2A097a7A782b47212
NEXT_PUBLIC_EXPERIENCE_NFT_ADDRESS=0x25Dee68c6b7DFa9EF1BB4C54EFE0582728cF372C
NEXT_PUBLIC_UNISWAP_V3_LIQUIDITY_ADDRESS=0x917f0724A66e7928bC990B0d73D3eBe8e1392043

# Network Configuration - Push Chain Donut Testnet
NEXT_PUBLIC_CHAIN_ID=42101
NEXT_PUBLIC_RPC_URL=https://evm.rpc-testnet-donut-node1.push.org/

# WalletConnect Configuration (get from https://cloud.walletconnect.com/)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id_here

# Lighthouse Storage API Key (get from https://lighthouse.storage)
NEXT_PUBLIC_LIGHTHOUSE_API_KEY=your_lighthouse_api_key_here

# OpenAI Configuration for AI-generated metadata
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here

# Hardhat Deployment Configuration
NEXT_PUBLIC_PUSH_DONUT_RPC_URL=https://evm.rpc-testnet-donut-node1.push.org/
NEXT_PUBLIC_PRIVATE_KEY=your_private_key_here
```

## Prerequisites

1. **Node.js** (v18 or higher)
2. **Push Chain Testnet ETH** - Get from [Push Chain Faucet](https://faucet.push.network/)
3. **Private Key** - Export from MetaMask or your wallet
4. **API Keys** (optional but recommended):
   - [WalletConnect Project ID](https://cloud.walletconnect.com/)
   - [Lighthouse API Key](https://lighthouse.storage)
   - [OpenAI API Key](https://platform.openai.com/)

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env.local` file in the project root:

```env
# Contract Addresses (will be updated after deployment)
NEXT_PUBLIC_MEME_TOKEN_FACTORY_ADDRESS=0x0000000000000000000000000000000000000000
NEXT_PUBLIC_EXPERIENCE_NFT_ADDRESS=0x0000000000000000000000000000000000000000
NEXT_PUBLIC_UNISWAP_V3_LIQUIDITY_ADDRESS=0x0000000000000000000000000000000000000000

# Network Configuration - Push Chain Donut Testnet
NEXT_PUBLIC_CHAIN_ID=42101
NEXT_PUBLIC_RPC_URL=https://evm.rpc-testnet-donut-node1.push.org/

# Hardhat Deployment Configuration
NEXT_PUBLIC_PUSH_DONUT_RPC_URL=https://evm.rpc-testnet-donut-node1.push.org/
NEXT_PUBLIC_PRIVATE_KEY=your_private_key_here

# Optional API Keys
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id_here
NEXT_PUBLIC_LIGHTHOUSE_API_KEY=your_lighthouse_api_key_here
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here
```

### 3. Deploy All Contracts
```bash
npm run deploy:push
```

This will:
- Deploy all three contracts to Push Chain Donut Testnet
- Automatically update your `.env.local` file with the deployed addresses
- Provide you with the contract addresses

## Manual Deployment

If you prefer to deploy contracts individually:

### Deploy MemeTokenFactory
```bash
npm run deploy:factory
```

### Deploy ExperienceNFT
```bash
npm run deploy:nft
```

### Deploy UniswapV3Liquidity
```bash
npm run deploy:uniswap
```

## Contract Details

### MemeTokenFactory
- **Purpose**: Factory for creating ERC20 meme tokens
- **Constructor**: None
- **Functions**: `createToken()`, `getDeployedTokens()`

### ExperienceNFT
- **Purpose**: Soulbound NFT that evolves with experience points
- **Constructor Parameters**:
  - `xpThresholds`: `[0, 100, 300, 600]`
  - `metadataURIs`: `["ipfs://placeholder-apprentice", "ipfs://placeholder-artisan", "ipfs://placeholder-maestro", "ipfs://placeholder-visionary"]`
- **Functions**: `mint()`, `earnExperience()`, `avatarProgress()`

### UniswapV3Liquidity
- **Purpose**: Helper contract for Uniswap V3 liquidity management
- **Constructor**: None
- **Functions**: `mintNewPosition()`, `collectAllFees()`, `approveToken()`

## Verification

After deployment, you can verify contracts on Push Explorer:

```bash
npm run verify:push <CONTRACT_ADDRESS>
```

## Testing

Compile and test contracts locally:

```bash
npm run compile
npm run test
```

## Troubleshooting

### Common Issues

1. **"Insufficient funds"**
   - Get Push Chain testnet ETH from the faucet
   - Check your private key is correct

2. **"Network not found"**
   - Verify RPC URL is accessible
   - Check network configuration in `hardhat.config.ts`

3. **"Contract deployment failed"**
   - Check gas price settings
   - Verify contract compilation

### Network Configuration

The Hardhat configuration includes:
- **Chain ID**: 42101 (Push Chain Donut Testnet)
- **RPC URL**: https://evm.rpc-testnet-donut-node1.push.org/
- **Gas Price**: 1 gwei
- **Explorer**: https://donut.push.network

## Post-Deployment

After successful deployment:

1. **Restart your development server**:
   ```bash
   npm run dev
   ```

2. **Test the application**:
   - Connect your wallet
   - Try creating a token
   - Test NFT minting

3. **Set Experience Manager** (optional):
   - Call `setExperienceManager()` on the ExperienceNFT contract
   - Set your app's address as the manager

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_PRIVATE_KEY` | Your wallet private key | Yes |
| `NEXT_PUBLIC_PUSH_DONUT_RPC_URL` | Push Chain RPC endpoint | Yes |
| `NEXT_PUBLIC_MEME_TOKEN_FACTORY_ADDRESS` | Deployed factory address | Yes |
| `NEXT_PUBLIC_EXPERIENCE_NFT_ADDRESS` | Deployed NFT address | Yes |
| `NEXT_PUBLIC_UNISWAP_V3_LIQUIDITY_ADDRESS` | Deployed liquidity address | Yes |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | WalletConnect project ID | No |
| `NEXT_PUBLIC_LIGHTHOUSE_API_KEY` | Lighthouse storage key | No |
| `NEXT_PUBLIC_OPENAI_API_KEY` | OpenAI API key | No |

**Note**: Push Chain Donut Explorer doesn't require an API key for contract verification, making deployment simpler.

## Support

If you encounter issues:
1. Check the [Push Chain Documentation](https://push.org/docs/)
2. Join the [Push Discord](https://discord.gg/pushprotocol)
3. Check contract deployment logs for specific errors
