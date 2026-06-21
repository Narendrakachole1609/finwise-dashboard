import Header from "../component/Header";
import Card from "../component/Card";
import Chart from "../component/Chart";
import PieChartBox from "../component/PieChartBox";
import TransactionList from "../component/TransactionList";
import { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function Dashboard() {

  // =========================
  // STATES
  // =========================

  const [transactions, setTransactions] = useState([]);

  const [form, setForm] = useState({
    date: null,
    category: "",
    amount: "",
    type: "Expense"
  });

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [month, setMonth] = useState("");
  const [dark, setDark] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // =========================
  // LOAD LOCAL STORAGE
  // =========================

  useEffect(() => {
    const saved = localStorage.getItem("transactions");

    if (saved) {
  const parsed = JSON.parse(saved).map((t) => ({
    ...t,
    date: t.date ? new Date(t.date) : null
  }));

  setTransactions(parsed);
} else {
  setTransactions([]);
}

    setLoaded(true);
  }, []);

  // =========================
  // DARK MODE
  // =========================

  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [dark]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setDark(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "theme",
      dark ? "dark" : "light"
    );
  }, [dark]);

  // =========================
  // SAVE LOCAL STORAGE
  // =========================

  useEffect(() => {

    if (!loaded) return;

    const formatted = transactions.map((t) => ({
      ...t,
      date: t.date
        ? t.date.toISOString()
        : null
    }));

    localStorage.setItem(
      "transactions",
      JSON.stringify(formatted)
    );

  }, [transactions, loaded]);

  // =========================
  // FORM INPUT
  // =========================

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // =========================
  // ADD / UPDATE
  // =========================

  const addTransaction = () => {

    if (
      !form.date ||
      !form.category ||
      !form.amount
    ) {
      alert("Fill all fields");
      return;
    }

    if (editId) {

      setTransactions(
        transactions.map((t) =>
          t.id === editId
            ? {
                ...form,
                id: editId,
                amount: Number(form.amount)
              }
            : t
        )
      );

      setEditId(null);

    } else {

      const newTransaction = {
        id: Date.now(),
        ...form,
        amount: Number(form.amount)
      };

      setTransactions([
        ...transactions,
        newTransaction
      ]);
    }

    setForm({
      date: null,
      category: "",
      amount: "",
      type: "Expense"
    });
  };

  // =========================
  // DELETE
  // =========================

  const deleteTransaction = (id) => {

    if (
      window.confirm(
        "Are you sure you want to delete?"
      )
    ) {
      setTransactions(
        transactions.filter(
          (t) => t.id !== id
        )
      );
    }
  };

  // =========================
  // EDIT
  // =========================

  const handleEdit = (t) => {

    setForm({
      ...t,
      date: t.date
        ? new Date(t.date)
        : null
    });

    setEditId(t.id);
  };

  // =========================
  // CALCULATIONS
  // =========================

  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  // =========================
  // FILTERS
  // =========================

  const filteredTransactions =
    transactions.filter((t) => {

      const matchFilter =
        filter === "All" ||
        t.type === filter;

      const matchSearch =
        t.category
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchMonth = month
        ? new Date(t.date)
            .toISOString()
            .slice(0, 7) === month
        : true;

      return (
        matchFilter &&
        matchSearch &&
        matchMonth
      );
    });

  // =========================
  // UI
  // =========================

 
  return (
  <>
    <Header
      dark={dark}
      setDark={setDark}
    />

    {/* CARDS */}
    <div className="cards">
      <Card
        title="Balance"
        amount={balance}
      />

      <Card
        title="Income"
        amount={income}
      />

      <Card
        title="Expense"
        amount={expense}
      />
    </div>

    {/* FORM */}
    <div className="form">
      <DatePicker
        placeholderText="Select Date"
        selected={form.date}
        onChange={(date) =>
          setForm({
            ...form,
            date
          })
        }
        dateFormat="dd MMM yyyy"
      />

      <select
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option value="">Select Category</option>
        <option value="Salary">Salary</option>
        <option value="Freelance">Freelance</option>
        <option value="Food">Food</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Travel">Travel</option>
        <option value="Rent">Rent</option>
      </select>

      <input
        name="amount"
        placeholder="Amount"
        value={form.amount}
        onChange={handleChange}
      />

      <select
        name="type"
        value={form.type}
        onChange={handleChange}
      >
        <option>Income</option>
        <option>Expense</option>
      </select>

      <button onClick={addTransaction}>
        {editId ? "Update" : "Add"}
      </button>
    </div>

    {/* FILTER */}
    <div className="filter">
      <button
        className={filter === "All" ? "active" : ""}
        onClick={() => setFilter("All")}
      >
        All
      </button>

      <button
        className={filter === "Income" ? "active" : ""}
        onClick={() => setFilter("Income")}
      >
        Income
      </button>

      <button
        className={filter === "Expense" ? "active" : ""}
        onClick={() => setFilter("Expense")}
      >
        Expense
      </button>
    </div>

    {/* CHARTS */}
    <div className="charts">
      <Chart
        transactions={filteredTransactions}
      />

      <PieChartBox
        transactions={filteredTransactions}
      />
    </div>

    {/* TRANSACTIONS */}
     <TransactionList
      transactions={filteredTransactions}
      onDelete={deleteTransaction}
      onEdit={handleEdit}
    />
  </>
);
}  

export default Dashboard;