import { useState, useMemo  } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { useEffect } from "react";
import ExpensePieChart from "../components/ExpensePieChart";
import ExpenseBarChart from "../components/ExpenseBarChart";

function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [expenses, setExpenses] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    description: ""
  });
  const [search, setSearch] = useState("");

  const [categoryFilter, setCategoryFilter] = useState("All");
  useEffect(() => {
  fetchExpenses();
}, []);

const fetchExpenses = async () => {
  try {
    const res = await API.get("/expenses");
    setExpenses(res.data);
  } catch (error) {
    console.log(error);
  }
};
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddExpense = async (e) => {

  e.preventDefault();

  try {

    await API.post("/expenses", formData);

    fetchExpenses();

    setFormData({
      title: "",
      amount: "",
      category: "",
      date: "",
      description: ""
    });

  } catch (error) {

    console.log(error);

  }

};
  const filteredExpenses = useMemo(() => {
  return expenses.filter((expense) => {

    const matchesSearch = expense.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      expense.category === categoryFilter;

    return matchesSearch && matchesCategory;

  });
}, [expenses, search, categoryFilter]);

  const totalExpense = filteredExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );
  const deleteExpense = async (id) => {

  if (!window.confirm("Delete this expense?")) return;

  try {

    await API.delete(`/expenses/${id}`);

    fetchExpenses();

  } catch (error) {

    console.log(error);

  }

};

const editExpense = async (expense) => {

  const title = prompt("Edit Title", expense.title);

  if (!title) return;

  try {

    await API.put(`/expenses/${expense._id}`, {
      ...expense,
      title,
    });

    fetchExpenses();

  } catch (error) {

    console.log(error);

  }

};
  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2>Welcome, {user?.name}</h2>

        <hr />

        <div className="row">

          <div className="col-md-4">

            <div className="card shadow mb-3">

              <div className="card-body text-center">

                <h5>Total Expense</h5>

                <h2>₹ {totalExpense}</h2>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow mb-3">

              <div className="card-body text-center">

                <h5>Total Transactions</h5>

                <h2>{filteredExpenses.length}</h2>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow mb-3">

              <div className="card-body text-center">

                <h5>Categories</h5>

                <h2>{[...new Set(filteredExpenses.map(e => e.category))].length}</h2>

              </div>

            </div>

          </div>

        </div>

        <hr />

        <h3>Add Expense</h3>

        <form onSubmit={handleAddExpense}>

          <div className="row">

            <div className="col-md-4 mb-3">

              <input
                type="text"
                className="form-control"
                placeholder="Expense Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-4 mb-3">

              <input
                type="number"
                className="form-control"
                placeholder="Amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-4 mb-3">

              <select
                className="form-select"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >

                <option value="">Select Category</option>

                <option>Food</option>

                <option>Travel</option>

                <option>Bills</option>

                <option>Shopping</option>

                <option>Entertainment</option>

                <option>Healthcare</option>

                <option>Education</option>

                <option>Other</option>

              </select>

            </div>

          </div>
          <hr />


          <div className="row">

            <div className="col-md-6 mb-3">

              <input
                type="date"
                className="form-control"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <input
                type="text"
                className="form-control"
                placeholder="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
              />

            </div>

          </div>

          <button className="btn btn-success">
            Add Expense
          </button>

        </form>
          <h3>Search Expenses</h3>

<div className="row mb-4">

  <div className="col-md-6">

    <input
      type="text"
      className="form-control"
      placeholder="Search Expense..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

  </div>

  <div className="col-md-6">

    <select
      className="form-select"
      value={categoryFilter}
      onChange={(e) => setCategoryFilter(e.target.value)}
    >

      <option value="All">All Categories</option>

      <option value="Food">Food</option>

      <option value="Travel">Travel</option>

      <option value="Bills">Bills</option>

      <option value="Shopping">Shopping</option>

      <option value="Entertainment">Entertainment</option>

      <option value="Healthcare">Healthcare</option>

      <option value="Education">Education</option>

      <option value="Other">Other</option>

    </select>

  </div>

</div>
        <hr />

        <div className="row">

          <div className="col-md-6">

            <div className="card shadow">

              <div className="card-body">

                <h4 className="text-center">

                  Expense by Category

                </h4>

                <ExpensePieChart expenses={filteredExpenses} />

              </div>

            </div>

          </div>

          <div className="col-md-6">

            <div className="card shadow">

              <div className="card-body">

                <h4 className="text-center">

                  Monthly Expense

                </h4>

                <ExpenseBarChart expenses={filteredExpenses} />

              </div>

            </div>

          </div>

        </div>

        <hr />

        <h3>Expense List</h3>

        <table className="table table-bordered table-hover">

          <thead className="table-dark">

            <tr>

              <th>Title</th>

              <th>Amount</th>

              <th>Category</th>

              <th>Date</th>

              <th>Description</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredExpenses.map((expense, index) => (

              <tr key={index}>

                <td>{expense.title}</td>

               <td>₹ {expense.amount}</td>

               <td>{expense.category}</td>

               <td>{expense.date}</td>

               <td>{expense.description}</td>

               <td>

               <button
               className="btn btn-warning btn-sm me-2"
               onClick={() => editExpense(expense)}
               >
               Edit

               </button>      

               <button
               className="btn btn-danger btn-sm"
               onClick={() => deleteExpense(expense._id)}
               >

               Delete

               </button>

               </td>

               </tr>

            ))}

          </tbody>

        </table>

      </div>

    </>
  );

}

export default Dashboard;