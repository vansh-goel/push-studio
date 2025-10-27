'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { User, Wallet as WalletIcon, Smartphone, Monitor } from 'lucide-react';
import { useToast } from '@/lib/toast-context';

interface PushWalletConnectProps {
    onConnect?: () => void;
}

export function PushWalletConnect({ onConnect }: PushWalletConnectProps) {
    const [isConnected, setIsConnected] = useState(false);
    const [address, setAddress] = useState<string | null>(null);
    const [isHydrated, setIsHydrated] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const toast = useToast();

    useEffect(() => {
        setIsHydrated(true);
        // Check if wallet is already connected
        checkConnection();
    }, []);

    const checkConnection = async () => {
        try {
            // Check if Push Chain Universal Wallet is available
            if (typeof window !== 'undefined' && (window as any).pushWallet) {
                const accounts = await (window as any).pushWallet.request({ method: 'eth_accounts' });
                if (accounts && accounts.length > 0) {
                    setAddress(accounts[0]);
                    setIsConnected(true);
                }
            }
        } catch (error) {
            console.log('No existing connection found');
        }
    };

    const connectWallet = async () => {
        if (!isHydrated) return;

        setIsConnecting(true);
        try {
            // Check if Push Chain Universal Wallet is available
            if (typeof window === 'undefined' || !(window as any).pushWallet) {
                toast.error('Wallet Not Found', 'Push Chain Universal Wallet not detected. Please install it first.');
                return;
            }

            // Request account access
            const accounts = await (window as any).pushWallet.request({
                method: 'eth_requestAccounts'
            });

            if (accounts && accounts.length > 0) {
                setAddress(accounts[0]);
                setIsConnected(true);
                toast.success('Wallet Connected', 'Successfully connected to Push Chain Universal Wallet!');
                onConnect?.();
            } else {
                toast.error('Connection Failed', 'No accounts found. Please try again.');
            }
        } catch (error: any) {
            console.error('Wallet connection error:', error);

            if (error.message?.includes('User rejected') || error.message?.includes('UserRejectedRequestError')) {
                toast.warning('Connection Cancelled', 'You cancelled the wallet connection request.');
            } else if (error.message?.includes('chain')) {
                toast.error('Wrong Network', 'Please switch to Push Chain Donut Testnet in your wallet.');
            } else if (error.message?.includes('rejected') || error.message?.includes('Connection request reset')) {
                toast.error('Connection Rejected', 'Please approve the connection in your wallet.');
            } else {
                toast.error('Connection Failed', 'Unable to connect to wallet. Please try again.');
            }
        } finally {
            setIsConnecting(false);
        }
    };

    const disconnectWallet = async () => {
        try {
            // Disconnect from Push Chain Universal Wallet
            if ((window as any).pushWallet) {
                await (window as any).pushWallet.request({ method: 'wallet_disconnect' });
            }
            setAddress(null);
            setIsConnected(false);
            toast.success('Wallet Disconnected', 'Successfully disconnected from wallet.');
        } catch (error) {
            console.error('Disconnect error:', error);
            toast.error('Disconnect Failed', 'Unable to disconnect wallet.');
        }
    };

    const formatAddress = (addr: string) => {
        return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
    };

    // Show loading state during hydration
    if (!isHydrated) {
        return (
            <div className="flex items-center gap-2">
                <div className="h-9 w-20 rounded-lg bg-gray-200 border-2 border-black animate-pulse shadow-brutalist" />
            </div>
        );
    }

    if (isConnected && address) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2"
            >
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-purple-200 border-2 border-black shadow-brutalist">
                    <div className="w-6 h-6 rounded-lg bg-purple-500 flex items-center justify-center">
                        <User className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm font-black text-black">
                        {formatAddress(address)}
                    </span>
                </div>
                <Button
                    variant="destructive"
                    size="sm"
                    onClick={disconnectWallet}
                    className="text-xs font-black"
                >
                    DISCONNECT
                </Button>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2"
        >
            <Button
                onClick={connectWallet}
                disabled={isConnecting}
                variant="push"
                className="font-black"
            >
                {isConnecting ? (
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        <span>CONNECTING...</span>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <WalletIcon className="w-4 h-4" />
                        <span>CONNECT PUSH WALLET</span>
                    </div>
                )}
            </Button>
        </motion.div>
    );
}
