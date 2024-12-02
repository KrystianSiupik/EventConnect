import React, { useState } from "react";
import { DndContext } from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";

const ActiveEventCard = ({ title, status, date, time, description, id }) => {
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
      className="flex flex-col bg-black p-4 rounded-lg border-[#3b3b3b] border-2 w-48 text-white"
    >
      <div className="flex flex-col justify-between items-center mb-4">
        <div className="flex gap-2">
          <h2 className="text-lg font-bold">{title}</h2>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between w-full">
          <h2 className="font-semibold">Status:</h2>
          <p className="text-sm">{status}</p>
        </div>
        <div className="flex items-center justify-between w-full">
          <h2 className="font-semibold">Date:</h2>
          <p className="text-sm">{date}</p>
        </div>
        <div className="flex items-center justify-between w-full">
          <h2 className="font-semibold">Time:</h2>
          <p className="text-sm">{time}</p>
        </div>
        <div className="flex items-center justify-between w-full">
          <h2 className="font-semibold">Description:</h2>
        </div>
        <p className="text-sm break-words w-full text-[#a3a3a3]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ActiveEventCard;
