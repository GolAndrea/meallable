import { Clock, ThumbsUp, MessageSquare, ChevronDown, Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

export function RecipeIntro() {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const description = "These classic Chocolate Chip Cookies are perfectly crispy on the edges and chewy in the center. Made with simple ingredients you probably already have in your pantry, these cookies are a timeless favorite that everyone loves. The secret? Brown sugar for moisture and a touch of vanilla for that irresistible aroma!";

  // Mock data for user-generated content
  const userPhotos = [
    "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    "https://images.unsplash.com/photo-1743623173733-d83928a33c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    "https://images.unsplash.com/photo-1606913084603-3e7702b01627?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      {/* Recipe Title and Meta */}
      <div className="px-4 pt-6 pb-4">
        <h1 className="text-2xl mb-2 font-bold text-[24px]">Chocolate Chip Cookies</h1>
        <p className="text-pink-600 text-sm mb-4">
          featured in <span className="font-medium font-bold">Best Classic Desserts</span>
        </p>
          
          {/* Stats */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1.5">
              <Clock size={18} className="text-gray-600" />
              <span className="font-medium">30 min</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ThumbsUp size={18} className="text-gray-600" />
              <span className="font-medium">98%</span>
            </div>
            <button className="flex items-center gap-1.5 text-pink-600">
              <MessageSquare size={18} />
              <span className="font-medium">2847 Tips</span>
              <ChevronDown size={16} />
            </button>
          </div>

          {/* Description */}
          <div className="relative">
            <p className="text-gray-600 text-sm leading-relaxed">
              {isExpanded ? description : `${description.substring(0, 120)}...`}
            </p>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-pink-600 text-sm font-medium mt-1 flex items-center gap-1"
            >
              {isExpanded ? "Show less" : "Read more"}
              <ChevronDown size={16} className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} />
            </button>
          </div>

        {/* I Made This Button */}
        <button className="w-full mt-4 py-3 border-2 border-pink-600 text-pink-600 rounded-full font-medium active:bg-pink-50 transition-colors text-center">
          I Made This!
        </button>
      </div>

      {/* Recipe Image with Play Button */}
      <div className="relative">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjaGlwJTIwY29va2llc3xlbnwxfHx8fDE3NjI5Mjg3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Chocolate Chip Cookies"
          className="w-full aspect-[4/3] object-cover"
        />
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform">
            <Play size={28} fill="white" className="text-white ml-1" />
          </button>
        </div>
      </div>

      {/* How Others Made This Recipe */}
      <div className="px-4 py-6">
        <h2 className="text-lg mb-3 font-bold">How Others Made This Recipe</h2>
        <div className="grid grid-cols-4 gap-2">
          {userPhotos.map((photo, index) => (
            <button 
              key={index}
              className="aspect-square rounded-lg overflow-hidden active:opacity-80 transition-opacity"
            >
              <ImageWithFallback
                src={photo}
                alt={`User photo ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}