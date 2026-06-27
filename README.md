# 💰 Expense Tracker v2

A decentralized expense tracking application that leverages Ethereum smart contracts to securely store financial records on-chain. The application provides a modern dashboard with real-time analytics, transaction history, and interactive charts powered by React and Chart.js.

## 📸 Application Preview

![Dashboard](screenshots/dashboard.png)

---


## 🚀 Features

### 🔗 Blockchain Integration

* Connect Ethereum wallet using MetaMask
* Store expense records securely on-chain
* Read transaction history directly from the smart contract
* Interact with Ethereum using Ethers.js

### 💵 Expense Management

* Add new expense records
* Categorize each expense
* View complete transaction history
* Automatic timestamp generation

### 📊 Dashboard Analytics

* Total Expenses
* Total Transactions
* Average Expense
* Monthly Expense Summary
* Monthly Transaction Count
* Highest Expense
* Top Spending Category

### 📈 Data Visualization

* Line Chart for expense trends
* Pie Chart showing spending by category

### 🔍 Search & Sorting

* Search expenses by description
* Sort A-Z
* Sort Z-A
* Sort Highest Amount
* Sort Lowest Amount

---

## 🛠 Tech Stack

| Technology | Usage                      |
| ---------- | -------------------------- |
| Solidity   | Smart Contract             |
| Hardhat    | Smart Contract Development |
| React      | Frontend                   |
| Vite       | Build Tool                 |
| Ethers.js  | Blockchain Interaction     |
| MetaMask   | Wallet Authentication      |
| Chart.js   | Analytics Visualization    |

---

## 📂 Project Structure

```text
expense-tracker-v2/
├── contracts/
├── ignition/
├── public/
├── src/
│   ├── App.jsx
│   ├── abi.js
│   └── main.jsx
├── test/
├── package.json
└── README.md
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/raulmanoa13/expense-tracker-v2.git
```

Install dependencies

```bash
npm install
```

Run the frontend

```bash
npm run dev
```

Compile the smart contract

```bash
npx hardhat compile
```

Run a local Hardhat node

```bash
npx hardhat node
```

Deploy the smart contract

```bash
npx hardhat run ignition/modules/deploy.js --network localhost
```

---

## 📸 Application Preview

Add screenshots here:

* Wallet Connection
* Dashboard
* Analytics Cards
* Expense Table
* Line Chart
* Pie Chart

---

## 🎯 Future Improvements

* Edit expense records
* Delete expense records
* Multi-wallet support
* Export transaction history
* Deploy to Ethereum Sepolia Testnet
* Responsive mobile design
* Dark/Light mode
* Gas usage optimization

---

## 👨‍💻 Author

**Raul Manoa**

GitHub: https://github.com/raulmanoa13

---

## 📄 License

This project is licensed under the MIT License.
