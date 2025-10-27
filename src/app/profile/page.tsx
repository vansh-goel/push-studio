"use client";

import { useEffect, useState } from "react";
import { useAccount, useReadContract } from "wagmi";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SimpleWalletConnect } from "@/components/SimpleWalletConnect";
import { MinimalMobileNavbar } from "@/components/MinimalMobileNavbar";
import { contractAddresses } from "@/lib/wagmi";
import { MEME_TOKEN_FACTORY_ABI, EXPERIENCE_NFT_ABI } from "@/lib/contracts";
import { ExperienceNFT } from "@/components/ExperienceNFT";
import { UserPhotoUpload } from "@/components/UserPhotoUpload";
import { fetchUserTokens, fetchUserNFTs, type TokenInfo, type NFTInfo } from "@/lib/tokenFetcher";
import { useUserPhoto } from "@/lib/useUserPhoto";
import { User, Camera, Zap, Trophy, Star, TrendingUp, ArrowRight, Sparkles, Wallet, Image, Coins } from "lucide-react";

const ThemeToggle = dynamic(
  () => import("@/components/theme-toggle").then((mod) => ({ default: mod.ThemeToggle })),
  {
    ssr: false,
    loading: () => (
      <div className="h-9 w-20 rounded-lg border-2 border-[var(--border)] bg-[var(--card)] opacity-80 shadow-brutalist" aria-hidden />
    ),
  }
);

