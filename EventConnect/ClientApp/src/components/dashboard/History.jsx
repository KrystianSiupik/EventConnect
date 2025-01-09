import { useState, useEffect } from "react";
import axios from "axios";
import LoadingPage from "../../pages/LoadingPage";
import axiosInstance from "../../api/axiosInstance";

const History = () => {
  const [events, setEvents] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null); // Stan do przechowywania błędów

  // Fetch events from the API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const token = localStorage.getItem("authToken");

        const response = await axiosInstance.get(
          "https://localhost:7127/api/events/history",
          {
            params: {
              role: selectedFilter,
            },
          }
        );

        // Jeśli nie ma żadnych danych w odpowiedzi
        if (
          response.data &&
          response.data.$values &&
          response.data.$values.length === 0
        ) {
          setError("No events found");
        } else {
          setEvents(response.data.$values);
          setError(null); // Resetowanie błędu, jeśli dane istnieją
        }
      } catch (error) {
        console.error("Błąd podczas pobierania wydarzeń:", error);
        setError("Failed to fetch events. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, [selectedFilter]);

  // Handle select box change
  const handleSelectChange = (e) => {
    setSelectedFilter(e.target.value);
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">History</h1>
          <p className="text-sm text-gray-500">Watch previous events</p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="filter" className="text-sm font-semibold">
            Filter:
          </label>
          <select
            id="filter"
            value={selectedFilter}
            onChange={handleSelectChange}
            className="border border-gray-300 rounded-md p-2"
          >
            <option value="">All</option>
            <option value="attendee">Attendee</option>
            <option value="organizer">Organizer</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        {isLoading ? (
          <LoadingPage />
        ) : error ? (
          <p>No events found</p> // Wyświetlanie komunikatu o błędzie
        ) : events.length === 0 ? (
          <p>No events found</p> // Jeśli lista jest pusta
        ) : (
          <ul>
            {events.map((event, index) => (
              <li
                key={index}
                className="mb-4 p-4 border border-gray-300 rounded-md"
              >
                <h2 className="font-bold">{event.name}</h2>
                <p className="text-sm text-gray-500">{event.description}</p>
                <p className="text-sm text-gray-400">
                  {event.startDate} - {event.endDate}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default History;
