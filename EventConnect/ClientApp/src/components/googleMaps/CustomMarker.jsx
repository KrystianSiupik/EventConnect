import React, { useState } from "react";
import { Marker, InfoWindow } from "@react-google-maps/api";
import { imagesImports } from "../../utilities/imagesImports";
import { jwtDecode } from "jwt-decode"; // Użyj nazwanego eksportu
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
  organizerId,
  id,
  initialIsParticipant,
  handleJoinEvent,
  handleLeaveEvent,
  handleDeleteEvent, // Przekazana funkcja usuwania
  handleUpdateEvent,
}) => {
  const [isInfoBoxOpen, setInfoBoxOpen] = useState(false);
  const [isParticipant, setIsParticipant] = useState(initialIsParticipant);

  const token = localStorage.getItem("authToken");
  let userId = null;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      const nameIdentifier =
        decoded[
          "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
        ];
      userId = nameIdentifier;
    } catch (error) {
      console.error("Błąd podczas dekodowania tokena:", error);
    }
  }

  const isOrganizer = userId == organizerId;

  const handleJoin = () => {
    handleJoinEvent(id);
    setIsParticipant(true);
  };

  const handleLeave = () => {
    handleLeaveEvent(id);
    setIsParticipant(false);
  };

  const handleDelete = async () => {
    await handleDeleteEvent(id); // Wywołaj przekazaną funkcję
    setInfoBoxOpen(false); // Zamknij InfoWindow po usunięciu
  };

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
          url: iconUrl,
          scaledSize: new window.google.maps.Size(40, 40),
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

            {isOrganizer ? (
              <>
                <button
                  style={{
                    backgroundColor: "#ff0000",
                    color: "#fff",
                    border: "none",
                    borderRadius: "5px",
                    padding: "5px 10px",
                    cursor: "pointer",
                    marginRight: "5px",
                  }}
                  onClick={() => {
                    handleDeleteEvent(id);
                  }}
                >
                  Delete
                </button>
              </>
            ) : (
              <>
                {isParticipant ? (
                  <button
                    style={{
                      backgroundColor: "#ff0000",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                    onClick={handleLeave}
                  >
                    Leave
                  </button>
                ) : organizerId ? (
                  <>
                    {" "}
                    <button
                      style={{
                        backgroundColor: "#00ff00",
                        color: "#fff",
                        border: "none",
                        borderRadius: "5px",
                        padding: "5px 10px",
                        cursor: "pointer",
                      }}
                      onClick={handleJoin}
                    >
                      Join
                    </button>
                  </>
                ) : null}
              </>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export default CustomMarker;
