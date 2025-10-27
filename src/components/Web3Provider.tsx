'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { config } from '@/lib/wagmi';
import { ReactNode, useState, useMemo } from 'react';
import {
    PushUniversalWalletProvider,
    PushUI
} from '@pushchain/ui-kit';

interface Web3ProviderProps {
    children: ReactNode;
}

// Prevent multiple initializations
let isInitialized = false;

export function Web3Provider({ children }: Web3ProviderProps) {
    const [queryClient] = useState(() => new QueryClient());

    // Debug log to track provider renders
    if (typeof window !== 'undefined' && !isInitialized) {
        console.log('Web3Provider rendered at:', new Date().toISOString());
        isInitialized = true;
    }

    // Wallet config matching the official examples
    const walletConfig = useMemo(() => ({
        network: PushUI.CONSTANTS.PUSH_NETWORK.TESTNET,
        login: {
            email: true,
            google: true,
            wallet: {
                enabled: true,
            },
            appPreview: true,
        },
        modal: {
            loginLayout: PushUI.CONSTANTS.LOGIN.LAYOUT.SPLIT,
            connectedLayout: PushUI.CONSTANTS.CONNECTED.LAYOUT.HOVER,
            appPreview: true,
        },
    }), []);

    // App metadata matching the official examples
    const appMetadata = useMemo(() => ({
        logoUrl: 'https://push-photo-studio.vercel.app/favicon.ico',
        title: 'Push Studio',
        description: 'AI-powered photo studio on Push Chain',
    }), []);

    return (
        <PushUniversalWalletProvider
            config={walletConfig}
            app={appMetadata}
        >
            <WagmiProvider config={config}>
                <QueryClientProvider client={queryClient}>
                    {children}
                </QueryClientProvider>
            </WagmiProvider>
        </PushUniversalWalletProvider>
    );
}