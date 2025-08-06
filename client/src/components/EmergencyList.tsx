"use client";

import { useState, useEffect } from "react";
import { EmergencyCategory } from "@/app/page";

interface EmergencyItem {
  id: string;
  title: string;
  priority: "high" | "medium" | "low";
  location: {
    latitude: number;
    longitude: number;
  };
  message: string;
  category: string;
  timestamp: string;
}

interface EmergencyListProps {
  category: EmergencyCategory;
}

const priorityColors = {
  high: "bg-red-100 text-red-800 border-red-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  low: "bg-green-100 text-green-800 border-green-200",
};

export default function EmergencyList({ category }: EmergencyListProps) {
  const [emergencies, setEmergencies] = useState<EmergencyItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmergencies();
  }, [category]);

  const fetchEmergencies = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://localhost:3001/emergencies${
          category !== "all" ? `?category=${category}` : ""
        }`
      );
      if (response.ok) {
        const data = await response.json();
        setEmergencies(data);
      }
    } catch (error) {
      console.error("Error fetching emergencies:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatLocation = (location: {
    latitude: number;
    longitude: number;
  }) => {
    return `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`;
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">
          {category === "all"
            ? "All Emergencies"
            : `${
                category.charAt(0).toUpperCase() +
                category.slice(1).replace("-", " ")
              } Emergencies`}
        </h2>
      </div>

      {emergencies.length === 0 ? (
        <div className="p-6 text-center text-gray-500">
          No emergencies found for this category.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location Coordinates
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Message
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {emergencies.map((emergency) => (
                <tr key={emergency.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${
                        priorityColors[emergency.priority]
                      }`}
                    >
                      {emergency.priority.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatLocation(emergency.location)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <div className="max-w-md">
                      <div className="font-medium text-gray-900">
                        {emergency.title}
                      </div>
                      <div className="text-gray-600 mt-1">
                        {emergency.message}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatTimestamp(emergency.timestamp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
