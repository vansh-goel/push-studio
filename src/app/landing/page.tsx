"use client";

import { useState, useEffect, useCallback } from "react";
import { useAccount } from "wagmi";
import { useRouter } from "next/navigation";
import { WalletConnect } from "@/components/WalletConnect";
import { SimpleWalletConnect } from "@/components/SimpleWalletConnect";
import { MinimalMobileNavbar } from "@/components/MinimalMobileNavbar";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Camera, Zap, Users, TrendingUp, ArrowRight, Sparkles } from "lucide-react";
import Hero3D from "@/components/Hero3D";

const ThemeToggle = dynamic(
    () => import("@/components/theme-toggle").then((mod) => ({ default: mod.ThemeToggle })),
    // Enhanced landing UX

    {
        ssr: false,
        loading: () => (
            <div className="h-9 w-20 rounded-full border border-[var(--border)] bg-[var(--card)] opacity-80" aria-hidden />
        ),
    }
);

export default function LandingPage() {
    const { isConnected } = useAccount();
    const router = useRouter();
    const [isTransitioning, setIsTransitioning] = useState(false);

    // Check if user is already connected and redirect to studio immediately
    useEffect(() => {
        if (isConnected && !isTransitioning) {
            setIsTransitioning(true);
            router.replace("/studio");
        }
    }, [isConnected, router, isTransitioning]);

    const handleWalletConnect = useCallback(() => {
        if (isConnected) {
            setIsTransitioning(true);
            router.replace("/studio");
        }
    }, [isConnected, router]);

    const features = [
        {
            icon: Camera,
            title: "AI-Powered Editing",
            description: "Professional RAW image editing with AI enhancement tools",
            color: "text-blue-600",
            bgColor: "bg-blue-100 dark:bg-blue-900/20"
        },
        {
            icon: Zap,
            title: "Instant Tokenization",
            description: "Transform your creations into tradeable meme tokens",
            color: "text-purple-600",
            bgColor: "bg-purple-100 dark:bg-purple-900/20"
        },
        {
            icon: TrendingUp,
            title: "DeFi Marketplace",
            description: "Trade tokens with Uniswap V3 liquidity pools",
            color: "text-green-600",
            bgColor: "bg-green-100 dark:bg-green-900/20"
        },
        {
            icon: Users,
            title: "Creator Economy",
            description: "Build reputation and earn from your creative work",
            color: "text-cyan-600",
            bgColor: "bg-cyan-100 dark:bg-cyan-900/20"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
            {/* Minimal Mobile Header */}
            <MinimalMobileNavbar currentPage="landing" />

            {/* Hero Section */}
            <main className="flex-1 px-4 sm:px-6 py-8 sm:py-12">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        {/* Left Content */}
                        <motion.div
                            className="space-y-8"
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="space-y-6">
                                <motion.div
                                    className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-purple-200 border-3 border-black shadow-brutalist"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.4, delay: 0.3 }}
                                >
                                    <Sparkles className="w-5 h-5 text-black" />
                                    <span className="text-sm font-black text-black">BUILT ON PUSH CHAIN</span>
                                </motion.div>

                                <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight">
                                    ONCHAIN EDITOR &{" "}
                                    <span className="text-black bg-yellow-200 px-4 py-2 rounded-lg border-2 border-black shadow-brutalist">
                                        MARKETPLACE
                                    </span>
                                </h1>

                                <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
                                    The first decentralized platform for photographers to edit, tokenize, and trade their creative work on Push Chain.
                                </p>
                            </div>

                            {/* Action Buttons - Brutalist Design */}
                            <motion.div
                                className="space-y-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                            >
                                {/* Wallet Connect Options in 2x2 Grid */}
                                <div className="space-y-4">
                                    <div className="text-center">
                                        <div className="inline-block px-4 py-2 bg-yellow-100 border-2 border-black rounded-lg shadow-brutalist">
                                            <p className="text-sm font-bold text-black">CONNECT YOUR WALLET</p>
                                        </div>
                                    </div>
                                    <WalletConnect onConnect={handleWalletConnect} />
                                </div>

                                {/* Full width Learn More button - Brutalist Style */}
                                <motion.button
                                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-pink-200 border-4 border-black rounded-lg shadow-brutalist-lg hover:shadow-brutalist transition-all duration-200 font-bold text-black text-lg"
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98, y: 0 }}
                                >
                                    <span>LEARN MORE</span>
                                    <ArrowRight className="w-5 h-5" />
                                </motion.button>
                            </motion.div>

                            {isConnected && (
                                <motion.div
                                    className="flex items-center gap-2 text-green-600"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
                                    <span className="font-medium">Wallet Connected! Redirecting to studio...</span>
                                </motion.div>
                            )}
                        </motion.div>

                        {/* 3D Hero Section - Clean */}
                        <motion.div
                            className="relative h-[600px] lg:h-[700px]"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <div className="relative w-full h-full rounded-2xl overflow-hidden">
                                <Hero3D />
                            </div>
                        </motion.div>
                    </div>

                    {/* Features Section */}
                    <motion.div
                        className="mt-24"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold mb-4">Empowering the Creator Economy</h2>
                            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                                Professional tools for photographers to create, edit, and monetize their work onchain
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    className="p-6 rounded-lg border-3 border-black bg-white hover:bg-gray-50 transition-all duration-300 group shadow-brutalist hover:shadow-brutalist-lg"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                                    whileHover={{ y: -8, scale: 1.02 }}
                                >
                                    <div className="w-16 h-16 rounded-lg bg-yellow-200 border-2 border-black flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-brutalist">
                                        <feature.icon className="w-8 h-8 text-black" />
                                    </div>
                                    <h3 className="font-bold mb-3 text-black text-lg">{feature.title.toUpperCase()}</h3>
                                    <p className="text-sm text-gray-700 font-medium">{feature.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* CTA Section - Brutalist Design */}
                    <motion.div
                        className="mt-24 text-center"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <div className="p-12 rounded-lg bg-green-200 border-4 border-black shadow-brutalist-lg">
                            <div className="mb-6">
                                <div className="inline-block px-6 py-3 bg-yellow-200 border-2 border-black rounded-lg shadow-brutalist mb-4">
                                    <span className="text-sm font-bold text-black">READY TO CREATE?</span>
                                </div>
                            </div>
                            <h3 className="text-4xl font-black mb-6 text-black">READY TO START CREATING?</h3>
                            <p className="text-xl mb-8 text-gray-800 font-bold">
                                JOIN THE FUTURE OF DECENTRALIZED PHOTOGRAPHY
                            </p>
                            <div className="flex justify-center">
                                <WalletConnect onConnect={handleWalletConnect} />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>

            {/* Footer */}
            <motion.footer
                className="p-6 text-center text-sm text-muted-foreground border-t border-border"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
            >
                <p>Push Studio - Empowering Creators on Push Chain</p>
            </motion.footer>
        </div>
    );
}
