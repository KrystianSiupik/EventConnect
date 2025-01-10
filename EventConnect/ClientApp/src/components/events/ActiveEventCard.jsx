import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { Formik, Form, Field } from "formik";
import { jwtDecode } from "jwt-decode"; // Użyj nazwanego eksportu

const ActiveEventCard = ({
  name,
  latitude,
  longitude,
  startdate,
  enddate,
  organizerid,
  description,
  id,
  handleDeleteEvent,
  handleUpdateEvent,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  // Dekoduj token, aby uzyskać ID użytkownika
  const token = localStorage.getItem("authToken");
  let userId = null;

  if (token) {
    try {
      const decoded = jwtDecode(token); // Dekoduj token

      const nameIdentifier =
        decoded[
          "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
        ];
      userId = nameIdentifier; // Załóżmy, że ID użytkownika jest przechowywane pod kluczem `id` w tokenie
    } catch (error) {
      console.error("Błąd podczas dekodowania tokena:", error);
    }
  }

  const isOrganizer = userId == organizerid;

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: id.toString() });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    transition,
  };

  const getStreetViewUrl = (latitude, longitude) => {
    const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY; // Dodaj swój klucz API w .env
    const size = "600x400"; // Rozmiar obrazka (np. 600x300)
    return `https://maps.googleapis.com/maps/api/streetview?size=${size}&location=${latitude},${longitude}&key=${apiKey}`;
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex flex-col w-[24rem] active-card-gradient  rounded-lg border-[#444444] border-2 text-white shadow-lg transition-all transform hover:scale-105"
    >
      {!isEditing ? (
        <>
          <div className="flex flex-col justify-between items-center">
            <div className="w-full h-full rounded-lg overflow-hidden">
              {latitude && longitude ? (
                <img
                  src={getStreetViewUrl(latitude, longitude)}
                  alt="Street View"
                  className="w-full h-full object-cover rounded-lg shadow-md"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-700 text-white rounded-md">
                  No image available
                </div>
              )}
            </div>

            <div className="w-full h-full flex flex-col justify-between p-4">
              <div className="">
                <h2 className="text-xl font-bold text-center">{name}</h2>

                <div className="flex items-center gap-4 w-full mt-4">
                  <h2 className="text-sm">Description:</h2>
                  <p className="text-sm text-gray-400">{description}</p>
                </div>

                <div className="flex items-center gap-4 w-full mt-4">
                  <h2 className="text-sm">start date:</h2>
                  <p className="text-sm text-gray-400">{startdate}</p>
                </div>

                <div className="flex items-center gap-4 w-full mt-4">
                  <h2 className="text-sm">end date:</h2>
                  <p className="text-sm text-gray-400">{enddate}</p>
                </div>
              </div>

              {isOrganizer && (
                <div className="mt-4 flex justify-center gap-4">
                  <button
                    className="h-10 w-24 bg-red-700 text-white rounded-md shadow-md transition duration-200 hover:bg-red-600"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      handleDeleteEvent(id);
                    }}
                  >
                    Delete
                  </button>

                  <button
                    className="h-10 w-24 bg-green-700 text-white rounded-md shadow-md transition duration-200 hover:bg-green-600"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setIsEditing(true);
                    }}
                  >
                    Update
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <Formik
          initialValues={{
            name: name,
            description: description,
          }}
          onSubmit={(values) => {
            handleUpdateEvent(id, { ...values });
            setIsEditing(false);
          }}
        >
          {({ values, handleChange }) => (
            <Form className="flex flex-col gap-4 p-4">
              <div className="flex flex-col gap-1">
                <label className="font-semibold text-sm" htmlFor="name">
                  Name:
                </label>
                <Field
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  className="text-black px-3 py-2 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-semibold text-sm" htmlFor="description">
                  Description:
                </label>
                <Field
                  id="description"
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                  className="text-black px-3 py-2 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="mt-4 flex justify-center gap-4">
                <button
                  type="button"
                  className="h-10 w-24 bg-gray-700 text-white rounded-md shadow-md transition duration-200 hover:bg-gray-600"
                  onPointerDown={() => setIsEditing(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 w-24 bg-blue-700 text-white rounded-md shadow-md transition duration-200 hover:bg-blue-600"
                >
                  Save
                </button>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </div>
  );
};

export default ActiveEventCard;
