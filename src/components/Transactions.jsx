import { useState } from "react";

export default function Transactions({ transactions, setTransactions, role }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = transactions.filter(t =>
    (filter === "all" || t.type === filter) &&
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="transactions">
      <h2>Transactions</h2>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td
                colSpan="4"
                style={{
                  textAlign: "center",
                  padding: "20px",
                  color: "#6b7280",
                  fontStyle: "italic"
                }}
              >
                No transactions found
              </td>
            </tr>
          ) : (
            filtered.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.category}</td>
                <td>₹{t.amount}</td>
                <td
                  style={{
                    color: t.type === "income" ? "green" : "red",
                    fontWeight: "500"
                  }}
                >
                  {t.type}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Admin Action */}
      {role === "admin" && (
        <button
          onClick={() =>
            setTransactions([
              ...transactions,
              {
                id: Date.now(),
                date: "2026-04-05",
                amount: 1000,
                category: "New",
                type: "expense",
              },
            ])
          }
        >
          + Add Transaction
        </button>
      )}
    </div>
  );
}