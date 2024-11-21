import React, { useState } from "react";

const CustomSelectionBar = ({ items }) => {
  const [searchQuery, setSearchQuery] = useState(""); // Stan dla wyszukiwania
  const [selectedItems, setSelectedItems] = useState([]); // Stan dla wybranych elementów (tablica)

  // Filtrowanie elementów na podstawie zapytania wyszukiwania
  const filteredItems = Object.keys(items).filter((key) =>
    items[key].toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Funkcja obsługująca wybór elementów
  const handleSelect = (item) => {
    // Jeśli element jest już wybrany, usuń go z listy wybranych
    if (selectedItems.includes(item)) {
      setSelectedItems(selectedItems.filter((selected) => selected !== item));
    } else {
      // Jeśli element nie jest wybrany, dodaj go do listy wybranych
      setSelectedItems([...selectedItems, item]);
    }
  };

  return (
    <div className="p-4 bg-black border text-black rounded-lg shadow-md">
      {/* Pasek wyszukiwania */}
      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full mb-4 p-2 border rounded"
      />

      {/* Lista elementów z przewijaniem */}
      <div
        className="flex flex-col gap-2 px-2 overflow-y-auto w-[200px]"
        style={{
          maxHeight: "120px", // Wysokość odpowiadająca 3 elementom
        }}
      >
        {filteredItems.map((key) => (
          <div
            key={key}
            className={`p-2 border rounded cursor-pointer flex justify-center ${
              selectedItems.includes(key)
                ? "bg-blue-500 text-black"
                : "bg-white"
            }`}
            onClick={() => handleSelect(key)}
          >
            {items[key]}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomSelectionBar;
