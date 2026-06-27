import {
Chart as ChartJS,
CategoryScale,
LinearScale,
PointElement,
LineElement,
BarElement,
Title,
Tooltip,
Legend,
ArcElement,
} from "chart.js";

import { Line, Pie } from "react-chartjs-2";
import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { abi } from "./abi";

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

ChartJS.register(
CategoryScale,
LinearScale,
PointElement,
LineElement,
BarElement,
ArcElement,
Title,
Tooltip,
Legend
);

function App() {

const [account, setAccount] = useState("");
const [description, setDescription] = useState("");
const [category, setCategory] = useState(""); // 🔥 NEW
const [amount, setAmount] = useState("");
const [expenses, setExpenses] = useState([]);
const [loading, setLoading] = useState(false);

const [search, setSearch] = useState("");
const [sortBy, setSortBy] = useState("default");

// CONTRACT
const getContract = async () => {
if (!window.ethereum) return null;

const provider = new ethers.BrowserProvider(window.ethereum);
const signer = await provider.getSigner();

return new ethers.Contract(contractAddress, abi, signer);
};

// CONNECT
const connectWallet = async () => {
const acc = await window.ethereum.request({
method: "eth_requestAccounts",
});
setAccount(acc[0]);
};

// LOAD
const loadExpenses = async () => {
const contract = await getContract();
if (!contract) return;

// 🔥 FIX: struct sudah berubah (category ada)
const data = await contract.getExpenses();

const formatted = data.map((e) => ({
description: e[0],
category: e[1],
amount: parseInt(e[2].toString(), 10),
timestamp: Number(e[3]),
}));

setExpenses(formatted);
};

// ADD
const addExpense = async () => {
if (!description || !category || !amount) return;

setLoading(true);

const contract = await getContract();

const tx = await contract.addExpense(
description,
category,
Number(amount)
);

await tx.wait();

setDescription("");
setCategory("");
setAmount("");

await loadExpenses();

setLoading(false);
};

useEffect(() => {
if (account) loadExpenses();
}, [account]);

// FILTER
const filtered = expenses
.filter((e) =>
e.description.toLowerCase().includes(search.toLowerCase())
)
.sort((a, b) => {
switch (sortBy) {
case "high":
return Number(b.amount) - Number(a.amount);
case "low":
return Number(a.amount) - Number(b.amount);
case "az":
return a.description.localeCompare(b.description);
case "za":
return b.description.localeCompare(a.description);
default:
return 0;
}
});

// SUMMARY
const total = filtered.reduce((sum, e) => sum + e.amount, 0);
const count = filtered.length;
const avg = count ? total / count : 0;

// BULAN SEKARANG
const currentMonth = new Date().getMonth();
const currentYear = new Date().getFullYear();

// FILTER BULAN INI
const monthlyExpenses = expenses.filter((e) => {
const date = new Date(e.timestamp * 1000);

return (
date.getMonth() === currentMonth &&
date.getFullYear() === currentYear
);
});

// TOTAL BULAN INI
const monthlyTotal = monthlyExpenses.reduce(
(sum, e) => sum + Number(e.amount),
0
);

// JUMLAH TRANSAKSI BULAN INI
const monthlyCount = monthlyExpenses.length;

// TRANSAKSI TERBESAR
const highestExpense =
expenses.length > 0
? expenses.reduce((max, e) =>
Number(e.amount) > Number(max.amount)
? e
: max
)
: null;

// KATEGORI TERBESAR
const categoryTotals = {};

expenses.forEach((e) => {
if (!categoryTotals[e.category]) {
categoryTotals[e.category] = 0;
}

categoryTotals[e.category] += Number(e.amount);
});

let topCategory = "-";
let topAmount = 0;

for (const cat in categoryTotals) {
if (categoryTotals[cat] > topAmount) {
topAmount = categoryTotals[cat];
topCategory = cat;
}
}

// PIE CHART DATA (🔥 NEW)
const categoryMap = {};

expenses.forEach((e) => {
if (!categoryMap[e.category]) {
categoryMap[e.category] = 0;
}
categoryMap[e.category] += Number(e.amount);
});

const pieData = {
labels: Object.keys(categoryMap),
datasets: [
{
data: Object.values(categoryMap),
backgroundColor: [
"#4f46e5",
"#22c55e",
"#f97316",
"#ef4444",
"#06b6d4",
"#a855f7",
],
},
],
};

// LINE CHART
const chartData = {
labels: filtered.map((_, i) => `TX ${i + 1}`),
datasets: [
{
label: "Pengeluaran",
data: filtered.map((e) => Number(e.amount)),
borderColor: "#4f46e5",
backgroundColor: "rgba(79,70,229,0.2)",
tension: 0.3,
},
],
};

return (
<div style={styles.body}>

{/* HEADER */}
<div style={styles.header}>
<h2>💰 Blockchain Expense Tracker</h2>

{!account ? (
<button style={styles.btn} onClick={connectWallet}>
Connect Wallet
</button>
) : (
<div style={styles.wallet}>
🔗 {account.slice(0, 6)}...{account.slice(-4)}
</div>
)}
</div>

{/* INPUT */}
<div style={styles.card}>
<input
style={styles.input}
placeholder="Description"
value={description}
onChange={(e) => setDescription(e.target.value)}
/>

<input
style={styles.input}
placeholder="Category (makan, transport)"
value={category}
onChange={(e) => setCategory(e.target.value)}
/>

<input
style={styles.input}
placeholder="Amount"
type="number"
value={amount}
onChange={(e) => setAmount(e.target.value)}
/>

<button style={styles.btn} onClick={addExpense}>
{loading ? "Processing..." : "Add Expense"}
</button>
</div>

{/* SUMMARY */}
<div style={styles.grid}>
<div style={styles.cardSmall}>
<h4>Total</h4>
<p>Rp {total.toLocaleString("id-ID")}</p>
</div>

<div style={styles.cardSmall}>
<h4>Transactions</h4>
<p>{count}</p>
</div>

<div style={styles.cardSmall}>
<h4>Average</h4>
<p>Rp {avg.toLocaleString("id-ID")}</p>
</div>
</div>

<div style={styles.grid}>
<div style={styles.cardSmall}>
<h4>📅 Bulan Ini</h4>
<p>Rp {monthlyTotal.toLocaleString("id-ID")}</p>
</div>

<div style={styles.cardSmall}>
<h4>🧾 Transaksi Bulan Ini</h4>
<p>{monthlyCount}</p>
</div>

<div style={styles.cardSmall}>
<h4>🏆 Kategori Terbesar</h4>
<p>{topCategory}</p>
</div>

<div style={styles.cardSmall}>
<h4>💸 Pengeluaran Terbesar</h4>
<p>
{highestExpense
? `Rp ${Number(
highestExpense.amount
).toLocaleString("id-ID")}`
: "-"}
</p>
</div>
</div>

{/* CHARTS */}
<div style={styles.card}>
<h3>📊 Line Chart</h3>
<Line data={chartData} />
</div>

<div style={styles.card}>
<h3>🍕 Pie Chart (Category)</h3>
<Pie data={pieData} />
</div>

{/* FILTER */}
<div style={styles.card}>
<input
style={styles.input}
placeholder="Search..."
value={search}
onChange={(e) => setSearch(e.target.value)}
/>

<select style={styles.input} onChange={(e) => setSortBy(e.target.value)}>
<option value="default">Default</option>
<option value="az">A-Z</option>
<option value="za">Z-A</option>
<option value="high">Highest</option>
<option value="low">Lowest</option>
</select>
</div>

{/* TABLE */}
<div style={styles.card}>
<table style={styles.table}>
<thead>
<tr>
<th>#</th>
<th>Description</th>
<th>Category</th>
<th>Amount</th>
<th>Time</th>
</tr>
</thead>

<tbody>
{filtered.map((e, i) => (
<tr key={i}>
<td>{i + 1}</td>
<td>{e.description}</td>
<td>{e.category}</td>
<td>Rp {Number(e.amount).toLocaleString("id-ID")}</td>
<td>{new Date(e.timestamp * 1000).toLocaleString()}</td>
</tr>
))}
</tbody>
</table>
</div>

</div>
);
}

// STYLES (tetap kamu)
const styles = {
body: {
background: "#0f172a",
minHeight: "100vh",
padding: 20,
color: "#fff",
fontFamily: "Arial",
},
header: {
display: "flex",
justifyContent: "space-between",
alignItems: "center",
marginBottom: 20,
},
wallet: {
background: "#1e293b",
padding: "8px 12px",
borderRadius: 8,
},
card: {
background: "#1e293b",
padding: 15,
borderRadius: 12,
marginBottom: 15,
},
cardSmall: {
background: "#334155",
padding: 15,
borderRadius: 12,
flex: 1,
},
grid: {
display: "flex",
gap: 10,
marginBottom: 15,
},
input: {
padding: 10,
marginRight: 10,
borderRadius: 8,
border: "none",
width: 200,
},
btn: {
padding: "10px 15px",
background: "#4f46e5",
color: "white",
border: "none",
borderRadius: 8,
cursor: "pointer",
},
table: {
width: "100%",
borderCollapse: "collapse",
},
};

export default App;