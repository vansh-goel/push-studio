"use client";

import { useEffect, useState } from "react";
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SimpleWalletConnect } from "@/components/SimpleWalletConnect";
import { MinimalMobileNavbar } from "@/components/MinimalMobileNavbar";
import { contractAddresses } from "@/lib/wagmi";
import { MEME_TOKEN_FACTORY_ABI } from "@/lib/contracts";
import { fetchAllTokens, type TokenInfo } from "@/lib/tokenFetcher";
import { INDIVIDUAL_TOKEN_ABI } from "@/lib/individualTokenABI";
import { UniswapLiquidityManager } from "@/components/UniswapLiquidityManager";
import { parseEther } from "viem";
import { TrendingUp, TrendingDown, Activity, Users, Zap, ArrowUpRight, ArrowDownRight, Search, Filter } from "lucide-react";
import { useOnChainTrading } from '@/lib/onchainTrading';

const ThemeToggle = dynamic(
  () => import("@/components/theme-toggle").then((mod) => ({ default: mod.ThemeToggle })),
  {
    ssr: false,
    loading: () => (
      <div className="h-9 w-20 rounded-full border-2 border-[var(--border)] bg-[var(--card)] opacity-80 shadow-brutalist" aria-hidden />
    ),
  }
);

export default function TradePage() {
  const { address, isConnected } = useAccount();
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [tokens, setTokens] = useState<TokenInfo[]>([]);
  const [selectedToken, setSelectedToken] = useState<TokenInfo | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [buyAmount, setBuyAmount] = useState("");
  const [sellAmount, setSellAmount] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const { buyTokens, sellTokens, isLoading: isTradingLoading } = useOnChainTrading(selectedToken?.address || '');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    const fetchTokenDetails = async () => {
      try {
        setIsLoading(true);
        const tokenData = await fetchAllTokens();
        setTokens(tokenData);
      } catch (error) {
        console.error('Failed to fetch tokens:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTokenDetails();
  }, []);

  // Show loading state during hydration
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center">
        <div className="text-center p-8 bg-[var(--card)] border-4 border-[var(--border)] rounded-lg shadow-brutalist-lg">
          <div className="w-16 h-16 rounded-lg bg-[var(--primary)] border-3 border-[var(--border)] flex items-center justify-center mx-auto mb-6 shadow-brutalist">
            <span className="text-[var(--primary-foreground)] font-black text-2xl">PS</span>
          </div>
          <p className="text-lg font-bold text-[var(--foreground)]">LOADING TRADE...</p>
        </div>
      </div>
    );
  }

  if (!isConnected) {
    return null; // Will redirect, no need to render anything
  }

  // Filter and sort tokens
  const filteredTokens = tokens
    .filter(token =>
      token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      // Sort by total supply
      return Number(b.totalSupply || 0) - Number(a.totalSupply || 0);
    });

  const handleBuyTokens = async () => {
    if (!selectedToken || !buyAmount) return;
    try {
      console.log('Starting buy transaction...');
      await buyTokens(buyAmount);
      console.log('Buy transaction submitted');
    } catch (error) {
      console.error('Buy transaction failed:', error);
    }
  };

  const handleSellTokens = async () => {
    if (!selectedToken || !sellAmount) return;
    try {
      console.log('Starting sell transaction...');
      await sellTokens(sellAmount);
      console.log('Sell transaction submitted');
    } catch (error) {
      console.error('Sell transaction failed:', error);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Mobile-Friendly Header */}
      <MinimalMobileNavbar currentPage="trade" />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto py-4 sm:py-6 px-4 sm:px-6">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Left Column - Token List */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header */}
              <div className="bg-yellow-100 border-3 border-black rounded-lg p-6 shadow-brutalist">
                <h1 className="text-3xl font-black text-black mb-2">TRADE TOKENS</h1>
                <p className="text-black font-bold">Buy and sell meme tokens on Push Chain</p>
              </div>

              {/* Search and Filter */}
              <div className="bg-yellow-100 border-3 border-black rounded-lg p-6 shadow-brutalist">
                <div className="flex gap-4 mb-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search tokens..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border-2 border-black rounded-lg bg-white text-black font-bold focus:outline-none focus:border-black shadow-brutalist"
                    />
                  </div>
                  <Button variant="brutalist" className="px-6">
                    <Filter className="w-4 h-4 mr-2" />
                    FILTER
                  </Button>
                </div>
              </div>

              {/* Token List */}
              <div className="bg-yellow-100 border-3 border-black rounded-lg shadow-brutalist">
                <div className="p-6 border-b-3 border-black bg-yellow-200">
                  <h2 className="text-xl font-black text-black">AVAILABLE TOKENS</h2>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {isLoading ? (
                    <div className="p-6 space-y-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4 p-4 border-2 border-[var(--border)] rounded-lg bg-[var(--muted)] animate-pulse">
                          <div className="w-12 h-12 rounded-lg bg-[var(--muted-foreground)]" />
                          <div className="flex-1">
                            <div className="h-4 w-24 bg-[var(--muted-foreground)] rounded mb-2" />
                            <div className="h-3 w-16 bg-[var(--muted-foreground)] rounded" />
                          </div>
                          <div className="text-right">
                            <div className="h-4 w-20 bg-[var(--muted-foreground)] rounded mb-1" />
                            <div className="h-3 w-12 bg-[var(--muted-foreground)] rounded" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 space-y-4">
                      {filteredTokens.map((token) => (
                        <motion.div
                          key={token.address}
                          className={`flex items-center gap-4 p-4 border-2 border-black rounded-lg cursor-pointer transition-all shadow-brutalist ${selectedToken?.address === token.address
                            ? 'bg-purple-200 text-black'
                            : 'bg-white hover:bg-yellow-200 text-black'
                            }`}
                          onClick={() => setSelectedToken(token)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className="w-12 h-12 rounded-lg bg-purple-200 flex items-center justify-center font-black text-black border-2 border-black">
                            {token.symbol.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-black text-lg text-black">{token.name}</h3>
                            <p className="text-sm font-bold text-black opacity-75">{token.symbol}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-black text-lg text-black">Supply: {Number(token.totalSupply || 0) / (10 ** 18)}</p>
                            <p className="text-sm font-bold text-black">
                              {token.developer ? `${token.developer.slice(0, 6)}...` : 'Unknown'}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Trading Interface */}
            <div className="lg:col-span-2 space-y-6">
              {/* Selected Token Info */}
              {selectedToken && (
                <motion.div
                  className="relative border-3 border-black rounded-lg p-6 shadow-brutalist overflow-hidden"
                  style={{
                    backgroundImage: selectedToken.image ? `url(${selectedToken.image})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundColor: selectedToken.image ? 'rgba(255, 255, 255, 0.9)' : '#FEF3C7'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Overlay for better text readability */}
                  <div className="absolute inset-0 bg-white/80 rounded-lg"></div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-lg bg-purple-200 flex items-center justify-center font-black text-2xl text-black border-2 border-black">
                        {selectedToken.symbol.charAt(0)}
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-black">{selectedToken.name}</h2>
                        <p className="text-black font-bold">{selectedToken.symbol}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-yellow-100 border-2 border-black rounded-lg p-4">
                        <p className="text-sm font-bold text-black uppercase tracking-wide">Total Supply</p>
                        <p className="text-xl font-black text-black">{Number(selectedToken.totalSupply || 0) / (10 ** 18)}</p>
                      </div>
                      <div className="bg-yellow-100 border-2 border-black rounded-lg p-4">
                        <p className="text-sm font-bold text-black uppercase tracking-wide">Developer</p>
                        <p className="text-xl font-black text-black">
                          {selectedToken.developer ? `${selectedToken.developer.slice(0, 6)}...${selectedToken.developer.slice(-4)}` : 'Unknown'}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Buy/Sell Interface */}
              <div className="bg-yellow-100 border-3 border-black rounded-lg p-6 shadow-brutalist">
                <h3 className="text-xl font-black text-black mb-6">TRADE</h3>

                {/* Buy Section */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <h4 className="font-black text-black">BUY</h4>
                  </div>
                  <div className="space-y-3">
                    <input
                      type="number"
                      placeholder="Amount to buy"
                      value={buyAmount}
                      onChange={(e) => setBuyAmount(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-black rounded-lg bg-white text-black font-bold focus:outline-none focus:border-black shadow-brutalist"
                    />
                    <Button
                      variant="brutalist"
                      onClick={handleBuyTokens}
                      disabled={!selectedToken || !buyAmount || isTradingLoading}
                      className="w-full py-3 font-black"
                    >
                      {isTradingLoading ? 'BUYING...' : 'BUY TOKENS'}
                    </Button>
                  </div>
                </div>

                {/* Sell Section */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingDown className="w-5 h-5 text-red-600" />
                    <h4 className="font-black text-black">SELL</h4>
                  </div>
                  <div className="space-y-3">
                    <input
                      type="number"
                      placeholder="Amount to sell"
                      value={sellAmount}
                      onChange={(e) => setSellAmount(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-black rounded-lg bg-white text-black font-bold focus:outline-none focus:border-black shadow-brutalist"
                    />
                    <Button
                      variant="brutalist"
                      onClick={handleSellTokens}
                      disabled={!selectedToken || !sellAmount || isTradingLoading}
                      className="w-full py-3 font-black"
                    >
                      {isTradingLoading ? 'SELLING...' : 'SELL TOKENS'}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Liquidity Manager */}
              <div className="bg-yellow-100 border-3 border-black rounded-lg p-6 shadow-brutalist">
                <h3 className="text-xl font-black text-black mb-6">LIQUIDITY POOLS</h3>
                <UniswapLiquidityManager
                  tokenAddress={selectedToken?.address || ''}
                  tokenSymbol={selectedToken?.symbol || ''}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}