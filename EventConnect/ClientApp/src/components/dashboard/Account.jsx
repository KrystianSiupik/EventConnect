import React, { useState, useEffect } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode"; // Użyj nazwanego eksportu
import Navbar from "../Navbar";
import LeftMenu from "./LeftMenu";
import { imagesImports } from "../../utilities/imagesImports";

const Account = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    let userId = null;

    const fetchUserDetails = async () => {
      try {
        const decoded = jwtDecode(token); // Dekoduj token

        const nameIdentifier =
          decoded[
            "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
          ];
        userId = nameIdentifier; // Załóżmy, że ID użytkownika jest przechowywane pod kluczem `id` w tokenie

        const response = await axios.get(
          "https://localhost:7127/api/users/" + userId
        ); // Zamień 'userId' na ID użytkownika
        setUser(response.data);
      } catch (error) {
        setError("Error fetching user details");
        console.error("Error fetching user details", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserDetails();
  }, []);

  if (isLoading) {
    return <div className="text-center text-gray-500">Ładowanie...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }

  const navigateToHistory = () => {
    navigate("/history"); // Use navigate to go to the history page
  };
  const menuItems = [
    {
      name: "Dashboard",
      img: imagesImports.Dashboarding,
    },
    {
      name: "Account",
      img: imagesImports.Account,
    },
    {
      name: "History",
      img: imagesImports.History,
      onClick: navigateToHistory,
    },
    {
      name: "Notifications",
      img: imagesImports.Notification,
    },
    {
      name: "Settings",
      img: imagesImports.Notification,
    },
  ];
  return (
    <div className="bg-black">
      <Navbar />
      <div className=" bg-black h-[100vh] w-full  flex ">
        <LeftMenu menuItems={menuItems} />

        <div className="bg-black p-8 rounded-lg shadow-xl  w-full ">
          <h1 className="text-4xl font-semibold text-white mb-8 text-center">
            Account Details
          </h1>

          {user ? (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="font-medium text-lg text-gray-700">Imię:</span>
                <span className="text-lg text-gray-500">{user.firstName}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-medium text-lg text-gray-700">
                  Nazwisko:
                </span>
                <span className="text-lg text-gray-500">{user.lastName}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-medium text-lg text-gray-700">
                  Email:
                </span>
                <span className="text-lg text-gray-500">{user.email}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-medium text-lg text-gray-700">Opis:</span>
                <span className="text-lg text-gray-500">
                  {user.description}
                </span>
              </div>

              <div>
                <h2 className="font-medium text-lg text-gray-700">Hobby:</h2>
                <ul className="pl-5 list-disc text-gray-500">
                  {/* {user.hobbies &&
                  user.hobbies.map((hobby) => (
                    <li key={hobby.id} className="text-gray-600">
                      {hobby.name}
                    </li>
                  ))} */}
                </ul>
              </div>

              <div>
                <h2 className="font-medium text-lg text-gray-700">
                  Zorganizowane wydarzenia:
                </h2>
                <ul className="pl-5 list-disc text-gray-500">
                  {/* {user.organizedEvents &&
                  user.organizedEvents.map((event) => (
                    <li key={event.id} className="text-gray-600">
                      {event.name} ({event.startDate} - {event.endDate})
                    </li>
                  ))} */}
                </ul>
              </div>

              <div>
                <h2 className="font-medium text-lg text-gray-700">Grupy:</h2>
                <ul className="pl-5 list-disc text-gray-500">
                  {/* {user.userGroups &&
                  user.userGroups.map((group) => (
                    <li key={group.id} className="text-gray-600">
                      {group.name} - {group.description}
                    </li>
                  ))} */}
                </ul>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500">
              Brak danych użytkownika
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Account;
