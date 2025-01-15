import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

// Rejestracja elementów Chart.js
ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

const AccountChart = () => {
  const data = {
    labels: [
      "2024-11-01",
      "2024-11-02",
      "2024-11-03",
      "2024-11-04",
      "2024-11-05",
    ], // Data na osi X
    datasets: [
      {
        label: "Created Events",
        data: [5, 10, 15, 20, 25], // Wartości dla pierwszej serii danych
        backgroundColor: "rgba(75,192,192,0.8)", // Kolor słupków
        borderColor: "rgba(75,192,192,1)", // Kolor obramowania słupków
        borderWidth: 1, // Grubość obramowania
      },
      {
        label: "Accessed Events",
        data: [10, 5, 20, 10, 30], // Wartości dla drugiej serii danych
        backgroundColor: "rgba(255,99,132,0.8)",
        borderColor: "rgba(255,99,132,1)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      title: {
        display: true,
        text: "Events Overview",
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Date",
        },
      },
      y: {
        title: {
          display: true,
          text: "Number of Events",
        },
      },
    },
  };

  return (
    <div className="w-full h-full">
      <Bar data={data} options={options} />
    </div>
  );
};

export default AccountChart;
