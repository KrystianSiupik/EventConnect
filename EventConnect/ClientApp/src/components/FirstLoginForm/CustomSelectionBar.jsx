import React, { useState, useEffect } from "react";

const CustomSelectionBar = ({ items, selectedItems, onSelect }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = Object.keys(items).filter((key) =>
    items[key].toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (item) => {
    let updatedSelectedItems;
    if (selectedItems.includes(item)) {
      updatedSelectedItems = selectedItems.filter(
        (selected) => selected !== item
      );
    } else {
      updatedSelectedItems = [...selectedItems, item];
    }
    onSelect(updatedSelectedItems);
  };

  return (
    <div className="p-4 bg-black border text-black rounded-lg shadow-md">
      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full mb-4 p-2 border rounded"
      />
      <div
        className="flex flex-col gap-2 px-2 overflow-y-auto w-[200px]"
        style={{
          maxHeight: "120px",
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
