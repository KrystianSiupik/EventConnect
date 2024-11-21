import React, { useState } from "react";

const UserDescription = () => {
  const [description, setDescription] = useState(""); // Stan dla opisu użytkownika

  const handleInputChange = (e) => {
    setDescription(e.target.value); // Aktualizacja stanu na podstawie wpisanego tekstu
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="flex flex-col items-center w-full p-4 text-white bg-black rounded-lg">
      <h2 className="text-xl font-bold mb-2">Tell us about yourself!</h2>
      <p className="text-sm mb-4 text-gray-300">
        Share a little about who you are. This will help others get to know you
        better.
      </p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center w-full gap-4"
      >
        <textarea
          value={description}
          onChange={handleInputChange}
          placeholder="Write something about yourself..."
          className="w-full h-32 p-2 border border-gray-600 rounded text-white bg-black resize-none"
          maxLength={250}
        />
      </form>
    </div>
  );
};

export default UserDescription;
