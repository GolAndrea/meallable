import { useState, useEffect } from "react";
import { X, Info, Lightbulb, Minus, Plus } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "./ui/drawer";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Ingredient } from "../App";
import { scaleIngredient } from "../utils/scaleIngredient";

type IngredientEditDrawerProps = {
  ingredient: Ingredient | null;
  servings: number;
  onClose: () => void;
  onUpdate: (ingredient: Ingredient) => void;
  onSelectAlternative: (ingredientId: string, alternative: any) => void;
};

export function IngredientEditDrawer({
  ingredient,
  servings,
  onClose,
  onUpdate,
  onSelectAlternative,
}: IngredientEditDrawerProps) {
  const [draftBaseAmount, setDraftBaseAmount] = useState("");

  useEffect(() => {
    if (ingredient) {
      setDraftBaseAmount(ingredient.amount);
    }
  }, [ingredient]);

  const fractionMap: Record<string, number> = {
    "¼": 0.25,
    "½": 0.5,
    "¾": 0.75,
    "⅓": 0.333,
    "⅔": 0.667,
    "⅛": 0.125,
    "⅜": 0.375,
    "⅝": 0.625,
    "⅞": 0.875,
  };

  const parseLeadingNumber = (str: string): { value: number; rest: string } | null => {
    if (!str || /to taste|pinch|dash|handful|bunch/i.test(str)) {
      return null;
    }
    const mixed = str.match(/^(\d+)\s*([¼½¾⅓⅔⅛⅜⅝⅞])/);
    if (mixed) {
      return {
        value: parseInt(mixed[1], 10) + (fractionMap[mixed[2]] || 0),
        rest: str.substring(mixed[0].length).trim(),
      };
    }
    const frac = str.match(/^([¼½¾⅓⅔⅛⅜⅝⅞])/);
    if (frac) {
      return {
        value: fractionMap[frac[1]] || 0,
        rest: str.substring(frac[0].length).trim(),
      };
    }
    const dec = str.match(/^(\d+\.?\d*)/);
    if (dec) {
      return {
        value: parseFloat(dec[1]),
        rest: str.substring(dec[0].length).trim(),
      };
    }
    return null;
  };

  const adjustBaseAmount = (direction: 1 | -1) => {
    const parsed = parseLeadingNumber(draftBaseAmount);
    if (!parsed) return;
    const step = parsed.value >= 50 ? 20 : 0.5;
    const minVal = parsed.value >= 50 ? 20 : 0.5;
    const newValue = Math.max(minVal, +(parsed.value + direction * step).toFixed(2));
    if (newValue === parsed.value) return;
    const factor = newValue / parsed.value;
    // Reuse scaleIngredient (base=30) to proportionally adjust both primary and parenthetical units
    setDraftBaseAmount(scaleIngredient(draftBaseAmount, 30 * factor));
  };

  const amount = scaleIngredient(draftBaseAmount, servings);

  const handleDecrease = () => adjustBaseAmount(-1);

  const handleIncrease = () => adjustBaseAmount(1);

  const handleSave = () => {
    if (ingredient) {
      onUpdate({
        ...ingredient,
        amount: draftBaseAmount,
        isEdited: true,
      });
      onClose();
    }
  };

  const canAdjustAmount = parseLeadingNumber(draftBaseAmount) !== null;

  const handleAlternativeClick = (alternative: any) => {
    if (ingredient) {
      onSelectAlternative(ingredient.id, alternative);
      onClose();
    }
  };

  return (
    <Drawer open={!!ingredient} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent className="max-h-[85vh]">
        <DrawerHeader className="border-b border-gray-200 pb-4">
          <div className="flex items-start justify-between">
            <div className="flex-1 pr-4">
              <DrawerTitle className="text-left text-lg">
                {ingredient?.name}
              </DrawerTitle>
              <DrawerDescription className="text-left text-sm mt-1">
                Edit quantity or choose alternatives
              </DrawerDescription>
            </div>
            <DrawerClose asChild>
              <button className="text-gray-400 hover:text-gray-600 -mt-1">
                <X size={24} />
              </button>
            </DrawerClose>
          </div>
        </DrawerHeader>

        <div className="px-4 py-6 space-y-6 overflow-y-auto max-h-[calc(85vh-120px)]">
          {/* Amount Editor */}
          <div className="space-y-3">
            <Label>Quantity</Label>
            {canAdjustAmount ? (
              <div className="flex items-center gap-4">
                <button
                  onClick={handleDecrease}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 text-pink-500 active:bg-gray-200 transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus size={20} />
                </button>
                <div className="flex-1 text-center bg-gray-50 rounded-xl py-3 px-4">
                  <span className="text-lg">{amount}</span>
                </div>
                <button
                  onClick={handleIncrease}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 text-pink-500 active:bg-gray-200 transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus size={20} />
                </button>
              </div>
            ) : (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
                <span className="text-amber-800">{amount}</span>
                <p className="text-sm text-amber-600 mt-1">
                  This quantity cannot be adjusted numerically
                </p>
              </div>
            )}
            <Button 
              onClick={handleSave} 
              className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl"
            >
              Save Changes
            </Button>
          </div>

          {/* Dependencies Info */}
          {ingredient?.dependencies && ingredient.dependencies.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Info size={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-sm text-blue-900 mb-1">Dependencies</div>
                  <div className="text-sm text-blue-700">
                    Modifying this ingredient may affect:
                    <span className="font-medium ml-1">
                      {ingredient.dependencies.join(", ")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Alternatives */}
          {ingredient?.alternatives && ingredient.alternatives.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Lightbulb size={18} className="text-amber-500" />
                <Label>Alternative Suggestions</Label>
              </div>
              <div className="space-y-2">
                {ingredient.alternatives.map((alt, index) => (
                  <button
                    key={index}
                    onClick={() => handleAlternativeClick(alt)}
                    className="w-full text-left bg-white border border-gray-200 rounded-xl p-4 hover:border-pink-300 hover:bg-pink-50 active:bg-pink-100 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{alt.name}</span>
                      <span className="text-sm text-gray-600">
                        {scaleIngredient(alt.amount, servings)}
                      </span>
                    </div>
                    {alt.adjustments && alt.adjustments.length > 0 && (
                      <div className="space-y-1">
                        {alt.adjustments.map((adj, adjIndex) => (
                          <div
                            key={adjIndex}
                            className="flex items-start gap-2 text-sm"
                          >
                            <div className="w-1 h-1 bg-pink-400 rounded-full mt-1.5 flex-shrink-0"></div>
                            <div className="text-gray-700">
                              <span className="text-pink-600 font-medium">
                                Auto-adjust:
                              </span>{" "}
                              {adj.reason}
                              <span className="text-gray-500 ml-1">
                                ({scaleIngredient(adj.newAmount, servings)})
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}