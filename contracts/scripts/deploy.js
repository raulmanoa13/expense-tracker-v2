import hardhat from "hardhat";
const { ethers } = hardhat;

async function main() {
  const ExpenseTracker = await hre.ethers.getContractFactory("ExpenseTracker");

  const expenseTracker = await ExpenseTracker.deploy();

  await expenseTracker.waitForDeployment();

  console.log("Contract deployed to:", await expenseTracker.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});