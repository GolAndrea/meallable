import { Ingredient } from "../App";
import { ChevronRight } from "lucide-react";

type RecipeStep = {
  step: number;
  text: string;
  ingredientRefs?: Array<{
    id: string;
    placeholder: string;
  }>;
};

const RECIPE_STEPS: RecipeStep[] = [
  {
    step: 1,
    text: "Preheat oven to 375°F (190°C).",
    ingredientRefs: [],
  },
  {
    step: 2,
    text: "In a large bowl, whisk together the {brown-sugar}, {white-sugar}, and melted {butter}, until evenly combined and light in color.",
    ingredientRefs: [
      { id: "brown-sugar", placeholder: "{brown-sugar}" },
      { id: "white-sugar", placeholder: "{white-sugar}" },
      { id: "butter", placeholder: "{butter}" },
    ],
  },
  {
    step: 3,
    text: "Add in the {eggs} and {vanilla}, mixing until smooth.",
    ingredientRefs: [
      { id: "eggs", placeholder: "{eggs}" },
      { id: "vanilla", placeholder: "{vanilla}" },
    ],
  },
  {
    step: 4,
    text: "Add the {flour} and {baking-powder}, folding the mixture until it forms a smooth dough.",
    ingredientRefs: [
      { id: "flour", placeholder: "{flour}" },
      { id: "baking-powder", placeholder: "{baking-powder}" },
    ],
  },
  {
    step: 5,
    text: "Fold in the {chocolate-chips} until evenly combined.",
    ingredientRefs: [
      { id: "chocolate-chips", placeholder: "{chocolate-chips}" },
    ],
  },
  {
    step: 6,
    text: "Using an ice cream scoop, scoop 6 balls of dough onto a baking tray lined with parchment paper.",
    ingredientRefs: [],
  },
  {
    step: 7,
    text: "Bake for 12 minutes, then serve!",
    ingredientRefs: [],
  },
  {
    step: 8,
    text: "To save cookie dough for later use, scoop the dough into balls and place them side-by-side on a baking tray lined with parchment paper.",
    ingredientRefs: [],
  },
  {
    step: 9,
    text: "Wrap the tray with cling wrap, then freeze for up to one month.",
    ingredientRefs: [],
  },
  {
    step: 10,
    text: "To bake the frozen dough balls, remove desired number from the tray and bake in a preheated oven for 15 minutes at 375°F (190°C).",
    ingredientRefs: [],
  },
  {
    step: 11,
    text: "Enjoy!",
    ingredientRefs: [],
  },
];

type RecipeStepsProps = {
  ingredients: Ingredient[];
  isCustomized?: boolean;
  showButton?: boolean;
  onOpenStepByStep?: () => void;
  onStepClick?: (stepIndex: number) => void;
};

export function RecipeSteps({ ingredients, isCustomized = false, showButton = false, onOpenStepByStep, onStepClick }: RecipeStepsProps) {
  // Create a map of ingredient IDs to their names
  const ingredientMap = new Map(
    ingredients.map((ing) => [ing.id, { name: ing.name, isEdited: ing.isEdited }])
  );

  const renderStepText = (step: RecipeStep) => {
    if (!step.ingredientRefs || step.ingredientRefs.length === 0) {
      return <span>{step.text}</span>;
    }

    const parts: Array<{ text: string; ingredientId?: string; isEdited?: boolean }> = [];
    
    // Sort refs by their position in the text to process them in order
    const sortedRefs = step.ingredientRefs
      .map((ref) => ({
        ...ref,
        index: step.text.indexOf(ref.placeholder),
      }))
      .filter((ref) => ref.index !== -1)
      .sort((a, b) => a.index - b.index);

    let lastIndex = 0;

    sortedRefs.forEach((ref) => {
      // Add text before the ingredient reference
      if (ref.index > lastIndex) {
        parts.push({ text: step.text.substring(lastIndex, ref.index) });
      }

      // Add the ingredient reference
      const ingredient = ingredientMap.get(ref.id);
      if (ingredient) {
        parts.push({
          text: ingredient.name,
          ingredientId: ref.id,
          isEdited: isCustomized && ingredient.isEdited,
        });
      } else {
        parts.push({ text: ref.placeholder });
      }

      lastIndex = ref.index + ref.placeholder.length;
    });

    // Add remaining text
    if (lastIndex < step.text.length) {
      parts.push({ text: step.text.substring(lastIndex) });
    }

    return (
      <>
        {parts.map((part, index) => {
          if (part.isEdited) {
            return (
              <span key={index} className="text-pink-600 font-medium">
                {part.text}
              </span>
            );
          }
          return <span key={index}>{part.text}</span>;
        })}
      </>
    );
  };

  return (
    <div style={{ backgroundColor: '#F4F4F4' }} className="pt-6 pb-20">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-300">
        <h2 className="text-lg font-bold">Preparation</h2>
        <div className="flex items-center gap-6 mt-3 text-sm">
          <div>
            <div className="text-gray-500 font-bold">Total Time</div>
            <div className="font-medium">30 min</div>
          </div>
          <div>
            <div className="text-gray-500 font-bold">Prep Time</div>
            <div className="font-medium">15 min</div>
          </div>
          <div>
            <div className="text-gray-500 font-bold">Bake Time</div>
            <div className="font-medium">12 min</div>
          </div>
        </div>
      </div>

      {/* Step-by-step mode button */}
      <div className="px-4 py-4 border-b border-gray-300">
        <button 
          onClick={onOpenStepByStep}
          className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white py-3 rounded-full flex items-center justify-center gap-2 active:opacity-90 transition-opacity shadow-md"
        >
          Step-by-step mode
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M6 4l4 4-4 4V4z" />
          </svg>
        </button>
      </div>

      {/* Steps List */}
      <div className="px-4 py-4 space-y-3">
        {RECIPE_STEPS.map((step, index) => (
          <button
            key={step.step}
            onClick={() => onStepClick?.(index)}
            className="w-full bg-white rounded-lg p-4 flex gap-3 items-start active:bg-gray-50 transition-colors"
          >
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center text-sm font-medium">
              {step.step}
            </div>
            <div className="flex-1 pt-0.5 text-gray-700 leading-relaxed text-left">
              {renderStepText(step)}
            </div>
            <ChevronRight className="flex-shrink-0 text-gray-400 mt-0.5" size={20} />
          </button>
        ))}
      </div>

      {/* Create My Recipe Button - Only show in My Version tab */}
      {showButton && (
        <div className="px-4 py-4">
        </div>
      )}
    </div>
  );
}