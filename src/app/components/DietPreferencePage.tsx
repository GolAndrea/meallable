import { ChevronLeft, Check } from "lucide-react";
import { useState } from "react";

type DietPreferencePageProps = {
  onBack: () => void;
  onSave?: (preferences: string[]) => void;
};

export type PreferenceOption = {
  id: string;
  label: string;
  replacements?: Array<{
    from: string;
    to: string;
  }>;
};

// Helper function to get saved diet preferences
export function getSavedDietPreferences(): string[] {
  const saved = localStorage.getItem('dietPreferences');
  return saved ? JSON.parse(saved) : [];
}

export const DIET_OPTIONS: PreferenceOption[] = [
  {
    id: "low-carb",
    label: "Low Carb",
    replacements: [
      { from: "Rice", to: "Cauliflower rice" },
      { from: "Pasta", to: "Zucchini noodles" },
    ],
  },
  {
    id: "keto",
    label: "Keto",
    replacements: [
      { from: "Sugar", to: "Erythritol" },
      { from: "Flour", to: "Almond flour" },
    ],
  },
  {
    id: "vegan",
    label: "Vegan",
    replacements: [
      { from: "Chicken", to: "Tofu" },
      { from: "Butter", to: "Coconut oil" },
      { from: "Milk", to: "Almond milk" },
      { from: "Eggs", to: "Flax eggs" },
    ],
  },
  {
    id: "vegetarian",
    label: "Vegetarian",
    replacements: [
      { from: "Chicken", to: "Mushrooms" },
      { from: "Beef", to: "Lentils" },
      { from: "Pork", to: "Tempeh" },
    ],
  },
  {
    id: "gluten-free",
    label: "Gluten-Free",
    replacements: [
      { from: "Wheat flour", to: "Rice flour" },
      { from: "Soy sauce", to: "Tamari" },
    ],
  },
  {
    id: "dairy-free",
    label: "Dairy-Free",
    replacements: [
      { from: "Butter", to: "Olive oil" },
      { from: "Milk", to: "Oat milk" },
      { from: "Cheese", to: "Nutritional yeast" },
    ],
  },
  {
    id: "avoid-pork",
    label: "Avoid Pork",
    replacements: [
      { from: "Pork", to: "Beef" },
      { from: "Bacon", to: "Turkey bacon" },
    ],
  },
  {
    id: "avoid-seafood",
    label: "Avoid Seafood",
    replacements: [
      { from: "Fish", to: "Chicken" },
      { from: "Shrimp", to: "Tofu" },
    ],
  },
  {
    id: "halal",
    label: "Halal",
    replacements: [
      { from: "Pork", to: "Lamb" },
      { from: "Wine", to: "Grape juice" },
    ],
  },
  {
    id: "kosher",
    label: "Kosher",
    replacements: [
      { from: "Pork", to: "Beef" },
      { from: "Shellfish", to: "Fish" },
    ],
  },
];

export function DietPreferencePage({ onBack, onSave }: DietPreferencePageProps) {
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>(() => {
    // Load saved preferences from localStorage
    const saved = localStorage.getItem('dietPreferences');
    return saved ? JSON.parse(saved) : [];
  });

  const togglePreference = (id: string) => {
    setSelectedPreferences((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem('dietPreferences', JSON.stringify(selectedPreferences));
    
    // Call the onSave callback if provided
    if (onSave) {
      onSave(selectedPreferences);
    }
    
    // Go back to previous page
    onBack();
  };

  // Get all replacements from selected preferences
  const allReplacements = DIET_OPTIONS.filter((option) =>
    selectedPreferences.includes(option.id)
  ).flatMap((option) => option.replacements || []);

  // Remove duplicates
  const uniqueReplacements = allReplacements.filter(
    (replacement, index, self) =>
      index ===
      self.findIndex(
        (r) => r.from === replacement.from && r.to === replacement.to
      )
  );

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-1" aria-label="Go back">
            <ChevronLeft size={28} className="text-gray-700" />
          </button>
          <h1 className="text-2xl">Diet Preference</h1>
        </div>
      </div>

      {/* Preference Options */}
      <div className="px-4 py-6">
        <p className="text-gray-600 mb-4">Select your dietary preferences:</p>
        
        <div className="grid grid-cols-2 gap-3">
          {DIET_OPTIONS.map((option) => {
            const isSelected = selectedPreferences.includes(option.id);
            return (
              <button
                key={option.id}
                onClick={() => togglePreference(option.id)}
                className={`relative py-3 px-4 rounded-xl border-2 transition-all ${
                  isSelected
                    ? "border-pink-500 bg-pink-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                <span
                  className={`${
                    isSelected ? "text-pink-600" : "text-gray-700"
                  }`}
                >
                  {option.label}
                </span>
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <Check size={16} className="text-pink-600" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Replacement Suggestions */}
      {uniqueReplacements.length > 0 && (
        <div className="px-4 pb-6">
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-[20px] mx-[0px] my-[20px] pb-24">
            <h2 className="text-xl mb-4">Ingredient Replacements</h2>
            <p className="text-sm text-gray-600 mb-4">
              Based on your preferences, we'll automatically replace:
            </p>
            
            <div className="space-y-3">
              {uniqueReplacements.map((replacement, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex-1">
                      <span className="text-gray-700">{replacement.from}</span>
                    </div>
                    <div className="text-pink-500 font-medium">→</div>
                    <div className="flex-1 text-right">
                      <span className="text-pink-600 font-medium">
                        {replacement.to}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Save Button */}
      {selectedPreferences.length > 0 && (
        <div className="fixed bottom-20 left-0 right-0 max-w-[430px] mx-auto px-4 pb-4 bg-gradient-to-t from-white via-white to-transparent pt-4">
          <button onClick={handleSave} className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white py-4 px-6 rounded-full shadow-lg active:opacity-90 transition-opacity text-center">
            Save Preferences ({selectedPreferences.length})
          </button>
        </div>
      )}
    </div>
  );
}
