import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import axios from "axios"; // Importujemy axios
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
  const [eventsData, setEventsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear()); // Stan dla bieżącego roku

  // Funkcja do pobrania danych z API za pomocą axios
  const fetchData = async (year) => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.get(
        `https://localhost:7127/api/events/countByMonth?year=${year}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = response.data.$values; // Zakładamy, że zwrócone dane to tablica miesięcy

      // Jeśli backend zwraca tablicę z danymi miesięcy, możemy bezpośrednio ustawić dane
      setEventsData(data); // Ustawiamy dane na wykresie
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  // Wywołanie fetchData, aby załadować dane po załadowaniu komponentu
  useEffect(() => {
    fetchData(currentYear);
  }, [currentYear]); // Zmieniamy year jako zależność, aby wywołać fetchData, gdy zmieni się rok

  // Generowanie etykiet miesięcy
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // Dane do wykresu
  const data = {
    labels: months, // Miesiące w roku
    datasets: [
      {
        label: "Created Events", // Przykładowa seria danych
        data: eventsData, // Liczba wydarzeń w każdym miesiącu
        backgroundColor: "rgba(75,192,192,0.8)",
        borderColor: "rgba(75,192,192,1)",
        borderWidth: 1,
      },
    ],
  };

  // Opcje wykresu
  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      title: {
        display: true,
        text: `Events Overview for ${currentYear}`,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Month",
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

  // Funkcje do zmiany roku
  const goToPreviousYear = () => {
    setCurrentYear(currentYear - 1);
  };

  const goToNextYear = () => {
    setCurrentYear(currentYear + 1);
  };

  return (
    <div className="w-full h-full flex flex-col items-center">
      <div className="flex justify-between w-full max-w-xs mb-4">
        <button onClick={goToPreviousYear} className="text-xl">
          &#8592; Previous Year
        </button>
        <span className="text-lg font-semibold">{currentYear}</span>
        <button onClick={goToNextYear} className="text-xl">
          Next Year &#8594;
        </button>
      </div>

      {loading ? <p>Loading...</p> : <Bar data={data} options={options} />}
    </div>
  );
};

export default AccountChart;
