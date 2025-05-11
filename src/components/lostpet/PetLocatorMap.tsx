import React from "react";

// Mock location data
const petLocation = {
  lat: 37.7749,
  lng: -122.4194,
  lastSeen: "2025-04-15 18:30",
};

const PetLocatorMap = () => {
  return (
    <div className="w-full h-52 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center relative">
      {/* Replace this div with a real map component (e.g., Google Maps) if desired */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-16 h-16 bg-blue-400 rounded-full flex flex-col items-center justify-center text-white shadow-lg">
          <span className="font-bold text-lg">📍</span>
          <span className="text-xs">Last Seen</span>
        </div>
      </div>
      <span className="absolute bottom-2 left-2 text-xs text-gray-500 bg-white px-2 py-1 rounded shadow">{petLocation.lastSeen}</span>
    </div>
  );
};

export default PetLocatorMap;
