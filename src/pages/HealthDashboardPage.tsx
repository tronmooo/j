import React from "react";
import HealthTabs from "@/components/HealthTabs";

const HealthDashboardPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Your Pet’s Health Dashboard</h1>
      </div>
      <HealthTabs />
    </div>
  );
};

export default HealthDashboardPage;
