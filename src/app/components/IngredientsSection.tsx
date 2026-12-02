import { Minus, Plus, ChevronRight } from "lucide-react";
import { Ingredient } from "../App";
import { scaleIngredient } from "../utils/scaleIngredient";

type IngredientsSectionProps = {
  servings: number;
  onServingsChange: (servings: number) => void;
  ingredients: Ingredient[];
  onIngredientClick: (ingredient: Ingredient) => void;
  isReadOnly?: boolean;
};

export function IngredientsSection({
  servings,
  onServingsChange,
  ingredients,
  onIngredientClick,
  isReadOnly = false,
}: IngredientsSectionProps) {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-4 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-bold">Ingredients for</div>
            <div className="text-sm text-gray-500">{servings} cookies</div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onServingsChange(Math.max(1, servings - 1))}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-pink-500 active:bg-gray-200"
              aria-label="Decrease cookies"
            >
              <Minus size={18} />
            </button>
            <span className="text-lg w-8 text-center">{servings}</span>
            <button
              onClick={() => onServingsChange(servings + 1)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-pink-500 active:bg-gray-200"
              aria-label="Increase cookies"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-200">
        {ingredients.map((ingredient) => (
          <button
            key={ingredient.id}
            onClick={() => onIngredientClick(ingredient)}
            disabled={isReadOnly}
            className={`w-full px-4 py-3.5 flex items-center justify-between text-left transition-colors relative group ${
              isReadOnly ? 'cursor-default' : 'active:bg-gray-50 cursor-pointer'
            }`}
          >
            <div className="flex-1 pr-2">
              <span className={ingredient.isEdited ? "text-pink-600 font-medium" : ""}>
                {ingredient.name}
              </span>
              {ingredient.isEdited && (
                <span className="ml-2 inline-flex items-center justify-center w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-gray-900 ${ingredient.isEdited ? "text-pink-600 font-medium" : ""}`}>
                {scaleIngredient(ingredient.amount, servings)}
              </span>
              {!isReadOnly && (
                <ChevronRight
                  size={16}
                  className="text-gray-400 opacity-60 group-active:opacity-100 transition-opacity"
                />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}