import { EmergencyCategory } from "@/app/page";

interface SidebarProps {
  selectedCategory: EmergencyCategory;
  onCategoryChange: (category: EmergencyCategory) => void;
}

const categories = [
  { id: "all", name: "All Emergencies", icon: "🚨" },
  { id: "food-supplies", name: "Food Supplies", icon: "🍽️" },
  { id: "first-aid", name: "First Aid", icon: "🏥" },
  { id: "trapped", name: "Trapped", icon: "🚪" },
];

export default function Sidebar({
  selectedCategory,
  onCategoryChange,
}: SidebarProps) {
  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200">
      <div className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Emergency Categories
        </h2>
        <nav className="space-y-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id as EmergencyCategory)}
              className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                selectedCategory === category.id
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span className="text-lg mr-3">{category.icon}</span>
              <span className="font-medium">{category.name}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
