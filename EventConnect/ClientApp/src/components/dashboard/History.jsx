import { useState, useEffect } from "react";
import axios from "axios";
import LoadingPage from "../../pages/LoadingPage";

const History = () => {
  const [events, setEvents] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState(null); // Przechowywanie ID użytkownika

  // Fetch events from the API
  useEffect(() => {
    const fetchEventHistory = async () => {
      setIsLoading(true);

      // Przykładowe pobranie UID z lokalnego magazynu lub tokenu
      const uid = userId || 123; // Możesz ustawić ID użytkownika na podstawie logowania

      try {
        // Wysyłanie zapytania do endpointu
        const response = await axios.get("https://localhost:7127/api/history", {
          params: {
            uid: uid, // UID użytkownika
            role: selectedFilter, // Rola użytkownika
          },
        });
        setEvents(response.data);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (userId !== null) {
      fetchEventHistory();
    }
  }, [selectedFilter, userId]); // Dodanie userId do zależności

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
        ) : events.length === 0 ? (
          <p>No events found</p>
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
