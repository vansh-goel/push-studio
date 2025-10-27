// Push Chain configuration - 2025-10-24T15:36:52.597Z
import { createConfig, http } from 'wagmi';
import { injected, walletConnect } from 'wagmi/connectors';
import { defineChain, createPublicClient, http as viemHttp } from 'viem';
import { getContractAddresses, getNetworkConfig } from './contracts';
// Improved error handling for config

// Create WalletConnect connector instance once at module level
const walletConnectInstance = walletConnect({
    projectId: (() => {
        const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;
        if (!projectId) {
            throw new Error('NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is not set');
        }
        return projectId.replace(/^=+/, '');
    })(),
    metadata: {
        name: 'Push Photo Studio',
        description: 'AI-powered photo studio on Push Chain',
        url: typeof window !== 'undefined' ? window.location.origin : 'https://push-photo-studio.vercel.app',
        icons: ['https://push-photo-studio.vercel.app/favicon.ico']
    },
    // Enhanced mobile transaction handling
    showQrModal: true,
    qrModalOptions: {
        themeMode: 'light',
        themeVariables: {
            '--wcm-z-index': '1000'
        }
    },
});


// Define Push Chain Donut Testnet
export const pushDonutTestnet = defineChain({
    id: 42101,
    name: 'Push Chain Donut Testnet',
    nativeCurrency: {
        name: 'Push Coin',
        symbol: 'PC',
        decimals: 18
    },
    rpcUrls: {
        default: {
            http: [
                'https://evm.rpc-testnet-donut-node1.push.org/',
                'https://evm.rpc-testnet-donut-node2.push.org/'
            ]
        },
    },
    blockExplorers: {
        default: {
            name: 'Push Explorer',
            url: 'https://donut.push.network'
        },
    },
});

const { chainId, rpcUrl, fallbackRpcUrls } = getNetworkConfig();

// Define the chain based on environment
const chain = chainId === 42101 ? pushDonutTestnet : pushDonutTestnet;

// Custom transport with fallback RPC URLs
const createTransportWithFallback = (chainId: number) => {
    const rpcUrls = fallbackRpcUrls || [rpcUrl];

    return http(rpcUrls[0], {
        retryCount: 3,
        retryDelay: 1000,
        timeout: 10000,
        // Add custom headers to help with CORS
        fetchOptions: {
            mode: 'cors',
            credentials: 'omit',
            headers: {
                'Content-Type': 'application/json',
            },
        },
    });
};

// Create config once at module level
export const config = createConfig({
    chains: [chain],
    connectors: [
        injected(), // Generic injected wallet connector
        walletConnectInstance,
    ],
    transports: {
        [chain.id]: createTransportWithFallback(chain.id),
    },
});

// Debug log to track config creation
if (typeof window !== 'undefined') {
    console.log('Wagmi config created at:', new Date().toISOString());
}

// OnchainKit configuration
export const onchainKitConfig = {
    apiKey: process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY || '',
    defaultChain: chain,
    connectModal: {
        size: 'compact' as const,
    },
};

export const contractAddresses = getContractAddresses();
