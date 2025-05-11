import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

// Mock data
const initialData = [
  { date: "2025-04-10", weight: 22.5 },
  { date: "2025-04-11", weight: 22.7 },
  { date: "2025-04-12", weight: 22.6 },
  { date: "2025-04-13", weight: 22.8 },
  { date: "2025-04-14", weight: 22.6 },
];

const WeightTracker = () => {
  const [data, setData] = useState(initialData);
  const [newWeight, setNewWeight] = useState("");
  const [date, setDate] = useState("");

  const handleAddWeight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWeight || !date) return;
    setData([...data, { date, weight: parseFloat(newWeight) }]);
    setNewWeight("");
    setDate("");
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="text-lg font-semibold mb-2">Weight Tracker</h2>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis domain={[20, 30]} tickCount={6} />
          <Tooltip />
          <Line type="monotone" dataKey="weight" stroke="#4f8cff" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
      <form className="flex gap-2 mt-4" onSubmit={handleAddWeight}>
        <input
          type="date"
          className="border rounded px-2 py-1"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />
        <input
          type="number"
          step="0.1"
          min="0"
          placeholder="Weight (kg)"
          className="border rounded px-2 py-1"
          value={newWeight}
          onChange={e => setNewWeight(e.target.value)}
          required
        />
        <button type="submit" className="bg-primary text-white rounded px-3 py-1">Log</button>
      </form>
    </div>
  );
};

export default WeightTracker;
