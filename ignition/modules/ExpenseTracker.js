import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const ExpenseTrackerModule = buildModule("ExpenseTrackerModule", (m) => {
  const expenseTracker = m.contract("ExpenseTracker");
  return { expenseTracker };
});

export default ExpenseTrackerModule;