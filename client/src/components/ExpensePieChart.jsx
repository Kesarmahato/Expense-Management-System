import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function ExpensePieChart({ expenses }) {

  const categories = {};

  expenses.forEach((expense) => {

    categories[expense.category] =
      (categories[expense.category] || 0) +
      expense.amount;

  });

  const data = {

    labels: Object.keys(categories),

    datasets: [

      {

        label: "Expenses",

        data: Object.values(categories),

        backgroundColor: [

          "#36A2EB",
          "#FF6384",
          "#4BC0C0",
          "#FFCE56",
          "#9966FF",
          "#FF9F40"

        ]

      }

    ]

  };

  return <Pie data={data} />;

}

export default ExpensePieChart;