export default function ProfilePage() {
  const { address, isConnected } = useAccount();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [userTokens, setUserTokens] = useState<TokenInfo[]>([]);
  const [userNFTs, setUserNFTs] = useState<NFTInfo[]>([]);
  const [experience, setExperience] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const { userPhotoUrl, updateUserPhoto } = useUserPhoto();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!address) return;

      try {
        setIsLoading(true);
        const tokens = await fetchUserTokens(address);
        setUserTokens(tokens);

        // For now, set empty NFTs array since we need NFT balance first
        setUserNFTs([]);
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [address]);

  // Redirect to landing page if not connected
  useEffect(() => {
    if (!isConnected) {
      router.push("/landing");
    }
  }, [isConnected, router]);

  const getExperienceLevel = (xp: number) => {
    if (xp < 100) return "Novice";
    if (xp < 300) return "Creator";
    if (xp < 600) return "Maestro";
    return "Visionary";
  };

  // Show loading state during hydration
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex flex-col">
        <div className="border-b-4 border-[var(--border)] bg-[var(--card)]">
          <div className="container mx-auto flex justify-between items-center py-3 px-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[var(--primary)] border-2 border-[var(--border)] animate-pulse shadow-brutalist" />
              <div className="h-6 w-32 bg-[var(--muted)] border-2 border-[var(--border)] animate-pulse rounded shadow-brutalist" />
            </div>
            <div className="flex items-center gap-4">
              <div className="h-9 w-20 bg-[var(--muted)] border-2 border-[var(--border)] animate-pulse rounded-lg shadow-brutalist" />
              <div className="h-9 w-24 bg-[var(--primary)] border-2 border-[var(--border)] animate-pulse rounded shadow-brutalist" />
            </div>
          </div>
        </div>
        <main className="flex-1 container mx-auto py-8 px-4">
          <div className="animate-pulse">
            <div className="h-32 w-full bg-[var(--card)] border-4 border-[var(--border)] rounded-2xl mb-8 shadow-brutalist" />
            <div className="h-8 w-48 bg-[var(--muted)] border-2 border-[var(--border)] rounded mb-8 shadow-brutalist" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-64 bg-[var(--card)] border-4 border-[var(--border)] rounded-2xl shadow-brutalist" />
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!isConnected) {
    return null; // Will redirect, no need to render anything
  }

  const experienceLevel = getExperienceLevel(experience);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Mobile-Friendly Header */}
      <MinimalMobileNavbar currentPage="profile" />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto py-4 sm:py-6 px-4 sm:px-6">
          {/* Profile Header */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-[var(--card)] border-3 border-[var(--border)] rounded-lg p-8 shadow-brutalist">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                {/* Profile Picture - Square Only with Full Upload Functionality */}
                <div className="relative">
                  <UserPhotoUpload
                    currentImageUrl={userPhotoUrl}
                    size="lg"
                    showEditButton={true}
                    onPhotoUpdate={(newUrl) => {
                      updateUserPhoto(newUrl);
                      console.log('Profile photo updated:', newUrl);
                    }}
                  />
                </div>

                {/* Profile Info */}
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-3xl font-black text-[var(--foreground)] mb-2">
                    {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Anonymous'}
                  </h1>
                  <div className="flex flex-col sm:flex-row gap-4 items-center md:items-start">
                    <div className="bg-[var(--muted)] border-2 border-[var(--border)] rounded-lg px-4 py-2">
                      <p className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wide">Level</p>
                      <p className="text-xl font-black text-[var(--foreground)]">{experienceLevel}</p>
                    </div>
                    <div className="bg-[var(--muted)] border-2 border-[var(--border)] rounded-lg px-4 py-2">
                      <p className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wide">Experience</p>
                      <p className="text-xl font-black text-[var(--foreground)]">{experience} XP</p>
                    </div>
                    <div className="bg-[var(--muted)] border-2 border-[var(--border)] rounded-lg px-4 py-2">
                      <p className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wide">Tokens</p>
                      <p className="text-xl font-black text-[var(--foreground)]">{userTokens.length}</p>
                    </div>
                    <div className="bg-[var(--muted)] border-2 border-[var(--border)] rounded-lg px-4 py-2">
                      <p className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wide">NFTs</p>
                      <p className="text-xl font-black text-[var(--foreground)]">{userNFTs.length}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-[var(--card)] border-3 border-[var(--border)] rounded-lg p-6 shadow-brutalist">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[var(--primary)] flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-[var(--primary-foreground)]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wide">Wallet</p>
                  <p className="text-2xl font-black text-[var(--foreground)]">Connected</p>
                </div>
              </div>
            </div>

            <div className="bg-[var(--card)] border-3 border-[var(--border)] rounded-lg p-6 shadow-brutalist">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[var(--primary)] flex items-center justify-center">
                  <Coins className="w-6 h-6 text-[var(--primary-foreground)]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wide">Total Tokens</p>
                  <p className="text-2xl font-black text-[var(--foreground)]">{userTokens.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-[var(--card)] border-3 border-[var(--border)] rounded-lg p-6 shadow-brutalist">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[var(--primary)] flex items-center justify-center">
                  <Image className="w-6 h-6 text-[var(--primary-foreground)]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wide">NFTs Created</p>
                  <p className="text-2xl font-black text-[var(--foreground)]">{userNFTs.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-[var(--card)] border-3 border-[var(--border)] rounded-lg p-6 shadow-brutalist">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[var(--primary)] flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-[var(--primary-foreground)]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-wide">Rank</p>
                  <p className="text-2xl font-black text-[var(--foreground)]">{experienceLevel}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Tabs */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* My Tokens */}
            <div className="bg-[var(--card)] border-3 border-[var(--border)] rounded-lg shadow-brutalist">
              <div className="p-6 border-b-3 border-[var(--border)] bg-[var(--muted)]">
                <h2 className="text-2xl font-black text-[var(--foreground)] flex items-center gap-3">
                  <Coins className="w-6 h-6" />
                  MY TOKENS
                </h2>
              </div>
              <div className="p-6">
                {isLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="bg-[var(--muted)] border-2 border-[var(--border)] rounded-lg p-4 animate-pulse">
                        <div className="h-4 w-24 bg-[var(--muted-foreground)] rounded mb-2" />
                        <div className="h-3 w-16 bg-[var(--muted-foreground)] rounded" />
                      </div>
                    ))}
                  </div>
                ) : userTokens.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {userTokens.map((token) => (
                      <motion.div
                        key={token.address}
                        className="bg-[var(--background)] border-2 border-[var(--border)] rounded-lg p-4 shadow-brutalist"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 rounded-lg bg-[var(--primary)] flex items-center justify-center font-black text-[var(--primary-foreground)]">
                            {token.symbol.charAt(0)}
                          </div>
                          <div>
                            <h3 className="font-black text-[var(--foreground)]">{token.name}</h3>
                            <p className="text-sm font-bold text-[var(--muted-foreground)]">{token.symbol}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-black text-[var(--foreground)]">Balance: {Number(token.balance) / (10 ** 18)}</p>
                          <p className="text-sm font-bold text-[var(--muted-foreground)]">
                            {token.isCreator ? 'Creator' : 'Holder'}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Coins className="w-16 h-16 text-[var(--muted-foreground)] mx-auto mb-4" />
                    <h3 className="text-xl font-black text-[var(--foreground)] mb-2">No Tokens Yet</h3>
                    <p className="text-[var(--muted-foreground)] font-bold">Create your first token in the studio!</p>
                  </div>
                )}
              </div>
            </div>

            {/* My NFTs */}
            <div className="bg-[var(--card)] border-3 border-[var(--border)] rounded-lg shadow-brutalist">
              <div className="p-6 border-b-3 border-[var(--border)] bg-[var(--muted)]">
                <h2 className="text-2xl font-black text-[var(--foreground)] flex items-center gap-3">
                  <Image className="w-6 h-6" />
                  MY NFTS
                </h2>
              </div>
              <div className="p-6">
                {isLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="bg-[var(--muted)] border-2 border-[var(--border)] rounded-lg p-4 animate-pulse">
                        <div className="h-48 w-full bg-[var(--muted-foreground)] rounded-lg mb-4" />
                        <div className="h-4 w-24 bg-[var(--muted-foreground)] rounded mb-2" />
                        <div className="h-3 w-16 bg-[var(--muted-foreground)] rounded" />
                      </div>
                    ))}
                  </div>
                ) : userNFTs.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userNFTs.map((nft) => (
                      <motion.div
                        key={nft.tokenId}
                        className="bg-[var(--background)] border-2 border-[var(--border)] rounded-lg p-4 shadow-brutalist"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="aspect-square bg-[var(--muted)] rounded-lg mb-4 flex items-center justify-center">
                          {nft.image ? (
                            <img
                              src={nft.image}
                              alt={`NFT ${nft.tokenId}`}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <Image className="w-16 h-16 text-[var(--muted-foreground)]" />
                          )}
                        </div>
                        <h3 className="font-black text-[var(--foreground)] mb-1">NFT #{nft.tokenId}</h3>
                        <p className="text-sm font-bold text-[var(--muted-foreground)]">Level: {nft.level}</p>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Image className="w-16 h-16 text-[var(--muted-foreground)] mx-auto mb-4" />
                    <h3 className="text-xl font-black text-[var(--foreground)] mb-2">No NFTs Yet</h3>
                    <p className="text-[var(--muted-foreground)] font-bold">Create your first NFT in the studio!</p>
                  </div>
                )}
              </div>
            </div>

            {/* Experience NFT Component */}
            <div className="bg-[var(--card)] border-3 border-[var(--border)] rounded-lg p-6 shadow-brutalist">
              <h2 className="text-2xl font-black text-[var(--foreground)] mb-6 flex items-center gap-3">
                <Sparkles className="w-6 h-6" />
                EXPERIENCE NFT
              </h2>
              <ExperienceNFT />
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}