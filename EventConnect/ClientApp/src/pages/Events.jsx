import React, { useState, useEffect } from "react";
import { DndContext } from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { arrayMove } from "@dnd-kit/sortable";
import ActiveEventCard from "../components/events/ActiveEventCard";
import axiosInstance from '../api/axiosInstance';
//import axios from "axios";
import UserInformationForm from "../components/FirstLoginForm/UserInformationForm";

const Events = () => {
  const isFirstLogin = localStorage.getItem("isFirstLogin");
  const [isLoading, setIsLoading] = useState(true); // Zmieniamy początkową wartość na true, ponieważ na początku oczekujemy na dane
  const [events, setEvents] = useState([]);
  const [sortMethod, setSortMethod] = useState("date"); // Domyślnie sortowanie po dacie
  const [newEvent, setNewEvent] = useState({
    name: "Music Concert",
    description: "A live music concert featuring various artists.",
    organizerId: 2,
    localizationId: 1,
    maxAttendance: 500,
    priceOfEntry: 50.0,
    startDate: "2024-12-15T18:00:00",
    endDate: "2024-12-15T22:00:00",
    categories: [1, 2, 3],
  });

  // Funkcja sortująca po dacie
  const sortEventsByDate = (eventList) => {
    return [...eventList].sort((a, b) => {
      const dateA = new Date(a.date.split(".").reverse().join("-"));
      const dateB = new Date(b.date.split(".").reverse().join("-"));
      return dateA - dateB;
    });
  };

  // Funkcja sortująca po nazwie
  const sortEventsByName = (eventList) => {
    return [...eventList].sort((a, b) => {
      return a.title.localeCompare(b.title);
    });
  };

  // Funkcja sortująca po czasie
  const sortEventsByTime = (eventList) => {
    return [...eventList].sort((a, b) => {
      const [hoursA, minutesA] = a.time.split(":").map(Number);
      const [hoursB, minutesB] = b.time.split(":").map(Number);
      const totalMinutesA = hoursA * 60 + minutesA;
      const totalMinutesB = hoursB * 60 + minutesB;
      return totalMinutesA - totalMinutesB;
    });
  };

  // Zmiana sortowania na podstawie wybranego sposobu
  useEffect(() => {
    let sortedEvents;
    switch (sortMethod) {
      case "name":
        sortedEvents = sortEventsByName(events);
        break;
      case "time":
        sortedEvents = sortEventsByTime(events);
        break;
      case "date":
      default:
        sortedEvents = sortEventsByDate(events);
        break;
    }
    setEvents(sortedEvents);
  }, [sortMethod]);

  // Obsługa przeciągania
  const handleDragEnd = ({ active, over }) => {
    if (!over) return;
    if (active.id !== over.id) {
      const oldIndex = events.findIndex(
        (item) => item.id.toString() === active.id
      );
      const newIndex = events.findIndex(
        (item) => item.id.toString() === over.id
      );
      setEvents((items) => arrayMove(items, oldIndex, newIndex));
    }
  };

  // Funkcja obsługująca tworzenie wydarzenia
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEvent((prevEvent) => ({
      ...prevEvent,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axiosInstance.post(
        "https://localhost:7127/api/events/create",
        newEvent
      );

      // Po sukcesie dodajemy nowe wydarzenie do listy
      setEvents((prevEvents) => [...prevEvents, response.data]);

      setNewEvent({
        title: "",
        description: "",
        location: "",
        date: "",
        time: "",
        id: events.length + 1, // Możesz zaktualizować ID, jeśli serwer nie generuje go automatycznie
      });
    } catch (error) {
      console.error("Błąd podczas tworzenia wydarzenia:", error);
    }
  };

  // Fetching events on load
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axiosInstance.get("https://localhost:7127/api/events");
        setEvents(response.data);
      } catch (error) {
        console.error("Błąd podczas pobierania wydarzeń:", error);
      } finally {
        setIsLoading(false); // Zmieniamy stan na false, kiedy dane zostały załadowane
      }
    };
    fetchEvents();
  }, []);

  return (
    <div>
      {isLoading ? (
        <div className="p-4 text-white">
          <h2>Loading events...</h2>
          {/* Można dodać spinner lub jakiś inny wskaźnik ładowania */}
        </div>
      ) : (
        <>
          {isFirstLogin && <UserInformationForm />}

          {/* Formularz tworzenia wydarzenia */}
          <div className="p-4 bg-black">
            <h2 className="text-white font-semibold">Create New Event</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-white">Title:</label>
                <input
                  type="text"
                  name="title"
                  value={newEvent.title}
                  onChange={handleInputChange}
                  className="bg-gray-700 text-white p-2 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="text-white">Description:</label>
                <textarea
                  name="description"
                  value={newEvent.description}
                  onChange={handleInputChange}
                  className="bg-gray-700 text-white p-2 rounded-lg"
                />
              </div>

              <div>
                <label className="text-white">Location:</label>
                <input
                  type="text"
                  name="location"
                  value={newEvent.location}
                  onChange={handleInputChange}
                  className="bg-gray-700 text-white p-2 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="text-white">Date:</label>
                <input
                  type="date"
                  name="date"
                  value={newEvent.date}
                  onChange={handleInputChange}
                  className="bg-gray-700 text-white p-2 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="text-white">Time:</label>
                <input
                  type="time"
                  name="time"
                  value={newEvent.time}
                  onChange={handleInputChange}
                  className="bg-gray-700 text-white p-2 rounded-lg"
                  required
                />
              </div>

              <button
                type="submit"
                className="bg-blue-500 text-white py-2 px-4 rounded-lg"
              >
                Create Event
              </button>
            </form>
          </div>

          {/* Dropdown do sortowania */}
          <div className="p-4">
            <label htmlFor="sort" className="text-white font-semibold mr-4">
              Sort by:
            </label>
            <select
              id="sort"
              value={sortMethod}
              onChange={(e) => setSortMethod(e.target.value)}
              className="bg-gray-700 text-white py-2 px-4 rounded-lg"
            >
              <option value="date">Date</option>
              <option value="name">Name</option>
              <option value="time">Time</option>
            </select>
          </div>

          {/* Sekcja przeciągania */}
          <DndContext onDragEnd={handleDragEnd}>
            <SortableContext
              items={events.map((event) => event.id.toString())}
              strategy={horizontalListSortingStrategy}
            >
              <div className="flex gap-4 overflow-x-auto p-4">
                {events.map((event, index) => (
                  <ActiveEventCard key={event.id} {...event} index={index} />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        </>
      )}
    </div>
  );
};

export default Events;
