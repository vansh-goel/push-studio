import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const AllContractsModule = buildModule("AllContractsModule", (m) => {
    // Deploy MemeTokenFactory (factory contract, not individual tokens)
    const memeTokenFactory = m.contract("MemeTokenFactory", []);

    // Deploy ExperienceNFT with constructor parameters
    const xpThresholds = [0, 100, 300, 600];
    const metadataURIs = [
        "ipfs://placeholder-apprentice",
        "ipfs://placeholder-artisan",
        "ipfs://placeholder-maestro",
        "ipfs://placeholder-visionary"
    ];
    const experienceNFT = m.contract("ExperienceNFT", [xpThresholds, metadataURIs]);

    // Deploy UniswapV3Liquidity (no constructor parameters)
    const uniswapV3Liquidity = m.contract("UniswapV3Liquidity", []);

    return {
        memeTokenFactory,
        experienceNFT,
        uniswapV3Liquidity
    };
});

export default AllContractsModule;
