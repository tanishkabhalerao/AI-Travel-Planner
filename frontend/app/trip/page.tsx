"use client";

import { useState } from "react";

export default function Trip() {
  const [trip, setTrip] = useState<any>(null);
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState("");
const [travelType, setTravelType] = useState("");

 const generateTrip = async () => {
  const response = await fetch(
    "http://127.0.0.1:8000/generate-itinerary",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  destination,
  days: Number(days),
  budget: Number(budget),
  travel_type: travelType,
}),
    }
  );

  const data = await response.json();
  setTrip(data);
};

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[500px]">
        <h1 className="text-4xl font-bold text-center mb-6">
          ✈️ AI Travel Planner
        </h1>

        <input
          type="text"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="number"
          placeholder="Number of Days"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="w-full border p-3 rounded mb-4"
        />
<input
  type="number"
  placeholder="Budget"
  value={budget}
  onChange={(e) => setBudget(e.target.value)}
  className="w-full p-3 border rounded mb-4"
/>
<select
  value={travelType}
  onChange={(e) => setTravelType(e.target.value)}
  className="w-full p-3 border rounded mb-4"
>
  <option value="">Select Travel Type</option>
  <option value="Solo">Solo</option>
  <option value="Couple">Couple</option>
  <option value="Family">Family</option>
  <option value="Friends">Friends</option>
</select>
        <button
          onClick={generateTrip}
          className="w-full bg-blue-600 text-white p-3 rounded"
        >
          Generate AI Trip
        </button>
        {trip && (
  <div className="mt-6 p-4 bg-gray-100 rounded">
    <h2 className="font-bold text-xl mb-3">
      AI Generated Itinerary
    </h2>

    {trip.result.map((item: any) => (
      <div
        key={item.day}
        className="mb-3 p-3 bg-white rounded"
      >
        <h3 className="font-bold">
          Day {item.day}
        </h3>

        <p>{item.plan}</p>
      </div>
    ))}
  </div>
)}
 </div>
    </div>
  );
}