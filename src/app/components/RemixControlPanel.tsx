import { useState } from "react";
import { Heart, Lightbulb, Leaf, Mic, Camera, Sparkles, Pencil } from "lucide-react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "./ui/drawer";

export type RemixOption = {
  id: string;
  title: string;
  description: string;
  source: string;
  badge: string;
  color: "yellow" | "blue";
  icon: "heart" | "lightbulb" | "leaf";
};

const REMIX_OPTIONS: RemixOption[] = [
  {
    id: "extra-chocolatey",
    title: "Make it extra chocolatey",
    description: "From Sarah Chen's tip",
    source: "Based on popular tips",
    badge: "Based on popular tips",
    color: "yellow",
    icon: "heart",
  },
  {
    id: "less-sweet",
    title: "Make it less sweet",
    description: "From health_baker's tip",
    source: "Based on popular tips",
    badge: "Based on popular tips",
    color: "yellow",
    icon: "heart",
  },
  {
    id: "easier",
    title: "Make it easier",
    description: "Use store-bought cookie mix to save time.",
    source: "From Tasty",
    badge: "From Tasty",
    color: "blue",
    icon: "lightbulb",
  },
  {
    id: "nutritious",
    title: "Make it more nutritious",
    description: "Use whole wheat flour and dark chocolate for a healthier treat.",
    source: "From Tasty",
    badge: "From Tasty",
    color: "blue",
    icon: "leaf",
  },
];

type RemixControlPanelProps = {
  onRemixSelect: (remixId: string) => void;
  onVoiceInput: () => void;
  onImageInput: () => void;
  onDietPreferenceApply: () => void;
  onDietPreferenceEdit: () => void;
  selectedRemixes: string[];
};

export function RemixControlPanel({
  onRemixSelect,
  onVoiceInput,
  onImageInput,
  onDietPreferenceApply,
  onDietPreferenceEdit,
  selectedRemixes,
}: RemixControlPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  const getIcon = (iconType: string, size: number = 32) => {
    const className = "stroke-[1.5]";
    switch (iconType) {
      case "heart":
        return <Heart size={size} className={className} />;
      case "lightbulb":
        return <Lightbulb size={size} className={className} />;
      case "leaf":
        return <Leaf size={size} className={className} />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="w-[calc(100%-2rem)] px-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm active:shadow-md transition-all mx-4 mb-[16px] mt-[12px]"
      >
        <div className="flex items-center gap-3 px-[7px] py-[0px]">
          <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-pink-600"
            >
              <path d="M21 12h-8m4-4l-4-4m4 8l-4 4" />
              <path d="M5 12h8m-4 4l4 4m-4-8l4-4" />
            </svg>
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="font-semibold">Remixes</span>
              {selectedRemixes.length > 0 && (
                <span className="inline-flex items-center justify-center w-5 h-5 bg-pink-500 text-white text-xs rounded-full">
                  {selectedRemixes.length}
                </span>
              )}
            </div>
            <div className="text-sm text-gray-600">
              Explore variations to amp up nutrition
            </div>
          </div>
        </div>
      </button>

      {/* Bottom Drawer */}
      <Drawer open={isOpen} onOpenChange={setIsOpen} modal={true}>
        <DrawerContent className="max-h-[90vh]">
          <DrawerHeader className="border-b border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-100 to-orange-100 flex items-center justify-center">
                <Sparkles size={20} className="text-pink-600" />
              </div>
              <div className="flex-1">
                <DrawerTitle className="text-left">Recipe Remixes</DrawerTitle>
                <DrawerDescription className="text-left">
                  Explore variations to amp up nutrition or try popular modifications
                </DrawerDescription>
              </div>
            </div>
          </DrawerHeader>

          <div className="px-4 py-6 space-y-4 overflow-y-auto max-h-[calc(90vh-140px)]">
            {/* Custom Input Section */}
            <div className="space-y-3">
              <h3 className="text-sm text-gray-600 px-1">Create Custom Remix</h3>
              
              <Button
                onClick={() => {
                  setIsOpen(false);
                  onDietPreferenceApply();
                }}
                className="w-full h-auto py-4 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white border-0 flex items-center justify-between"
              >
                <span>Follow My Diet Preference</span>
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                    onDietPreferenceEdit();
                  }}
                  className="ml-2 p-2 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                  role="button"
                  aria-label="Edit diet preference"
                >
                  <Pencil size={18} />
                </div>
              </Button>
              
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={() => {
                    setIsOpen(false);
                    onVoiceInput();
                  }}
                  variant="outline"
                  className="h-auto py-5 flex flex-col items-center gap-2 bg-white border-2 border-purple-300 hover:bg-purple-50 active:bg-purple-100"
                >
                  <Mic size={28} className="text-purple-600" />
                  <span className="text-sm">Voice Input</span>
                </Button>

                <Button
                  onClick={() => {
                    setIsOpen(false);
                    onImageInput();
                  }}
                  variant="outline"
                  className="h-auto py-5 flex flex-col items-center gap-2 bg-white border-2 border-blue-300 hover:bg-blue-50 active:bg-blue-100"
                >
                  <Camera size={28} className="text-blue-600" />
                  <span className="text-sm">Image Input</span>
                </Button>
              </div>

              <p className="text-xs text-gray-600 text-center px-4">
                Tell us what ingredients you have or upload a photo to get personalized suggestions
              </p>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-2 text-sm text-gray-600 px-1">
              <div className="h-px flex-1 bg-gray-300"></div>
              <span>or choose a preset</span>
              <div className="h-px flex-1 bg-gray-300"></div>
            </div>

            {/* Preset Remix Options */}
            <div className="space-y-3">
              <h3 className="text-sm text-gray-600 px-1">Popular Remixes</h3>
              {REMIX_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    onRemixSelect(option.id);
                    // Close drawer after a short delay to show selection feedback
                    setTimeout(() => {
                      setIsOpen(false);
                    }, 300);
                  }}
                  className={`w-full rounded-2xl p-4 border-2 transition-all active:scale-[0.98] ${
                    selectedRemixes.includes(option.id)
                      ? option.color === "yellow"
                        ? "bg-yellow-100 border-yellow-400 shadow-md"
                        : "bg-cyan-100 border-cyan-400 shadow-md"
                      : option.color === "yellow"
                      ? "bg-yellow-50 border-yellow-300"
                      : "bg-cyan-50 border-cyan-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900">{option.title}</span>
                        {selectedRemixes.includes(option.id) && (
                          <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                              stroke="white"
                              strokeWidth="2"
                            >
                              <path d="M2 6l3 3 5-6" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="text-sm text-gray-700 mb-2">{option.description}</div>
                      <span
                        className={`inline-block text-xs px-3 py-1 rounded-full ${
                          option.color === "yellow"
                            ? "bg-yellow-400 text-yellow-900"
                            : "bg-cyan-400 text-cyan-900"
                        }`}
                      >
                        {option.badge}
                      </span>
                    </div>
                    <div className="flex-shrink-0 text-gray-800">{getIcon(option.icon)}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Remixes Summary */}
            {selectedRemixes.length > 0 && (
              <div className="pt-4">
                <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                    <span className="text-sm text-pink-900">
                      {selectedRemixes.length} remix{selectedRemixes.length > 1 ? "es" : ""} active
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">
                    Check the "My Version" tab to see all ingredient adjustments
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-200">
            <DrawerClose asChild>
              <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-xl">
                Done
              </Button>
            </DrawerClose>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}