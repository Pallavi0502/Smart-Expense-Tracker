
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:8080/api/expenses";

function App() {
  const [filterCategory, setFilterCategory] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
const [filterType, setFilterType] = useState("ALL");
const [fromDate, setFromDate] = useState("");
const [toDate, setToDate] = useState("");

    const [expenses, setExpenses] = useState([]);

    const [expense, setExpense] = useState({
        amount: "",
        category: "",
        description: "",
        type: "EXPENSE",
        date: ""
    });

    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);

    // Calculate dashboard values
    const totalIncome = expenses
        .filter(item => item.type === "INCOME")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    const totalExpenses = expenses
        .filter(item => item.type === "EXPENSE")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    const balance = totalIncome - totalExpenses;

    const totalTransactions = expenses.length;

    // Format currency
    const formatAmount = (amount) => {
        return Number(amount).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            minimumFractionDigits: 2
        });
    };

    // GET all transactions
    const fetchExpenses = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_URL);
            setExpenses(response.data);
        } catch (error) {
            console.error("Fetching error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    // Handle form changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setExpense(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Reset form
    const resetForm = () => {
        setExpense({
            amount: "",
            category: "",
            description: "",
            type: "EXPENSE",
            date: ""
        });

        setEditId(null);
    };

    // ADD or UPDATE transaction
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!expense.amount || Number(expense.amount) <= 0) {
            alert("Enter a valid amount");
            return;
        }

        if (!expense.category.trim()) {
            alert("Category is required");
            return;
        }

        if (!expense.description.trim()) {
            alert("Description is required");
            return;
        }

        if (!expense.date) {
            alert("Please select a date");
            return;
        }

        try {
            if (editId !== null) {
                await axios.put(
                    `${API_URL}/${editId}`,
                    expense
                );

                alert("Transaction updated successfully!");
            } else {
                await axios.post(API_URL, expense);

                alert("Transaction added successfully!");
            }

            resetForm();
            await fetchExpenses();

        } catch (error) {
            console.error(error.response?.data || error.message);

            alert(
                error.response?.data?.message ||
                "Operation failed!"
            );
        }
    };

    // EDIT transaction
    const editExpense = (item) => {
        setExpense({
            amount: item.amount,
            category: item.category,
            description: item.description,
            type: item.type,
            date: item.date
        });

        setEditId(item.id);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // DELETE transaction
    const deleteExpense = async (id) => {

        if (!window.confirm("Are you sure you want to delete?")) {
            return;
        }

        try {
            await axios.delete(`${API_URL}/${id}`);

            alert("Transaction deleted successfully!");

            if (editId === id) {
                resetForm();
            }

            await fetchExpenses();

        } catch (error) {
            console.error(error);
            alert("Delete failed!");
        }
    };
    const filteredExpenses = expenses.filter(item => {

    const matchesSearch =
        (item.category || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||

        (item.description || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

    const matchesType =
        filterType === "ALL" ||
        item.type === filterType;

    const matchesCategory =
        filterCategory === "ALL" ||
        item.category === filterCategory;

    const matchesFromDate =
        !fromDate || item.date >= fromDate;

    const matchesToDate =
        !toDate || item.date <= toDate;

    return matchesSearch &&
           matchesType &&
           matchesCategory &&
           matchesFromDate &&
           matchesToDate;
});
const categories = [
    ...new Set(
        expenses
            .map(item => item.category)
            .filter(Boolean)
    )
];

    return (
        <div className="app-container">

            {/* Header */}
            <header className="header">
                <div>
                    <h1>Expense Tracker</h1>
                    <p>Manage your money smartly</p>
                </div>

                <div className="header-icon">
                    ₹
                </div>
            </header>

            {/* Dashboard Cards */}
            <section className="dashboard">

                <div className="summary-card income-card">
                    <p>Total Income</p>
                    <h2>{formatAmount(totalIncome)}</h2>
                    <span>Money received</span>
                </div>

                <div className="summary-card expense-card">
                    <p>Total Expenses</p>
                    <h2>{formatAmount(totalExpenses)}</h2>
                    <span>Money spent</span>
                </div>

                <div className="summary-card balance-card">
                    <p>Current Balance</p>
                    <h2>{formatAmount(balance)}</h2>
                    <span>Available balance</span>
                </div>

                <div className="summary-card transaction-card">
                    <p>Total Transactions</p>
                    <h2>{totalTransactions}</h2>
                    <span>Recorded transactions</span>
                </div>

            </section>

            {/* Add / Edit Form */}
            <section className="form-section">

                <div className="section-heading">
                    <h2>
                        {editId !== null
                            ? "Edit Transaction"
                            : "Add New Transaction"}
                    </h2>
                    <p>Enter your transaction details below</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Amount (₹)</label>
                            <input
                                type="number"
                                name="amount"
                                placeholder="Enter amount"
                                value={expense.amount}
                                onChange={handleChange}
                                min="0.01"
                                step="0.01"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Category</label>
                            <input
                                type="text"
                                name="category"
                                placeholder="e.g. Food, Salary"
                                value={expense.category}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Description</label>
                            <input
                                type="text"
                                name="description"
                                placeholder="Enter description"
                                value={expense.description}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Date</label>
                            <input
                                type="date"
                                name="date"
                                value={expense.date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Transaction Type</label>
                            <select
                                name="type"
                                value={expense.type}
                                onChange={handleChange}
                            >
                                <option value="EXPENSE">Expense</option>
                                <option value="INCOME">Income</option>
                            </select>
                        </div>

                    </div>

                    <div className="form-actions">

                        <button type="submit" className="primary-btn">
                            {editId !== null
                                ? "Update Transaction"
                                : "Add Transaction"}
                        </button>

                        {editId !== null && (
                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>

            </section>

            {/* Transactions Table */}
            <section className="transactions-section">

                <div className="section-heading">
                    <h2>Recent Transactions</h2>
                    <p>View and manage all your transactions</p>
                </div>

<div className="filter-section">

    <input
        type="text"
        placeholder="Search by category or description..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
    />
    <input
    type="date"
    value={fromDate}
    onChange={(e) => setFromDate(e.target.value)}
    title="From Date"
/>

<input
    type="date"
    value={toDate}
    onChange={(e) => setToDate(e.target.value)}
    title="To Date"
/>

    <select
        value={filterType}
        onChange={(e) => setFilterType(e.target.value)}
    >
        <option value="ALL">All Transactions</option>
        <option value="INCOME">Income</option>
        <option value="EXPENSE">Expense</option>
    </select>
<select
    value={filterCategory}
    onChange={(e) => setFilterCategory(e.target.value)}
>
    <option value="ALL">All Categories</option>

    {categories.map(category => (
        <option key={category} value={category}>
            {category}
        </option>
    ))}
</select>
<input
    type="date"
    value={fromDate}
    onChange={(e) => setFromDate(e.target.value)}
    title="From Date"
/>

<input
    type="date"
    value={toDate}
    onChange={(e) => setToDate(e.target.value)}
    title="To Date"
/>
   <button
    className="cancel-btn"
    onClick={() => {
        setSearchTerm("");
        setFilterType("ALL");
        setFilterCategory("ALL");
         setFromDate("");
        setToDate("");
    }}
>
    Clear Filters
</button>
<p className="result-count">
    Showing {filteredExpenses.length} of {expenses.length} transactions
</p>
</div>


                {loading ? (
                    <p className="empty-message">
                        Loading transactions...
                    </p>
                ) : expenses.length === 0 ? (
                    <p className="empty-message">
                        No transactions available. Add your first transaction!
                    </p>
                ) : (

                    <div className="table-wrapper">

                        <table>
                            <thead>
                                <tr>
                                    <th>Amount</th>
                                    <th>Category</th>
                                    <th>Description</th>
                                    <th>Type</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredExpenses.map(item =>  (

                                    <tr key={item.id}>

                                        <td className="amount-cell">
                                            {formatAmount(item.amount)}
                                        </td>

                                        <td>{item.category}</td>

                                        <td>{item.description}</td>

                                        <td>
                                            <span className={
                                                item.type === "INCOME"
                                                    ? "type-badge income-badge"
                                                    : "type-badge expense-badge"
                                            }>
                                                {item.type}
                                            </span>
                                        </td>

                                        <td>{item.date}</td>

                                        <td>
                                            <div className="action-buttons">

                                                <button
                                                    className="edit-btn"
                                                    onClick={() => editExpense(item)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() => deleteExpense(item.id)}
                                                >
                                                    Delete
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))}
                            </tbody>

                        </table>

                    </div>

                )}

            </section>

            {/* Footer */}
            <footer>
                <p>Expense Tracker </p>
            </footer>

        </div>
    );
}

export default App;
