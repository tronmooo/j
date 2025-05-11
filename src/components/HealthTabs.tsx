import React, { useState } from "react";
import WeightTracker from "./health/WeightTracker";
import ActivityLog from "./health/ActivityLog";
// import MoodTracker from "./health/MoodTracker"; // Optional
import VetRecords from "./health/VetRecords";

const tabs = [
  { label: "Weight", value: "weight" },
  { label: "Activity", value: "activity" },
  // { label: "Mood", value: "mood" },
  { label: "Vet Records", value: "vet" },
];

const HealthTabs = () => {
  const [activeTab, setActiveTab] = useState("weight");

  return (
    <div>
      <div className="flex border-b mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            className={`px-4 py-2 font-medium focus:outline-none transition-colors duration-200 ${
              activeTab === tab.value
                ? "border-b-2 border-primary text-primary"
                : "text-gray-500"
            }`}
            onClick={() => setActiveTab(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>
        {activeTab === "weight" && <WeightTracker />}
        {activeTab === "activity" && <ActivityLog />}
        {/* {activeTab === "mood" && <MoodTracker />} */}
        {activeTab === "vet" && <VetRecords />}
      </div>
    </div>
  );
};

export default HealthTabs;
