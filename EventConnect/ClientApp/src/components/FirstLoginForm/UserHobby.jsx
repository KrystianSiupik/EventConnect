import React, { useState, useEffect } from "react";
import CustomSelectionBar from "./CustomSelectionBar";
import axios from "axios";

const UserHobby = ({ setHobbies }) => {
    const [items, setItems] = useState({});

    useEffect(() => {
        // Pobieranie hobby z backendu
        axios.get("https://localhost:7127/api/hobbies")
            .then(response => {
                console.log("Hobbies fetched:", response.data); // Dodaj logowanie
                const hobbies = response.data.reduce((acc, hobby) => {
                    acc[hobby.id] = hobby.name;
                    return acc;
                }, {});
                setItems(hobbies);
            })
            .catch(error => {
                console.error("Error fetching hobbies:", error);
            });
    }, []);

    return (
        <div className="flex flex-col gap-4">
            <h1> Tell about your hobbies ✨</h1>
            <CustomSelectionBar items={items} onSelect={setHobbies} />
        </div>
    );
};

export default UserHobby;
