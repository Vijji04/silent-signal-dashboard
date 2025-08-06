"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import EmergencyList from "@/components/EmergencyList";
import EmergencyForm from "@/components/EmergencyForm";

export type EmergencyCategory =
  | "food-supplies"
  | "first-aid"
  | "trapped"
  | "all";

export default function Dashboard() {
  const [selectedCategory, setSelectedCategory] =
    useState<EmergencyCategory>("all");
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEmergencySubmitted = () => {
    // Trigger refresh of the emergency list
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Emergency Response Dashboard
          </h1>

          <EmergencyForm onEmergencySubmitted={handleEmergencySubmitted} />

          <EmergencyList key={refreshKey} category={selectedCategory} />
        </div>
      </main>
    </div>
  );
}
