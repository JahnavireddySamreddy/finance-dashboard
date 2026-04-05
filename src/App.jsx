import { useState } from "react";
import "./App.css";
import { initialTransactions } from "./data/data";
import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import RoleSwitcher from "./components/RoleSwitcher";

export default function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [role, setRole] = useState("viewer");

  return (
    <div className="container">

      <div className="header">
        <h1 className="title">Finance Dashboard</h1>
        <RoleSwitcher role={role} setRole={setRole} />
      </div>

      <SummaryCards transactions={transactions} />

      <Charts transactions={transactions} />

      <Transactions
        transactions={transactions}
        setTransactions={setTransactions}
        role={role}
      />

      <Insights transactions={transactions} />

    </div>
  );
}