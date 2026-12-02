import { ArrowLeft, Share2, Calendar, Bookmark } from "lucide-react";

type RecipeHeaderProps = {
  isScrolled?: boolean;
};

export function RecipeHeader({ isScrolled = false }: RecipeHeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 flex-shrink-0 sticky top-0 z-10">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="text-pink-500">
              <ArrowLeft size={24} />
            </button>
            <h1 className={`text-lg transition-opacity duration-200 ${isScrolled ? 'opacity-100' : 'opacity-0'}`}>
              Chocolate Chip...
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-pink-500">
              <Share2 size={22} />
            </button>
            <button className="text-pink-500">
              <Calendar size={22} />
            </button>
            <button className="text-pink-500">
              <Bookmark size={22} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}