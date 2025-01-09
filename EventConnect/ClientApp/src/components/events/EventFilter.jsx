import React from "react";

const EventFilter = ({
  searchPhrase,
  setSearchPhrase,
  categories,
  setCategories,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  fetchFilteredEvents,
}) => {
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchFilteredEvents({
            searchPhrase,
            categories,
            startDate,
            endDate,
          });
        }}
        className="space-y-4"
      >
        <h2 className="text-white font-semibold text-lg">Filter Events</h2>
        <div>
          <label className="text-white block mb-2">Search Phrase:</label>
          <input
            type="text"
            value={searchPhrase}
            onChange={(e) => setSearchPhrase(e.target.value)}
            className="bg-gray-700 text-white p-2 rounded-lg w-full"
            placeholder="Enter search phrase"
          />
        </div>
        <div>
          <label className="text-white block mb-2">Categories:</label>
          <select
            multiple
            value={categories}
            onChange={(e) =>
              setCategories([...e.target.selectedOptions].map((o) => o.value))
            }
            className="bg-gray-700 text-white p-2 rounded-lg w-full"
            size={4}
          >
            <option value="music">Music</option>
            <option value="sport">Sport</option>
          </select>
        </div>
        <div>
          <label className="text-white block mb-2">Start Date:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="bg-gray-700 text-white p-2 rounded-lg w-full"
          />
        </div>
        <div>
          <label className="text-white block mb-2">End Date:</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="bg-gray-700 text-white p-2 rounded-lg w-full"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 px-4 rounded-lg w-full mt-4"
        >
          Apply Filters
        </button>
      </form>
    </div>
  );
};

export default EventFilter;
