"use client";

import { useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
// Added homepage validation


export default function Home() {
    const { isConnected } = useAccount();
    const router = useRouter();
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    useEffect(() => {
        if (!isHydrated) return;

        if (isConnected) {
            router.push('/studio');
        } else {
            router.push('/landing');
        }
    }, [isConnected, router, isHydrated]);

    // Show loading while hydrating and redirecting
    return (
        <div className="min-h-screen bg-yellow-100 flex items-center justify-center">
            <div className="text-center p-8 bg-white border-4 border-black rounded-lg shadow-brutalist-lg">
                <div className="w-16 h-16 rounded-lg bg-purple-200 border-3 border-black flex items-center justify-center mx-auto mb-6 shadow-brutalist">
                    <span className="text-black font-black text-2xl">PS</span>
                </div>
                <p className="text-lg font-bold text-black">LOADING PUSH STUDIO...</p>
            </div>
        </div>
    );
}
