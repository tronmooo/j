import React, { useRef } from "react";

interface WelcomeSectionProps {
  userName: string;
  petAvatarUrl: string;
  onAvatarUpload: (file: File) => void;
  tasksCompleted: number;
  tasksRemaining: number;
}

const WelcomeSection: React.FC<WelcomeSectionProps> = ({ userName, petAvatarUrl, onAvatarUpload, tasksCompleted, tasksRemaining }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onAvatarUpload(e.target.files[0]);
    }
  };

  return (
    <section className="flex items-center gap-4 p-4 bg-white rounded-xl shadow">
      <div className="relative">
        <img
          src={petAvatarUrl || "/default-pet-avatar.png"}
          alt="Pet Avatar"
          className="w-20 h-20 rounded-full object-cover border-2 border-primary cursor-pointer"
          onClick={handleAvatarClick}
        />
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
      </div>
      <div className="flex flex-col justify-center">
        <h2 className="text-xl font-semibold mb-1">Welcome, {userName}! <span role="img" aria-label="paw">🐾</span></h2>
        <div className="text-gray-600 text-sm">Today’s Tasks: <span className="font-bold text-primary">{tasksCompleted} Completed</span> / <span className="text-gray-800">{tasksRemaining} Remaining</span></div>
      </div>
    </section>
  );
};

export default WelcomeSection;
