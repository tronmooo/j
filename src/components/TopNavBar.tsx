import React from "react";
import { Menu, User } from "lucide-react";

const TopNavBar = ({ userName, onProfileClick }: { userName: string; onProfileClick: () => void }) => {
  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-white shadow-md rounded-b-xl" style={{ maxWidth: 480, margin: "0 auto" }}>
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold text-primary flex items-center">
          <span role="img" aria-label="paw" className="mr-1">🐾</span>
          PetPal
        </span>
      </div>
      <div className="relative">
        <button onClick={onProfileClick} className="flex items-center gap-2 focus:outline-none">
          <User className="w-6 h-6 text-gray-700" />
        </button>
        {/* Profile dropdown can be implemented here */}
      </div>
    </nav>
  );
};

export default TopNavBar;
