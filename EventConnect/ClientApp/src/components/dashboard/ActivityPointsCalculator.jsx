import { useState } from "react";

const ActivityPointsCalculator = () => {
  const [createdEvents, setCreatedEvents] = useState(0); // Liczba utworzonych wydarzeń
  const [accessedEvents, setAccessedEvents] = useState(0); // Liczba dostępnych wydarzeń

  // Obliczenia punktów
  const createdPoints = createdEvents * 20;
  const accessedPoints = accessedEvents * 5;
  const totalPoints = createdPoints + accessedPoints;

  return (
    <div className="p-4 text-white h-full border-l-2 border-[#3b3b3b]">
      <h2 className="text-lg font-bold mb-4">Activity Points Calculator</h2>
      <div className="mb-4">
        <label className="block mb-2">Number of Created Events:</label>
        <input
          type="number"
          value={createdEvents}
          min={0}
          max={999}
          onChange={(e) => setCreatedEvents(Number(e.target.value))}
          className="border p-2 w-full bg-black"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-2">Number of Accessed Events:</label>
        <input
          type="number"
          value={accessedEvents}
          min={0}
          max={999}
          onChange={(e) => setAccessedEvents(Number(e.target.value))}
          className="border p-2 w-full bg-black"
        />
      </div>
      <div className="mt-4 flex flex-col justify-between gap-6">
        <p>
          Points from Created Events: <strong>{createdPoints}</strong>
        </p>
        <p>
          Points from Accessed Events: <strong>{accessedPoints}</strong>
        </p>

        <div>
          <h1 className="text-2xl font-bold mb-2"> Total Points:</h1>
          <hr />
          <div className="flex justify-center">
            <strong>{totalPoints}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityPointsCalculator;
