import React, { useState, useEffect } from "react";
import { DndContext } from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { arrayMove } from "@dnd-kit/sortable";
import ActiveEventCard from "../components/events/ActiveEventCard";
import axiosInstance from '../api/axiosInstance';
import UserInformationForm from "../components/FirstLoginForm/UserInformationForm";
import Maps from "../components/googleMaps/Maps";
import Navbar from "../components/Navbar";
import EventFilter from "../components/events/EventFilter";
import MessageList from "../components/MessageList";
import EventsSidebar from "../components/events/EventsSidebar";
const Events = () => {
  const isFirstLogin = localStorage.getItem("isFirstLogin");
  const [isLoading, setIsLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [sortMethod, setSortMethod] = useState("date");
  const [endTime, setEndTime] = useState("00:00");
  const [startTime, setStartTime] = useState("00:00");
  const [newEvent, setNewEvent] = useState({
    name: "",
    description: "",
    maxattendance: 0,
    organizerid: 1,
    categories: [1],
    startdate: "",
    enddate: "",
    latitude: 0.0,
    longitude: 0.0,
  });

  const [searchPhrase, setSearchPhrase] = useState("");
  const [categories, setCategories] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const getMinTime = () => {
    const currentDate = new Date().toISOString().split("T")[0];
    if (newEvent.startdate === currentDate) {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      return `${hours}:${minutes}`;
    } else {
      return "00:00";
    }
  };

  const [mapCenter, setMapCenter] = useState(null);
  const [Localization, setLocalization] = useState({
    latitude: 0.0,
    longitude: 0.0,
  });

  const sortEventsByDate = (eventList) => {
    if (eventList.length === 0) return [];
    return [...eventList].sort((a, b) => {
      const dateA = new Date(a.startDate.split("T")[0]);
      const dateB = new Date(b.startDate.split("T")[0]);

      return dateB - dateA;
    });
  };

  // Funkcja sortująca po nazwie
  const sortEventsByName = (eventList) => {
    return [...eventList].sort((a, b) => {
      return a.name.localeCompare(b.name);
    });
  };

  // Funkcja sortująca po czasie
  const sortEventsByTime = (eventList) => {
    return [...eventList].sort((a, b) => {
      const dateA = new Date(a.startDate);
      const dateB = new Date(b.startDate);

      // Wyciąganie godzin i minut
      const totalMinutesA = dateA.getHours() * 60 + dateA.getMinutes();
      const totalMinutesB = dateB.getHours() * 60 + dateB.getMinutes();

      console.log(`A: ${totalMinutesA}, B: ${totalMinutesB}`); // Debugging log

      return totalMinutesA - totalMinutesB; // Porównanie tylko godzin i minut
    });
  };

  // Zmiana sortowania na podstawie wybranego sposobu
  useEffect(() => {
    if (events.length === 0) return;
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
    if (!over) return; // Zatrzymanie, jeśli brak miejsca docelowego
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
      [name]: name === "maxattendance" ? parseInt(value, 10) : value,
    }));
    console.log(newEvent);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("authToken");
    // Konwersja daty na format SQL
    const formattedEndDate = new Date(
      `${newEvent.enddate}T${endTime}`
    ).toISOString();

    const formattedStartDate = new Date(
      `${newEvent.startdate}T${startTime}`
    ).toISOString();

    const eventToSubmit = {
      ...newEvent,
      latitude: parseFloat(newEvent.latitude),
      longitude: parseFloat(newEvent.longitude),
      startdate: formattedStartDate,
      enddate: formattedEndDate, // Używamy daty w formacie SQL
    };

    try {
      const response = await axiosInstance.post(
        "https://localhost:7127/api/events/create",
        eventToSubmit,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Po sukcesie dodajemy nowe wydarzenie do listy
      setEvents((prevEvents) => [...prevEvents, response.data]);

      setNewEvent({
        name: "",
        description: "",
        maxattendance: 0,
        organizerid: 1,
        categories: [1],
        startdate: "",
        enddate: "",
        latitude: 0.0,
        longitude: 0.0,
        status: 1,
      });

      setEndTime("00:00");
      setStartTime("00:00");
    } catch (error) {
      console.error("Błąd podczas tworzenia wydarzenia:", error);
    }
  };

  const handleJoinEvent = async (id) => {
    const token = localStorage.getItem("authToken");
    try {
      await axiosInstance.post(`https://localhost:7127/api/events/join/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (error) {
      console.error("Błąd podczas aktualizacji wydarzenia:", error);
    }
  };

  const handleLeaveEvent = async (id) => {
    const token = localStorage.getItem("authToken");
    try {

      await axiosInstance.post(`https://localhost:7127/api/events/leave/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (error) {
      console.error("Błąd podczas aktualizacji wydarzenia:", error);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    const confirmed = window.confirm("Are you sure you want to delete this?");
    if (!confirmed) return;
    else {
      const token = localStorage.getItem("authToken");
      try {
        await axiosInstance.delete(`https://localhost:7127/api/events/${eventId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEvents((prevEvents) =>
          prevEvents.filter((event) => event.id !== eventId)
        );
      } catch (error) {
        console.error("Błąd podczas usuwania wydarzenia:", error);
      }
    }
  };

  const handleUpdateEvent = async (id, event) => {
    const token = localStorage.getItem("authToken");
    try {
      await axiosInstance.put(`https://localhost:7127/api/events/update/${id}`, event, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEvents((prevEvents) =>
        prevEvents.map((e) => (e.id === id ? { ...e, ...event } : e))
      );
    } catch (error) {
      console.error("Błąd podczas aktualizacji wydarzenia:", error);
    }
  };


  // Fetching events on load
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const token = localStorage.getItem("authToken");

        const response = await axiosInstance.get("https://localhost:7127/api/events", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setEvents(response.data.$values);
        console.log("ssfdada tu");
        console.log(events);
      } catch (error) {
        console.error("Błąd podczas pobierania wydarzeń:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvents();
  }, []);


  useEffect(() => {
    const filters = { searchPhrase, categories, startDate, endDate };
    fetchFilteredEvents(filters);
  }, [searchPhrase, categories, startDate, endDate]);

    const fetchFilteredEvents = async () => {
        const token = localStorage.getItem("authToken");
        try {
            const response = await axiosInstance.get(
                "https://localhost:7127/api/events/filteredEvents?startDate=2024-12-10T00:00:00&endDate=2024-12-31T23:59:59&categories=music&searchPhrase=pierogi",
                {
                    headers: { Authorization: `Bearer ${token}` }, // Użycie backticków
                }
            );
            console.log(response);
        } catch (error) {
            console.error("Błąd podczas filtrowania wydarzenia:", error);
        }
    };

    

  return (
    <div className="bg-black w-full h-full">
      <Navbar />

      {isLoading ? (
        <div className="p-4 text-white">
          <h2>Loading events...</h2>
        </div>
      ) : (
        <>
          {/* {isFirstLogin && <UserInformationForm />} */}

          <div className="flex  w-full bg-black">
            <EventsSidebar
              handleInputChange={handleInputChange}
              handleSubmit={handleSubmit}
              newEvent={newEvent}
              getMinTime={getMinTime}
              setEndTime={setEndTime}
              startTime={startTime}
              endTime={endTime}
              setStartTime={setStartTime}
              searchPhrase={searchPhrase}
              setSearchPhrase={setSearchPhrase}
              categories={categories}
              setCategories={setCategories}
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
            />

            <Maps
              events={events}
              setNewEvent={setNewEvent}
              Localization={Localization}
              mapCenter={mapCenter}
              setMapCenter={setMapCenter}
              handleDeleteEvent={handleDeleteEvent}
              handleUpdateEvent={handleUpdateEvent}
              handleJoinEvent={handleJoinEvent}
              handleLeaveEvent={handleLeaveEvent}
            />
          </div>
          {/* Dropdown do sortowania */}
          <div className="p-4">
            <label htmlFor="sort" className="text-white font-semibold mr-4">
              Sort by:
            </label>
            {events ? (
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
            ) : (
              ""
            )}
          </div>

          {/* Sekcja przeciągania */}
          <DndContext onDragEnd={handleDragEnd}>
            <SortableContext
              items={events.map((event) => event.id.toString())}
              strategy={horizontalListSortingStrategy}
            >
              <div className="flex gap-4  overflow-x-auto p-4">
                {events.map((event, index) => (
                  <ActiveEventCard
                    key={event.id}
                    {...event}
                    index={index}
                    organizerid={event.organizerId}
                    handleDeleteEvent={handleDeleteEvent}
                    handleUpdateEvent={handleUpdateEvent}
                  />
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
