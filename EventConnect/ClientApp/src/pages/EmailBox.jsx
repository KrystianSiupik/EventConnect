import React from "react";
import Navbar from "../components/Navbar";
import MessageList from "../components/MessageList";

const EmailBox = () => {
  return (
    <>
      <div className="bg-black w-full h-full">
        <Navbar />
        <MessageList />
      </div>
    </>
  );
};

export default EmailBox;
