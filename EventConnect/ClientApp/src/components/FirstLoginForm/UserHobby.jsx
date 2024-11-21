import React from "react";
import CustomSelectionBar from "./CustomSelectionBar";

const UserHobby = () => {
  const items = {
    hobby1: "Reading",
    hobby2: "Traveling",
    hobby3: "Cooking",
    hobby4: "Gaming",
  };
  return (
    <div className="flex flex-col gap-4">
      <h1> Tell about your hobbies ✨</h1>
      <CustomSelectionBar items={items} />
    </div>
  );
};

export default UserHobby;
