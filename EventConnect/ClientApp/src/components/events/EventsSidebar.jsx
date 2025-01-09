import React, { useEffect } from "react";

import { useState, useRef } from "react";
import EventFilter from "./EventFilter";
import { gsap } from "gsap";
import axios from "axios";
const EventsSidebar = ({
  handleInputChange,
  handleSubmit,
  newEvent,
  getMinTime,
  setEndTime,
  endTime,
  startTime,
  setStartTime,
  searchPhrase,
  setSearchPhrase,
  categories,
  setCategories,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);

  const createEventRef = useRef(null);
  const filterEventsRef = useRef(null);

  const toggleSection = (section, ref) => {
    if (activeSection === section) {
      // Zwijanie
      gsap.to(ref.current, { height: 0, duration: 0.5, ease: "power2.inOut" });
      setActiveSection(null);
    } else {
      // Rozwijanie nowej sekcji
      gsap.to(ref.current, {
        height: "auto",
        duration: 0.5,
        ease: "power2.inOut",
      });
      setActiveSection(section);
    }
  };

  const fetchFilteredEvents = async () => {
    const token = localStorage.getItem("authToken");
    try {
      const response = await axios.get(
        "https://localhost:7127/api/events/filteredEvents?startDate=2024-12-10T00:00:00&endDate=2024-12-31T23:59:59&categories=music&searchPhrase=jablko",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log(response);
    } catch (error) {
      console.error("Błąd podczas filtrowania wydarzenia:", error);
    }
  };

  useEffect(() => {
    fetchFilteredEvents();
  }, []); // Wywołaj fetchFilteredEvents po załadowaniu komponentu

  return (
    <div className="relative z-1 scrollbar-thin ">
      <div
        className={`fixed top-0 left-0 h-full  bg-black transition-transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } p-8 flex flex-col gap-4 w-80`}
      >
        <button
          className="absolute top-4 right-[-20px] bg-gray-700 text-white rounded-full p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "←" : "→"}
        </button>
        {/* Accordion Sections */}
        <div>
          <button
            className="w-full bg-gray-700 text-white py-2 px-4 rounded-lg text-left"
            onClick={() => toggleSection("createEvent", createEventRef)}
          >
            Create Event
          </button>
          <div
            ref={createEventRef}
            className="overflow-hidden"
            style={{ height: activeSection === "createEvent" ? "auto" : 0 }}
          >
            <div className="mt-4">
              <h2 className="text-white font-semibold">Create New Event</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-white">Name:</label>
                  <input
                    type="text"
                    name="name"
                    value={newEvent.name}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white p-2 rounded-lg w-full"
                    required
                  />
                </div>
                <div>
                  <label className="text-white">Description:</label>
                  <textarea
                    name="description"
                    value={newEvent.description}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white p-2 rounded-lg w-full"
                  />
                </div>
                <div>
                  <label className="text-white">Max People:</label>
                  <input
                    type="number"
                    min={2}
                    max={999}
                    name="maxattendance"
                    value={newEvent.maxattendance}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white p-2 rounded-lg w-full"
                    required
                  />
                </div>
                <div>
                  <label className="text-white">Category:</label>
                  <select
                    onChange={handleInputChange}
                    value={newEvent.categories}
                    className="bg-gray-700 text-white p-2 rounded-lg w-full"
                    required
                    name="categories"
                  >
                    <option value="music">Music</option>
                    <option value="sport">Sport</option>
                  </select>
                </div>
                <div>
                  <label className="text-white">Latitude:</label>
                  <input
                    type="text"
                    name="latitude"
                    value={newEvent.latitude}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white p-2 rounded-lg w-full"
                    required
                  />
                </div>
                <div>
                  <label className="text-white">Longitude:</label>
                  <input
                    type="text"
                    name="longitude"
                    value={newEvent.longitude}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white p-2 rounded-lg w-full"
                    required
                  />
                </div>
                <div>
                  <label className="text-white">Start Date:</label>
                  <input
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    name="startdate"
                    value={newEvent.startdate}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white p-2 rounded-lg w-full"
                    required
                  />
                  <label className="text-white">Start Hour:</label>
                  <input
                    type="time"
                    name="time"
                    min={getMinTime()}
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="bg-gray-700 text-white p-2 rounded-lg w-full"
                    required
                  />
                </div>
                <div>
                  <label className="text-white">End Date:</label>
                  <input
                    type="date"
                    name="enddate"
                    min={new Date().toISOString().split("T")[0]}
                    value={newEvent.enddate}
                    onChange={handleInputChange}
                    className="bg-gray-700 text-white p-2 rounded-lg w-full"
                    required
                  />
                  <label className="text-white">End Hour:</label>
                  <input
                    type="time"
                    name="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="bg-gray-700 text-white p-2 rounded-lg w-full"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-blue-500 text-white py-2 px-4 rounded-lg w-full"
                >
                  Create Event
                </button>
              </form>{" "}
            </div>
          </div>
        </div>

        <div>
          {/* Filter Events Section */}
          <button
            className="w-full bg-gray-700 text-white py-2 px-4 rounded-lg text-left"
            onClick={() => toggleSection("filterEvents", filterEventsRef)}
          >
            Filter Events
          </button>
          <div
            ref={filterEventsRef}
            className="overflow-hidden"
            style={{ height: activeSection === "filterEvents" ? "auto" : 0 }}
          >
            <div className="mt-4">
              <EventFilter
                searchPhrase={searchPhrase}
                setSearchPhrase={setSearchPhrase}
                categories={categories}
                setCategories={setCategories}
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
                fetchFilteredEvents={fetchFilteredEvents}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsSidebar;
