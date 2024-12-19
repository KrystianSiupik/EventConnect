import React, { useState, useEffect } from "react";
import { DndContext } from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { arrayMove } from "@dnd-kit/sortable";
import ActiveEventCard from "../components/events/ActiveEventCard";
import axios from "axios"; // Do komunikacji z API
import UserInformationForm from "../components/FirstLoginForm/UserInformationForm";
import Maps from "../components/googleMaps/Maps";
import Navbar from "../components/Navbar";
const Events = () => {
  const isFirstLogin = localStorage.getItem("isFirstLogin");
  const [isLoading, setIsLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [sortMethod, setSortMethod] = useState("date");
  const [newEvent, setNewEvent] = useState({
    name: "",
    description: "",
    maxattendance: 0,
    organizerid: 3,
    categories: [1],
    startdate: "",
    enddate: "",
    latitude: 0.0,
    longitude: 0.0,
  });

  const [mapCenter, setMapCenter] = useState(null);

  const [Localization, setLocalization] = useState({
    latitude: 0.0,
    longitude: 0.0,
  });

  const sortEventsByDate = (eventList) => {
    if (eventList.length === 0) return [];
    return [...eventList].sort((a, b) => {
      const dateA = new Date(a.date.split(".").reverse().join("-"));
      const dateB = new Date(b.date.split(".").reverse().join("-"));
      return dateA - dateB;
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
      const [hoursA, minutesA] = a.time.split(":").map(Number);
      const [hoursB, minutesB] = b.time.split(":").map(Number);
      const totalMinutesA = hoursA * 60 + minutesA;
      const totalMinutesB = hoursB * 60 + minutesB;
      return totalMinutesA - totalMinutesB;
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

    // Konwersja daty na format SQL
    const formattedEndDate = new Date(newEvent.enddate)
      .toISOString()
      .split("T")[0];

    const formattedStartDate = new Date(newEvent.startdate)
      .toISOString()
      .split("T")[0];

    const eventToSubmit = {
      ...newEvent,
      latitude: parseFloat(newEvent.latitude),
      longitude: parseFloat(newEvent.longitude),
      startdate: formattedStartDate,
      enddate: formattedEndDate, // Używamy daty w formacie SQL
    };

    console.log(eventToSubmit);

    try {
      const response = await axios.post(
        "https://localhost:7127/api/events/create",
        eventToSubmit
      );

      // Po sukcesie dodajemy nowe wydarzenie do listy
      setEvents((prevEvents) => [...prevEvents, response.data]);

      setNewEvent({
        name: "",
        description: "",
        maxattendance: 0,
        organizerid: 3,
        categories: [1],
        startdate: "",
        enddate: "",
        latitude: 0.0,
        longitude: 0.0,
      });
    } catch (error) {
      console.error("Błąd podczas tworzenia wydarzenia:", error);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    const confirmed = window.confirm("Are you sure you want to delete this?");
    if (!confirmed) return;
    else {
      try {
        await axios.delete(`https://localhost:7127/api/events/${eventId}`);
        setEvents((prevEvents) =>
          prevEvents.filter((event) => event.id !== eventId)
        );
      } catch (error) {
        console.error("Błąd podczas usuwania wydarzenia:", error);
      }
    }
  };

  const handleUpdateEvent = async (id, event) => {
    try {
      await axios.put(`https://localhost:7127/api/events/update/${id}`, event);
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
        const response = await axios.get("https://localhost:7127/api/events");
        setEvents(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Błąd podczas pobierania wydarzeń:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvents();
  }, []);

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
            <div className="p-8 bg-black flex flex-col gap-4">
              <h2 className="text-white font-semibold ">Create New Event</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-white"> Name:</label>
                  <input
                    type="text"
                    name="name"
                    value={newEvent.name}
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
                  <label className="text-white">Max People:</label>
                  <input
                    defaultValue={2}
                    type="number"
                    min={2}
                    max={999}
                    name="maxattendance"
                    value={newEvent.maxattendance}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white p-2 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="text-white">category:</label>

                  <select
                    onChange={handleInputChange}
                    value={newEvent.categories}
                    className="bg-gray-700 text-white p-2 rounded-lg"
                    required
                    name="categories"
                  >
                    <option value="music">music</option>
                    <option value="sport">sport</option>
                  </select>
                </div>
                <div>
                  <label className="text-white">latitude:</label>
                  <input
                    type="text"
                    name="latitude"
                    value={newEvent.latitude}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white p-2 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="text-white">longitude:</label>
                  <input
                    type="text"
                    name="longitude"
                    value={newEvent.longitude}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white p-2 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="text-white"> start date:</label>
                  <input
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    defaultValue={new Date().toISOString().split("T")[0]}
                    name="startdate"
                    value={newEvent.startdate}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white p-2 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="text-white"> End date:</label>
                  <input
                    type="date"
                    name="enddate"
                    value={newEvent.enddate}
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
            <Maps
              events={events}
              setNewEvent={setNewEvent}
              Localization={Localization}
              mapCenter={mapCenter}
              setMapCenter={setMapCenter}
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
