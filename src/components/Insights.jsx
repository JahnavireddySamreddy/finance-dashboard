export default function Insights({ transactions }) {
  const expenses = transactions.filter(t => t.type === "expense");

  const categoryTotals = {};
  expenses.forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  const highest = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="insights">
      <h2>Insights</h2>
      <p>
        Highest Spending Category: {highest ? highest[0] : "N/A"}
      </p>
    </div>
  );
}