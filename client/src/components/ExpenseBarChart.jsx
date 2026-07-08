import {

Chart as ChartJS,

CategoryScale,

LinearScale,

BarElement,

Title,

Tooltip,

Legend

} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(

CategoryScale,

LinearScale,

BarElement,

Title,

Tooltip,

Legend

);

function ExpenseBarChart({ expenses }) {

const monthly = {};

expenses.forEach((expense) => {

const month = new Date(expense.date).toLocaleString(
"default",
{
month: "short"
}
);

monthly[month] =
(monthly[month] || 0) +
expense.amount;

});

const data = {

labels: Object.keys(monthly),

datasets: [

{

label: "Monthly Expense",

data: Object.values(monthly)

}

]

};

return <Bar data={data} />;

}

export default ExpenseBarChart;