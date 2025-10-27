'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Mail, Smartphone, Shield } from 'lucide-react';
import { useToast } from '@/lib/toast-context';
import { PushUniversalAccountButton } from '@pushchain/ui-kit';

interface WalletConnectProps {
    onConnect?: () => void;
}

export function WalletConnect({ onConnect }: WalletConnectProps) {
    const [isHydrated, setIsHydrated] = useState(false);
    const toast = useToast();

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    // Show loading state during hydration
    if (!isHydrated) {
        return (
            <div className="flex items-center gap-2">
                <div className="h-9 w-20 rounded-lg bg-gray-200 border-2 border-black animate-pulse shadow-brutalist" />
            </div>
        );
    }

    // Show wallet options in a 2x2 grid with proper icons
    const walletOptions = [
        {
            name: 'Push Universal',
            icon: Shield,
            description: 'Universal Wallet',
            color: 'bg-purple-200',
            hoverColor: 'hover:bg-purple-300'
        },
        {
            name: 'Email Login',
            icon: Mail,
            description: 'Email & Password',
            color: 'bg-blue-200',
            hoverColor: 'hover:bg-blue-300'
        },
        {
            name: 'Google Login',
            icon: Wallet,
            description: 'Google Account',
            color: 'bg-red-200',
            hoverColor: 'hover:bg-red-300'
        },
        {
            name: 'Wallet Connect',
            icon: Smartphone,
            description: 'Mobile Wallet',
            color: 'bg-green-200',
            hoverColor: 'hover:bg-green-300'
        }
    ];

    return (
        <div className="space-y-6 p-6">
            <div className="text-center">
                <h3 className="text-lg font-black text-black mb-2">CONNECT WALLET</h3>
                <p className="text-sm text-gray-600 font-bold">Choose your preferred method to connect to Push Chain</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {walletOptions.map((option, index) => {
                    const IconComponent = option.icon;
                    return (
                        <motion.div
                            key={option.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`flex flex-col items-center justify-center gap-3 p-6 border-2 border-black rounded-lg shadow-brutalist ${option.color} ${option.hoverColor} transition-colors cursor-pointer`}
                            onClick={() => {
                                // All options use the same Push Universal Wallet button
                                // The modal will handle the different connection methods
                                const button = document.querySelector('[data-push-wallet-button]') as HTMLButtonElement;
                                if (button) {
                                    button.click();
                                }
                            }}
                        >
                            <div className="w-12 h-12 rounded-lg bg-black flex items-center justify-center">
                                <IconComponent className="w-6 h-6 text-white" />
                            </div>
                            <div className="text-center">
                                <span className="text-sm font-black text-black block">{option.name}</span>
                                <span className="text-xs opacity-75 text-black">{option.description}</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Single Push Universal Wallet Button */}
            <div className="flex justify-center mt-6">
                <PushUniversalAccountButton />
            </div>
        </div>
    );
}