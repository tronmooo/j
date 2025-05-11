import React, { useState } from "react";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LostPetPage = () => {
  const navigate = useNavigate();
  const [petName, setPetName] = useState("");
  const [description, setDescription] = useState("");
  const [lastSeen, setLastSeen] = useState("");
  const [contact, setContact] = useState("");
  const [amberAlert, setAmberAlert] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would send the alert to backend
    alert("Lost pet report submitted! (mock)");
    navigate(-1);
  };

  return (
    <div className="max-w-xl mx-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between py-3 px-2 border-b bg-white sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 rounded hover:bg-gray-100">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded font-semibold shadow hover:bg-red-600"
          onClick={handleSubmit}
        >
          Report Lost Pet
        </button>
      </div>

      {/* Content */}
      <form className="space-y-5 p-4" onSubmit={handleSubmit}>
        <div>
          <label className="block font-medium mb-1">Pet Name</label>
          <input
            className="w-full border rounded px-3 py-2"
            placeholder="e.g., Max"
            value={petName}
            onChange={e => setPetName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            className="w-full border rounded px-3 py-2"
            placeholder="Breed, color, age, etc."
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Last Seen Location</label>
          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Enter location or drop pin on map"
            value={lastSeen}
            onChange={e => setLastSeen(e.target.value)}
            required
          />
          {/* Map integration placeholder */}
          <div className="w-full h-36 bg-gray-100 rounded mt-2 flex items-center justify-center text-gray-400">
            [Map Integration]
          </div>
        </div>
        <div>
          <label className="block font-medium mb-1">Contact Information</label>
          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Your phone or email"
            value={contact}
            onChange={e => setContact(e.target.value)}
            required
          />
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center cursor-pointer select-none">
            <input
              type="checkbox"
              checked={amberAlert}
              onChange={e => setAmberAlert(e.target.checked)}
              className="mr-2 accent-red-500"
            />
            <AlertTriangle className="w-5 h-5 text-red-500 mr-1" />
            <span className="font-semibold text-red-600">Amber Alert</span>
            <span className="ml-2 text-xs text-gray-500">Activate lost pet alert system</span>
          </label>
        </div>
        <button
          type="button"
          className="w-full bg-blue-500 text-white py-2 rounded font-semibold hover:bg-blue-600 mt-2"
          onClick={() => alert("Connecting to local shelters and owners (mock)")}
        >
          Community Support
        </button>
      </form>
    </div>
  );
};

export default LostPetPage;
