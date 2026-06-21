function TransactionList({ transactions, onDelete, onEdit }) {
  return (
    <div className="transactions">
    <h2>
 Transactions ({transactions.length})
</h2>
      <div className="transaction-header">
  <span>Date</span>
  <span>Category</span>
  <span>Amount</span>
  <span>Type</span>
  <span>Edit</span>
  <span>Delete</span>
</div>

      {transactions.length === 0 ? (
        <p className="empty">No transactions yet 🚀</p>
      ) : (
        transactions.map((t) => (
          <div key={t.id} className="transaction">
            <span>
              {t.date ? new Date(t.date).toLocaleDateString() : "No Date"}
            </span>

            <span className={`tag ${t.category.toLowerCase()}`}>
              {t.category}
            </span>

            <span>₹{t.amount}</span>
            <span>{t.type}</span>

            <button onClick={() => onEdit(t)}>Edit</button>
            <button onClick={() => onDelete(t.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default TransactionList;