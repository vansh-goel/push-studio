import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const UniswapV3LiquidityModule = buildModule("UniswapV3LiquidityModule", (m) => {
    // UniswapV3Liquidity has no constructor parameters
    const uniswapV3Liquidity = m.contract("UniswapV3Liquidity", []);

    return { uniswapV3Liquidity };
});

export default UniswapV3LiquidityModule;
