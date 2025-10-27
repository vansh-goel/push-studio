'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Camera, TrendingUp, User, Home } from 'lucide-react';
import { SimpleWalletConnect } from './SimpleWalletConnect';
import { ThemeToggle } from './theme-toggle';
import { useDisconnect } from 'wagmi';
import { LogOut } from 'lucide-react';
import { useUserPhoto } from '@/lib/useUserPhoto';

interface MinimalMobileNavbarProps {
    currentPage?: string;
}

export function MinimalMobileNavbar({ currentPage = 'studio' }: MinimalMobileNavbarProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { isConnected } = useAccount();
    const { disconnect } = useDisconnect();
    const router = useRouter();
    const { userPhotoUrl } = useUserPhoto();

    // Debug: Log user photo URL
    useEffect(() => {
        console.log('Navbar - userPhotoUrl changed:', userPhotoUrl);
        console.log('Navbar - userPhotoUrl type:', typeof userPhotoUrl);
        console.log('Navbar - userPhotoUrl length:', userPhotoUrl?.length);
    }, [userPhotoUrl]);

    const navItems = [
        { name: 'Studio', href: '/studio', icon: Camera, current: currentPage === 'studio' },
        { name: 'Trade', href: '/trade', icon: TrendingUp, current: currentPage === 'trade' },
        { name: 'Profile', href: '/profile', icon: User, current: currentPage === 'profile' },
    ];

    const handleNavClick = (href: string) => {
        router.push(href);
        setIsOpen(false);
    };

    return (
        <>
            {/* Minimal Mobile Header */}
            <header className="lg:hidden border-b-3 border-black bg-yellow-100 sticky top-0 z-50">
                <div className="flex items-center justify-between px-3 py-3">
                    {/* Logo - Brutalist */}
                    <div className="flex items-center gap-3">
                        {userPhotoUrl ? (
                            <div className="w-8 h-8 rounded-lg overflow-hidden border-2 border-black shadow-brutalist">
                                <img
                                    src={userPhotoUrl}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        ) : (
                            <div className="w-8 h-8 rounded-lg bg-purple-200 border-2 border-black flex items-center justify-center shadow-brutalist">
                                <span className="text-black font-black text-sm">PS</span>
                            </div>
                        )}
                        <h1 className="text-lg font-black text-black">PUSH STUDIO</h1>
                    </div>

                    {/* Right side - Brutalist */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-lg border-2 border-black bg-white hover:bg-gray-100 transition-colors shadow-brutalist"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X className="w-5 h-5 text-black" /> : <Menu className="w-5 h-5 text-black" />}
                        </button>
                    </div>
                </div>

                {/* Minimal Mobile Navigation Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="border-t-3 border-black bg-white"
                        >
                            <nav className="px-3 py-3 space-y-2">
                                {/* Wallet Connection - Only show if not connected */}
                                {!isConnected && (
                                    <div className="mb-4 pb-4 border-b-3 border-black">
                                        <SimpleWalletConnect onConnect={() => {
                                            console.log('Navbar: Wallet connected via SimpleWalletConnect');
                                        }} />
                                    </div>
                                )}

                                {/* Only show navigation items if connected */}
                                {isConnected && navItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <button
                                            key={item.name}
                                            onClick={() => handleNavClick(item.href)}
                                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all text-sm font-black border-2 border-black shadow-brutalist ${item.current
                                                ? 'bg-purple-200 text-black'
                                                : 'bg-white text-gray-700 hover:bg-gray-100'
                                                }`}
                                        >
                                            <Icon className="w-5 h-5" />
                                            <span className="font-black">{item.name.toUpperCase()}</span>
                                        </button>
                                    );
                                })}

                                {/* Theme Toggle and Disconnect */}
                                <div className="mt-4 pt-4 border-t-3 border-black">
                                    <div className="flex flex-row gap-2">
                                        <div className="flex-1">
                                            <ThemeToggle />
                                        </div>
                                        {isConnected && (
                                            <button
                                                onClick={() => {
                                                    disconnect();
                                                    setIsOpen(false);
                                                }}
                                                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all text-sm font-black bg-red-200 text-red-800 hover:bg-red-300 border-2 border-black shadow-brutalist"
                                            >
                                                <LogOut className="w-4 h-4" />
                                                <span className="font-black">DISCONNECT</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* Desktop Header - Hidden on mobile */}
            <header className="hidden lg:block border-b-3 border-black bg-yellow-100">
                <div className="container mx-auto flex justify-between items-center py-4 px-6">
                    <div className="flex items-center gap-4">
                        {userPhotoUrl ? (
                            <div className="w-10 h-10 rounded-lg overflow-hidden border-2 border-black shadow-brutalist">
                                <img
                                    src={userPhotoUrl}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        ) : (
                            <div className="w-10 h-10 rounded-lg bg-purple-200 border-2 border-black flex items-center justify-center shadow-brutalist">
                                <span className="text-black font-black text-lg">PS</span>
                            </div>
                        )}
                        <h1 className="text-2xl font-black text-black">PUSH STUDIO</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        {/* Only show navigation items if connected */}
                        {isConnected && (
                            <nav className="flex items-center gap-2">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <button
                                            key={item.name}
                                            onClick={() => handleNavClick(item.href)}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-black transition-all border-2 border-black shadow-brutalist ${item.current
                                                ? 'text-black bg-purple-200'
                                                : 'text-gray-700 bg-white hover:bg-gray-100'
                                                }`}
                                        >
                                            <Icon className="w-4 h-4" />
                                            {item.name.toUpperCase()}
                                        </button>
                                    );
                                })}
                            </nav>
                        )}
                        <div className="flex items-center gap-2">
                            <ThemeToggle />
                            <SimpleWalletConnect onConnect={() => {
                                console.log('Desktop Navbar: Wallet connected via SimpleWalletConnect');
                            }} />
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}
