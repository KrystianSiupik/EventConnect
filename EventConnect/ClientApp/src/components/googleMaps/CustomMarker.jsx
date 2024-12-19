import React, { useState } from "react";
import { Marker, InfoWindow } from "@react-google-maps/api";
import { imagesImports } from "../../utilities/imagesImports";

// Enum (obiekt mapujący kategorie na ikony)
const CategoryIcons = {
  muzyka: imagesImports.MusicIcon, // Przykładowa ikona muzyki
  sport: imagesImports.SportIcon, // Przykładowa ikona sportu
  art: imagesImports.ArtIcon, // Przykładowa ikona sztuki
  default: imagesImports.DefaultIcon, // Domyślna ikona
};

const getCategoryIcon = (category) =>
  CategoryIcons[category] || CategoryIcons.default;

const CustomMarker = ({
  position,
  categories = [],
  title,
  description,
  enddate,
}) => {
  const [isInfoBoxOpen, setInfoBoxOpen] = useState(false);

  const handleClick = () => {
    const userConfirmed = window.confirm(
      `Do you really want to delete this event?`
    );
    if (userConfirmed) {
      console.log("dsad");
    } else {
      console.log("dsad"); // Możesz dodać inną akcję dla przypadku "No"
    }
  };

  // Pobranie ikony na podstawie pierwszej kategorii lub domyślnej
  const iconUrl =
    categories.length > 0
      ? getCategoryIcon(categories[0])
      : CategoryIcons.default;

  return (
    <>
      <Marker
        position={position}
        onClick={() => setInfoBoxOpen(true)}
        icon={{
          url: iconUrl, // Dynamicznie ustawiona ikona
          scaledSize: new window.google.maps.Size(40, 40), // Rozmiar ikony
        }}
      />
      {isInfoBoxOpen && (
        <InfoWindow
          position={position}
          onCloseClick={() => setInfoBoxOpen(false)}
        >
          <div style={{ maxWidth: "200px", padding: "10px" }}>
            <h3>
              <strong>Title:</strong> {title}
            </h3>
            <p>
              <strong>Description:</strong>
              {description}
            </p>

            <button
              style={{
                backgroundColor: "#ff0000",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                padding: "5px 10px",
                cursor: "pointer",
              }}
              onClick={handleClick}
            >
              Delete
            </button>
            <button
              style={{
                backgroundColor: "#00ff00",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                padding: "5px 10px",
                cursor: "pointer",
              }}
              onClick={handleClick}
            >
              Update
            </button>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export default CustomMarker;
