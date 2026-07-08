import { CSVLink } from "react-csv";

function Reports() {

  const expenses = [
    {
      title: "Electricity Bill",
      amount: 2500,
      category: "Bills",
      date: "2026-07-07"
    },
    {
      title: "Grocery",
      amount: 1800,
      category: "Food",
      date: "2026-07-08"
    },
    {
      title: "Petrol",
      amount: 1200,
      category: "Travel",
      date: "2026-07-09"
    },
    {
      title: "Movie",
      amount: 600,
      category: "Entertainment",
      date: "2026-07-10"
    }
  ];

  const totalExpense = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div className="container mt-4">

      <h2>Expense Reports</h2>

      <hr />

      <div className="card p-3 mb-3">

        <h4>Total Expense</h4>

        <h2>₹ {totalExpense}</h2>

      </div>

      <div className="card p-3 mb-3">

        <h4>Total Transactions</h4>

        <h2>{expenses.length}</h2>

      </div>

      <CSVLink
        data={expenses}
        filename="Expense_Report.csv"
        className="btn btn-success"
      >
        Download CSV Report
      </CSVLink>

      <hr />

      <table className="table table-bordered">

        <thead className="table-dark">

          <tr>

            <th>Title</th>

            <th>Amount</th>

            <th>Category</th>

            <th>Date</th>

          </tr>

        </thead>

        <tbody>

          {expenses.map((expense, index) => (

            <tr key={index}>

              <td>{expense.title}</td>

              <td>₹ {expense.amount}</td>

              <td>{expense.category}</td>

              <td>{expense.date}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Reports;