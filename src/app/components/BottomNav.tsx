import discoverIcon from "figma:asset/734b9f4ac6df345be3a08eeda081559b9da91de8.png";
import discoverIconActive from "figma:asset/47914af73141d1ae7e6b19dfb7f56927ade745f6.png";
import communityIcon from "figma:asset/152d7810345ca578e67ead2d51f233fc02d0cbc8.png";
import mealPlansIcon from "figma:asset/b4e2e68e353f6ede74c9497ae4f56366675a45c6.png";
import profileIcon from "figma:asset/df9829314af7b5de737aff27854416f52941ff5f.png";
import { ImageWithFallback } from "./figma/ImageWithFallback";

type BottomNavProps = {
  activePage?: "discover" | "community" | "meal-plans" | "profile";
  onNavigate?: (page: "discover" | "community" | "meal-plans" | "profile") => void;
};

export function BottomNav({ activePage = "discover", onNavigate }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-gray-200 pb-safe z-40">
      <div className="flex items-center justify-around px-4 py-3">
        <button 
          onClick={() => onNavigate?.("discover")}
          className={`flex flex-col items-center gap-1 ${activePage === "discover" ? "text-pink-500" : "text-gray-400"}`}
        >
          <ImageWithFallback 
            src={activePage === "discover" ? discoverIconActive : discoverIcon} 
            alt="Discover" 
            className={`w-8 h-8 ${activePage === "discover" ? "opacity-100" : "opacity-60"}`}
          />
          <span className="text-xs">Discover</span>
        </button>
        <button 
          disabled
          className={`flex flex-col items-center gap-1 cursor-not-allowed ${activePage === "community" ? "text-pink-500" : "text-gray-400"}`}
        >
          <ImageWithFallback 
            src={communityIcon} 
            alt="Community" 
            className={`w-8 h-8 ${activePage === "community" ? "opacity-100" : "opacity-60"}`}
          />
          <span className="text-xs">Community</span>
        </button>
        <button 
          disabled
          className={`flex flex-col items-center gap-1 cursor-not-allowed ${activePage === "meal-plans" ? "text-pink-500" : "text-gray-400"}`}
        >
          <ImageWithFallback 
            src={mealPlansIcon} 
            alt="Meal Plans" 
            className={`w-8 h-8 ${activePage === "meal-plans" ? "opacity-100" : "opacity-60"}`}
          />
          <span className="text-xs">Meal Plans</span>
        </button>
        <button 
          onClick={() => onNavigate?.("profile")}
          className={`flex flex-col items-center gap-1 ${activePage === "profile" ? "text-pink-500" : "text-gray-400"}`}
        >
          <ImageWithFallback 
            src={profileIcon} 
            alt="Profile" 
            className={`w-8 h-8 ${activePage === "profile" ? "opacity-100" : "opacity-60"}`}
          />
          <span className="text-xs">Profile</span>
        </button>
      </div>
      <div className="h-1 w-32 bg-gray-900 rounded-full mx-auto"></div>
    </div>
  );
}