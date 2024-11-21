import React, { useState, useEffect } from "react";

const UserDescription = ({ setDescription }) => {
    const [description, setDescriptionState] = useState("");

    const handleInputChange = (e) => {
        setDescriptionState(e.target.value);
    };

    useEffect(() => {
        setDescription(description);
    }, [description, setDescription]);

    return (
        <div className="flex flex-col items-center w-full p-4 text-white bg-black rounded-lg">
            <h2 className="text-xl font-bold mb-2">Tell us about yourself!</h2>
            <p className="text-sm mb-4 text-gray-300">
                Share a little about who you are. This will help others get to know you
                better.
            </p>
            <textarea
                value={description}
                onChange={handleInputChange}
                placeholder="Write something about yourself..."
                className="w-full h-32 p-2 border border-gray-600 rounded text-white bg-black resize-none"
                maxLength={250}
            />
        </div>
    );
};

export default UserDescription;
