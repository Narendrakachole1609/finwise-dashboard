function Analytics() {
  return (
    <div className="page-container">
      <h1>📊 Analytics</h1>
      <p className="page-subtitle">
        Analytics based on sample dummy data
      </p>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Total Transactions</h3>
          <p>245</p>
        </div>

        <div className="analytics-card">
          <h3>Monthly Growth</h3>
          <p>+12%</p>
        </div>

        <div className="analytics-card">
          <h3>Average Expense</h3>
          <p>₹8,500</p>
        </div>

        <div className="analytics-card">
          <h3>Savings Rate</h3>
          <p>28%</p>
        </div>
      </div>

      <div className="coming-soon">
        🚀 Analytics Dashboard Coming Soon
      </div>
    </div>
  );
}

export default Analytics;