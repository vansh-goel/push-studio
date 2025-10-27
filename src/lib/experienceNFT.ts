// NFT and experience system - 2025-10-24T15:36:53.215Z
import { useReadContract, useWriteContract, useWaitForTransactionReceipt, useAccount } from 'wagmi';
import { getContractAddresses, EXPERIENCE_NFT_ABI } from './contracts';
import { useMemo, useState } from 'react';
// Improved error handling for experience-nft


export interface AvatarProgress {
    xp: bigint;
    levelIndex: number;
}

export interface LevelConfig {
    xpThreshold: bigint;
    metadataURI: string;
}

export const useExperienceNFT = () => {
    const { address } = useAccount();
    const { writeContract, data: hash, isPending } = useWriteContract();
    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
        hash,
    });
    const contractAddresses = getContractAddresses();

    // Check if contract is deployed (not zero address)
    const isContractDeployed = !!(
        contractAddresses.experienceNFT &&
        contractAddresses.experienceNFT !== '0x0000000000000000000000000000000000000000' &&
        contractAddresses.experienceNFT !== ''
    );

    // Debug logging
    console.log('🔍 ExperienceNFT Debug:', {
        address,
        contractAddress: contractAddresses.experienceNFT,
        isContractDeployed,
        isLocalDev: process.env.NODE_ENV === 'development'
    });

    // Only try to read contract if it's deployed
    const { data: contractName, error: nameError } = useReadContract({
        address: contractAddresses.experienceNFT as `0x${string}`,
        abi: EXPERIENCE_NFT_ABI,
        functionName: 'name',
        query: {
            enabled: isContractDeployed,
            retry: false,
        }
    });

    if (nameError && isContractDeployed) {
        console.error('❌ Contract not accessible:', nameError);
    } else if (contractName) {
        console.log('✅ Contract found:', contractName);
    }

    // Get user's avatar token ID - only if contract is deployed
    const { data: balanceOf, error: balanceError, isPending: balancePending } = useReadContract({
        address: contractAddresses.experienceNFT as `0x${string}`,
        abi: EXPERIENCE_NFT_ABI,
        functionName: 'balanceOf',
        args: address ? [address] : undefined,
        query: {
            enabled: !!address && isContractDeployed,
            retry: false,
        }
    });

    if (balanceError && isContractDeployed) {
        console.error('❌ Balance check failed:', balanceError);
    }

    if (balancePending) {
        console.log('⏳ Checking balance...');
    } else if (balanceOf !== undefined) {
        console.log('✅ Balance result:', balanceOf.toString());
    }

    // Get token ID - we need to find which token the user owns
    // Since the contract uses a counter, we'll try to find the token by checking ownership
    const { data: tokenId, error: tokenIdError } = useReadContract({
        address: contractAddresses.experienceNFT as `0x${string}`,
        abi: EXPERIENCE_NFT_ABI,
        functionName: 'ownerOf',
        args: [1n], // Try token ID 1 first
        query: {
            enabled: !!address && !!balanceOf && balanceOf > 0n && isContractDeployed,
            retry: false,
        }
    });

    // If token ID 1 is owned by the user, use it; otherwise we need to find the correct token
    const userTokenId = tokenId && tokenId.toLowerCase() === address?.toLowerCase() ? 1n : undefined;

    console.log('🔍 Token ID logic:', {
        balanceOf: balanceOf?.toString(),
        tokenId: tokenId?.toString(),
        userTokenId: userTokenId?.toString(),
        address: address?.toLowerCase()
    });

    if (tokenIdError && isContractDeployed) {
        console.error('❌ Token ownership check failed:', tokenIdError);
    }

    // Get avatar progress - only if contract is deployed
    const { data: avatarProgress } = useReadContract({
        address: contractAddresses.experienceNFT as `0x${string}`,
        abi: EXPERIENCE_NFT_ABI,
        functionName: 'avatarProgress',
        args: userTokenId ? [userTokenId] : undefined,
        query: {
            enabled: !!userTokenId && isContractDeployed,
        }
    });

    // Get level configurations - only if contract is deployed
    const { data: _levels } = useReadContract({
        address: contractAddresses.experienceNFT as `0x${string}`,
        abi: EXPERIENCE_NFT_ABI,
        functionName: 'levels',
        args: [0n], // Get first level to check if contract is deployed
        query: {
            enabled: isContractDeployed,
        }
    });

    // Get token URI for current level - only if contract is deployed
    const { data: tokenURI } = useReadContract({
        address: contractAddresses.experienceNFT as `0x${string}`,
        abi: EXPERIENCE_NFT_ABI,
        functionName: 'tokenURI',
        args: userTokenId ? [userTokenId] : undefined,
        query: {
            enabled: !!userTokenId && isContractDeployed,
        }
    });

    const hasAvatar = useMemo(() => {
        return balanceOf && balanceOf > 0n;
    }, [balanceOf]);

    const experience = useMemo(() => {
        if (!avatarProgress) return 0;
        return Number(avatarProgress.xp);
    }, [avatarProgress]);

    const levelIndex = useMemo(() => {
        if (!avatarProgress) return 0;
        return avatarProgress.levelIndex;
    }, [avatarProgress]);

    const experienceLevel = useMemo(() => {
        if (experience < 100) return "Apprentice";
        if (experience < 300) return "Artisan";
        if (experience < 600) return "Maestro";
        return "Visionary";
    }, [experience]);

    const mintAvatar = async () => {
        if (!address) throw new Error('No wallet connected');
        if (!isContractDeployed) throw new Error('Experience NFT contract not deployed');

        try {
            await writeContract({
                address: contractAddresses.experienceNFT as `0x${string}`,
                abi: EXPERIENCE_NFT_ABI,
                functionName: 'mint',
                args: [address],
            });
        } catch (error) {
            console.error('Failed to mint avatar:', error);
            throw error;
        }
    };

    const earnExperience = async (amount: number) => {
        if (!userTokenId) throw new Error('No avatar found');
        if (!isContractDeployed) {
            console.warn('Experience NFT contract not deployed, skipping experience earning');
            return; // Silently skip if contract not deployed
        }

        try {
            await writeContract({
                address: contractAddresses.experienceNFT as `0x${string}`,
                abi: EXPERIENCE_NFT_ABI,
                functionName: 'earnExperience',
                args: [userTokenId, BigInt(amount)],
            });
            console.log('✅ Experience transaction submitted:', hash);
        } catch (error) {
            console.error('Failed to earn experience:', error);
            throw error;
        }
    };

    return {
        hasAvatar,
        experience,
        levelIndex,
        experienceLevel,
        tokenId: userTokenId,
        tokenURI,
        mintAvatar,
        earnExperience,
        isLoading: hasAvatar && !avatarProgress,
        isContractDeployed,
        // Transaction status
        isPending,
        isConfirming,
        isSuccess,
        transactionHash: hash,
    };
};

// Level configurations based on the contract deployment
export const EXPERIENCE_LEVELS = [
    { threshold: 0, name: "Apprentice", description: "Starting your creative journey" },
    { threshold: 100, name: "Artisan", description: "Developing your craft" },
    { threshold: 300, name: "Maestro", description: "Mastering your skills" },
    { threshold: 600, name: "Visionary", description: "Leading the creative revolution" },
] as const;

export const getLevelFromExperience = (xp: number) => {
    for (let i = EXPERIENCE_LEVELS.length - 1; i >= 0; i--) {
        if (xp >= EXPERIENCE_LEVELS[i].threshold) {
            return EXPERIENCE_LEVELS[i];
        }
    }
    return EXPERIENCE_LEVELS[0];
};
