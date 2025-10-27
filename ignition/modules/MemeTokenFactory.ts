import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const MemeTokenFactoryModule = buildModule("MemeTokenFactoryModule", (m) => {
    // MemeTokenFactory has no constructor parameters
    const memeTokenFactory = m.contract("MemeTokenFactory", []);

    return { memeTokenFactory };
});

export default MemeTokenFactoryModule;
