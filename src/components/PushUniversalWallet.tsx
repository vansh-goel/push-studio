'use client';

import { useState, useEffect } from 'react';
import {
    PushUniversalAccountButton,
    usePushWalletContext,
    usePushChainClient,
    PushUI
} from '@pushchain/ui-kit';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';

interface PushUniversalWalletProps {
    onConnect?: () => void;
}

export function PushUniversalWallet({ onConnect }: PushUniversalWalletProps) {
    const [isHydrated, setIsHydrated] = useState(false);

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

    // Show Push Universal Account Button for connection
    return (
        <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
        >
            <PushUniversalAccountButton />
        </motion.div>
    );
}