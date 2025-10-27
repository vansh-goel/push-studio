require("@nomicfoundation/hardhat-toolbox");
require("@nomicfoundation/hardhat-ethers");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks: {
    baseSepolia: {
      url: process.env.BASE_SEPOLIA_RPC_URL || "https://sepolia.base.org",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      chainId: 84532,
    },
    pushDonut: {
      url: process.env.NEXT_PUBLIC_PUSH_DONUT_RPC_URL || "https://evm.rpc-testnet-donut-node1.push.org/",
      accounts: process.env.NEXT_PUBLIC_PRIVATE_KEY ? [process.env.NEXT_PUBLIC_PRIVATE_KEY] : [],
      chainId: 42101,
      gasPrice: 1000000000, // 1 gwei
    },
    hardhat: {
      chainId: 31337,
    },
  },
  etherscan: {
    apiKey: {
      baseSepolia: process.env.BASESCAN_API_KEY || "",
      pushDonut: "", // No API key required for Push Chain Donut Explorer
    },
    customChains: [
      {
        network: "baseSepolia",
        chainId: 84532,
        urls: {
          apiURL: "https://api-sepolia.basescan.org/api",
          browserURL: "https://sepolia.basescan.org"
        }
      },
      {
        network: "pushDonut",
        chainId: 42101,
        urls: {
          apiURL: "https://donut.push.network/api",
          browserURL: "https://donut.push.network"
        }
      }
    ]
  }
};