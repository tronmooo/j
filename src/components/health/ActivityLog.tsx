import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

// Mock data
const initialData = [
  { date: "2025-04-10", steps: 3200 },
  { date: "2025-04-11", steps: 5400 },
  { date: "2025-04-12", steps: 4100 },
  { date: "2025-04-13", steps: 3800 },
  { date: "2025-04-14", steps: 4900 },
];

const ActivityLog = () => {
  const [data, setData] = useState(initialData);
  const [newSteps, setNewSteps] = useState("");
  const [date, setDate] = useState("");

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSteps || !date) return;
    setData([...data, { date, steps: parseInt(newSteps) }]);
    setNewSteps("");
    setDate("");
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="text-lg font-semibold mb-2">Activity Log</h2>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="steps" fill="#34c759" barSize={32} />
        </BarChart>
      </ResponsiveContainer>
      <form className="flex gap-2 mt-4" onSubmit={handleAddActivity}>
        <input
          type="date"
          className="border rounded px-2 py-1"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />
        <input
          type="number"
          min="0"
          placeholder="Steps"
          className="border rounded px-2 py-1"
          value={newSteps}
          onChange={e => setNewSteps(e.target.value)}
          required
        />
        <button type="submit" className="bg-primary text-white rounded px-3 py-1">Log</button>
      </form>
    </div>
  );
};

export default ActivityLog;
