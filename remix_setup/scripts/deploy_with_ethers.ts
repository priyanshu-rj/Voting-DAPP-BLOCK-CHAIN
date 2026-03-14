// scripts/deploy_with_ethers.ts
// This script deploys the "MyWallet" contract using ethers.js in Remix Desktop.
// Make sure "MyWallet.sol" is compiled before running this script.

import { deploy } from './ethers-lib'

;(async () => {
  try {
    // Deploy MyWallet contract
    const result = await deploy('MyWallet', [])
    console.log(`MyWallet deployed at address: ${result.address}`)
  } catch (e) {
    console.log(e.message)
  }
})()
