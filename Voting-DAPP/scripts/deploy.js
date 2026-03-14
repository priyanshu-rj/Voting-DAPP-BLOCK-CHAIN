const hre = require("hardhat");

async function main() {
  const Voting = await hre.ethers.getContractFactory("Voting");


  const voting = await Voting.deploy(["Priyanshu", "Raag", "Sidharth"]);

  await voting.waitForDeployment();

  console.log("Voting contract deployed to:", await voting.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
