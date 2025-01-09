import React, { useRef, useState, useEffect } from "react";
import { GoogleMap, useLoadScript, Autocomplete } from "@react-google-maps/api";
import CustomMarker from "./CustomMarker"; // Import komponentu CustomMarker

const mapContainerStyle = {
  width: "100vw",
  height: "100vh",
};

const Maps = ({
  events,
  setNewEvent,
  mapCenter,
  setMapCenter,
  handleDeleteEvent,
  handleUpdateEvent,
  handleJoinEvent,
  handleLeaveEvent,
}) => {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyBTJzqbl1_3-Z28Ujqt1LGBKtb32_g_C1c", // Twój klucz API
    libraries: ["places"], // Dodaj bibliotekę "places" do obsługi Autocomplete
  });

  const mapRef = useRef(null);
  const [userLocation, setUserLocation] = useState(null);
  const [clickedLocation, setClickedLocation] = useState(null);
  const [autocomplete, setAutocomplete] = useState(null);

  // Lokalizowanie użytkownika

  useEffect(() => {
    if (mapCenter && mapRef.current) {
      mapRef.current.panTo(mapCenter);
      mapRef.current.setZoom(14); // Ustaw odpowiedni poziom zoomu
    }
  }, [mapCenter]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const userLocation = { lat: latitude, lng: longitude };
          setUserLocation(userLocation);

          // Ustaw widok mapy na lokalizację użytkownika przy pierwszym załadowaniu
          if (!mapCenter) {
            setMapCenter(userLocation);
          }
        },
        (error) => {
          console.error("Error fetching user location:", error);
          alert("Unable to retrieve your location.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  }, []);

  const locateEvent = (latitude, longitude) => {
    if (mapRef.current) {
      mapRef.current.panTo({ lat: latitude, lng: longitude });
      mapRef.current.setZoom(14);
    }
  };

  const handleMapClick = (event) => {
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();
    setNewEvent((prevEvent) => ({
      ...prevEvent, // Zachowaj pozostałe właściwości
      latitude: lat,
      longitude: lng,
    }));

    setClickedLocation({ lat, lng });
    console.log("Clicked location:", { lat, lng });
  };

  const handlePlaceSelect = () => {
    if (autocomplete) {
      const place = autocomplete.getPlace();
      if (place.geometry) {
        const location = place.geometry.location;
        const lat = location.lat();
        const lng = location.lng();
        setClickedLocation({ lat, lng });
        locateEvent(lat, lng); // Przesuń mapę do wybranego miejsca
        console.log("Selected place:", place);
      } else {
        alert("No geometry available for the selected place.");
      }
    }
  };

  if (!isLoaded) return <div>Loading...</div>;

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 20,
          left: "50%",
          transform: "translateX(-50%) ",
          zIndex: 1,
        }}
      >
        {/* Wyszukiwarka miejsc */}
        <Autocomplete
          onLoad={(autocompleteInstance) =>
            setAutocomplete(autocompleteInstance)
          }
          onPlaceChanged={handlePlaceSelect}
        >
          <input
            type="text"
            placeholder="Search for a place..."
            style={{
              width: "300px",
              height: "40px",
              padding: "0 12px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
        </Autocomplete>
      </div>

      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={10}
        center={userLocation || { lat: 52.2297, lng: 21.0122 }} // Fallback, jeśli brak lokalizacji użytkownika
        onLoad={(map) => (mapRef.current = map)}
        onClick={handleMapClick} // Dodanie obsługi kliknięcia
      >
        {/* Znaczniki dla eventów z CustomMarker */}
        {events.map((event) => (
          <CustomMarker
            key={event.id}
            id={event.id}
            categories={event.categories}
            position={{ lat: event.latitude, lng: event.longitude }}
            title={event.name}
            description={event.description}
            enddate={event.enddate}
            organizerId={event.organizerId}
            initialIsParticipant={event.isParticipant}
            handleJoinEvent={handleJoinEvent}
            handleLeaveEvent={handleLeaveEvent}
            handleDeleteEvent={handleDeleteEvent}
            handleUpdateEvent={handleUpdateEvent}
          />
        ))}

        {/* Znacznik aktualnej lokalizacji użytkownika */}
        {userLocation && (
          <CustomMarker
            position={userLocation}
            title="Your Location"
            description="This is your current location."
          />
        )}

        {/* Znacznik dla klikniętej lokalizacji */}
        {clickedLocation && (
          <CustomMarker
            position={clickedLocation}
            title="Selected Location"
            description={`Latitude: ${clickedLocation.lat}, Longitude: ${clickedLocation.lng}`}
          />
        )}
      </GoogleMap>

      <div className="absolute bottom-[1rem] left-[20%]">
        <button
          style={{
            padding: "10px",
            backgroundColor: "#007BFF",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginRight: "5px",
          }}
          onClick={() =>
            userLocation
              ? locateEvent(userLocation.lat, userLocation.lng)
              : alert("User location not available")
          }
        >
          Go to My Location
        </button>
      </div>
    </>
  );
};

export default Maps;
