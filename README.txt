# Push Studio - Push Chain Deployment

## Deployed Contract Addresses

### MemeTokenFactory
- **Address**: `0x210c5FCF888b6D2a4DEc42C2A097a7A782b47212`
- **Network**: Push Chain Donut Testnet
- **Explorer**: https://donut.push.network/address/0x210c5FCF888b6D2a4DEc42C2A097a7A782b47212

### ExperienceNFT
- **Address**: `0x25Dee68c6b7DFa9EF1BB4C54EFE0582728cF372C`
- **Network**: Push Chain Donut Testnet
- **Explorer**: https://donut.push.network/address/0x25Dee68c6b7DFa9EF1BB4C54EFE0582728cF372C

### UniswapV3Liquidity
- **Address**: `0x917f0724A66e7928bC990B0d73D3eBe8e1392043`
- **Network**: Push Chain Donut Testnet
- **Explorer**: https://donut.push.network/address/0x917f0724A66e7928bC990B0d73D3eBe8e1392043

## Transaction References

### Deployment Transactions
1. **Transaction 1**: https://donut.push.network/tx/0xf0cf27ca6b3d6c99f1a99a5b243dd27e867126ce0ff2cf4958cefe5a3c5c173c?tab=logs
2. **Transaction 2**: https://donut.push.network/tx/0x500e03f13f5a795f8ec0eb3422e3e29f01078046e7b329b601668ff5bcd92769?tab=index
3. **Transaction 3**: https://donut.push.network/tx/0x9211e0c764330f30a2b09a7aa1f76959404b5ac6b96cb886858b359c33f8ed38?tab=index

## Network Configuration

### Push Chain Donut Testnet
- **Chain ID**: 42101
- **RPC URL**: https://evm.rpc-testnet-donut-node1.push.org/
- **Block Explorer**: https://donut.push.network/
- **Currency**: PC (Push Coin)

## Environment Variables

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

## Features

- **AI-Powered Image Editing**: Professional onchain image editing with OpenAI integration
- **Meme Token Creation**: Deploy meme tokens with AI-generated metadata
- **Experience System**: Earn XP and level up through blockchain interactions
- **NFT Minting**: Mint NFTs of your edited images
- **Trading Interface**: Buy and sell meme tokens on Push Chain
- **Liquidity Management**: Manage Uniswap V3 liquidity positions
- **Brutalist Design**: Modern, bold UI with high contrast and accessibility

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install` or `bun install`
3. Copy `.env.example` to `.env.local` and fill in your API keys
4. Run the development server: `npm run dev` or `bun run dev`
5. Connect your wallet to Push Chain Donut Testnet
6. Start creating and trading meme tokens!

## Deployment

To redeploy contracts to Push Chain:

```bash
# Deploy all contracts
bun run deploy:all

# Or deploy individually
bun run deploy:factory
bun run deploy:nft
bun run deploy:uniswap
```

## Links

- **Push Chain Documentation**: https://push.org/docs/chain/
- **Push Chain Explorer**: https://donut.push.network/
- **Push Protocol**: https://push.org/
- **Project Repository**: [Your repository URL]

---

*Deployed on Push Chain Donut Testnet - A decentralized image editing and tokenization platform*
