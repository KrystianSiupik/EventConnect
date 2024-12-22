import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { Formik, Form, Field } from "formik";
import { jwtDecode } from "jwt-decode"; // Użyj nazwanego eksportu

const ActiveEventCard = ({
  name,
  latitude,
  longitude,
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

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex flex-col w-[24rem] h-[32rem] bg-[#3b3b3b] p-4 rounded-lg border-[#3b3b3b] border-2  text-white"
    >
      {!isEditing ? (
        <>
          <div className="flex flex-col justify-between items-center mb-4">
            <div className="w-full h-[10rem]">blble</div>

            <div className="w-full">
              <h2 className="text-lg font-bold">{name}</h2>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between w-full">
                  <h2 className="font-semibold">Description:</h2>
                  <p className="text-sm">{description}</p>
                </div>
              </div>

              {isOrganizer && ( // Renderuj przyciski tylko dla organizatora
                <div className="mt-4 flex justify-center gap-2">
                  <button
                    className="h-8 text-white cursor-pointer bg-red-700 px-2 py-1 rounded-md"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      handleDeleteEvent(id);
                    }}
                  >
                    Delete
                  </button>

                  <button
                    className="h-8 text-white cursor-pointer bg-green-700 px-2 py-1 rounded-md"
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
            name,
            description,
          }}
          onSubmit={(values) => {
            handleUpdateEvent(id, { ...values });
            setIsEditing(false);
          }}
        >
          {() => (
            <Form className="flex flex-col gap-2">
              <div className="flex flex-col gap-1">
                <label className="font-semibold text-sm" htmlFor="name">
                  Name:
                </label>
                <Field
                  id="name"
                  name="name"
                  className="text-black px-2 py-1 rounded-md"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-semibold text-sm" htmlFor="description">
                  Description:
                </label>
                <Field
                  id="description"
                  name="description"
                  className="text-black px-2 py-1 rounded-md"
                />
              </div>
              <div className="mt-4 flex justify-center gap-2">
                <button
                  type="button"
                  className="h-8 text-white cursor-pointer bg-gray-700 px-2 py-1 rounded-md"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-8 text-white cursor-pointer bg-blue-700 px-2 py-1 rounded-md"
                >
                  Send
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
