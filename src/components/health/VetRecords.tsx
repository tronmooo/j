import React from "react";

// Mock vet records data
const records = [
  { id: 1, date: "2025-04-05", type: "Vaccination", notes: "Rabies booster" },
  { id: 2, date: "2025-03-22", type: "Checkup", notes: "Annual physical exam" },
  { id: 3, date: "2025-02-10", type: "Dental", notes: "Teeth cleaning" },
];

const VetRecords = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="text-lg font-semibold mb-2">Vet Records</h2>
      <ul className="divide-y">
        {records.map((rec) => (
          <li key={rec.id} className="py-3">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium">{rec.type}</div>
                <div className="text-xs text-gray-500">{rec.notes}</div>
              </div>
              <div className="text-sm text-gray-400">{rec.date}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default VetRecords;
