require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: "0.8.24",
  networks: {
    hardhat: {},
    localhost: {
      url: "http://127.0.0.1:8545",
      accounts: [process.env.PRIVATE_KEY]
    },
    // You can enable this later for Sepolia:
    // sepolia: {
    //   url: process.env.ALCHEMY_URL,
    //   accounts: [process.env.PRIVATE_KEY],
    // },
  },
};
