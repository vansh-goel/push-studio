import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const ExperienceNFTModule = buildModule("ExperienceNFTModule", (m) => {
    // ExperienceNFT constructor parameters
    const xpThresholds = [0, 100, 300, 600];
    const metadataURIs = [
        "ipfs://placeholder-apprentice",
        "ipfs://placeholder-artisan",
        "ipfs://placeholder-maestro",
        "ipfs://placeholder-visionary"
    ];

    const experienceNFT = m.contract("ExperienceNFT", [xpThresholds, metadataURIs]);

    return { experienceNFT };
});

export default ExperienceNFTModule;
