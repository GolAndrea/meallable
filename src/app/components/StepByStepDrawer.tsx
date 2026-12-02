import { useState, useRef, useEffect } from "react";
import { X, List } from "lucide-react";
import { Drawer, DrawerContent, DrawerTitle, DrawerDescription } from "./ui/drawer";
import { Ingredient } from "../App";
import { ImageWithFallback } from "./figma/ImageWithFallback";

type RecipeStep = {
  step: number;
  text: string;
  imageUrl?: string;
  videoUrl?: string;
  ingredientRefs?: Array<{
    id: string;
    placeholder: string;
  }>;
};

const STEP_IMAGES = [
  "https://images.unsplash.com/photo-1676813904943-c67e000fb0d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  "https://images.unsplash.com/photo-1758874960608-f0d7f38d9846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  "https://images.unsplash.com/photo-1758874960608-f0d7f38d9846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  "https://images.unsplash.com/photo-1758874960608-f0d7f38d9846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  "https://images.unsplash.com/photo-1758874960608-f0d7f38d9846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  "https://images.unsplash.com/photo-1743623173733-d83928a33c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  "https://images.unsplash.com/photo-1760447528817-196389176e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  "https://images.unsplash.com/photo-1760447528817-196389176e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  "https://images.unsplash.com/photo-1760447528817-196389176e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
];

const RECIPE_STEPS: RecipeStep[] = [
  {
    step: 1,
    text: "Preheat oven to 375°F (190°C).",
    imageUrl: STEP_IMAGES[0],
    ingredientRefs: [],
  },
  {
    step: 2,
    text: "In a large bowl, whisk together the {brown-sugar}, {white-sugar}, and melted {butter}, until evenly combined and light in color.",
    videoUrl: "https://github.com/t0ngt0ng/malleableUI/raw/refs/heads/main/2.MP4",
    ingredientRefs: [
      { id: "brown-sugar", placeholder: "{brown-sugar}" },
      { id: "white-sugar", placeholder: "{white-sugar}" },
      { id: "butter", placeholder: "{butter}" },
    ],
  },
  {
    step: 3,
    text: "Add in the {eggs} and {vanilla}, mixing until smooth.",
    videoUrl: "https://github.com/t0ngt0ng/malleableUI/raw/refs/heads/main/3.MP4",
    ingredientRefs: [
      { id: "eggs", placeholder: "{eggs}" },
      { id: "vanilla", placeholder: "{vanilla}" },
    ],
  },
  {
    step: 4,
    text: "Add the {flour} and {baking-powder}, folding the mixture until it forms a smooth dough.",
    videoUrl: "https://github.com/t0ngt0ng/malleableUI/raw/refs/heads/main/4.MP4",
    ingredientRefs: [
      { id: "flour", placeholder: "{flour}" },
      { id: "baking-powder", placeholder: "{baking-powder}" },
    ],
  },
  {
    step: 5,
    text: "Fold in the {chocolate-chips} until evenly combined.",
    videoUrl: "https://github.com/t0ngt0ng/malleableUI/raw/refs/heads/main/5.MP4",
    ingredientRefs: [
      { id: "chocolate-chips", placeholder: "{chocolate-chips}" },
    ],
  },
  {
    step: 6,
    text: "Using an ice cream scoop, scoop 6 balls of dough onto a baking tray lined with parchment paper.",
    videoUrl: "https://github.com/t0ngt0ng/malleableUI/raw/refs/heads/main/6.MP4",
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
    videoUrl: "https://github.com/t0ngt0ng/malleableUI/raw/refs/heads/main/8.MP4",
    ingredientRefs: [],
  },
  {
    step: 9,
    text: "Wrap the tray with cling wrap, then freeze for up to one month.",
    videoUrl: "https://github.com/t0ngt0ng/malleableUI/raw/refs/heads/main/9.MP4",
    ingredientRefs: [],
  },
  {
    step: 10,
    text: "To bake the frozen dough balls, remove desired number from the tray and bake in a preheated oven for 15 minutes at 375°F (190°C).",
    videoUrl: "https://github.com/t0ngt0ng/malleableUI/raw/refs/heads/main/10.MP4",
    ingredientRefs: [],
  },
  {
    step: 11,
    text: "Enjoy!",
    videoUrl: "https://github.com/t0ngt0ng/malleableUI/raw/refs/heads/main/11.MP4",
    ingredientRefs: [],
  },
];

type StepByStepDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  ingredients: Ingredient[];
  onShowIngredients?: () => void;
  initialStep?: number;
};

export function StepByStepDrawer({ isOpen, onClose, ingredients, onShowIngredients, initialStep }: StepByStepDrawerProps) {
  const [currentStep, setCurrentStep] = useState(initialStep || 0);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset to first step when drawer opens
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(initialStep || 0);
    }
  }, [isOpen, initialStep]);

  // Create a map of ingredient IDs to their names
  const ingredientMap = new Map(
    ingredients.map((ing) => [ing.id, { name: ing.name, isEdited: ing.isEdited }])
  );

  const renderStepText = (step: RecipeStep) => {
    if (!step.ingredientRefs || step.ingredientRefs.length === 0) {
      return <span>{step.text}</span>;
    }

    const parts: Array<{ text: string; ingredientId?: string; isEdited?: boolean }> = [];
    
    const sortedRefs = step.ingredientRefs
      .map((ref) => ({
        ...ref,
        index: step.text.indexOf(ref.placeholder),
      }))
      .filter((ref) => ref.index !== -1)
      .sort((a, b) => a.index - b.index);

    let lastIndex = 0;

    sortedRefs.forEach((ref) => {
      if (ref.index > lastIndex) {
        parts.push({ text: step.text.substring(lastIndex, ref.index) });
      }

      const ingredient = ingredientMap.get(ref.id);
      if (ingredient) {
        parts.push({
          text: ingredient.name,
          ingredientId: ref.id,
          isEdited: ingredient.isEdited,
        });
      } else {
        parts.push({ text: ref.placeholder });
      }

      lastIndex = ref.index + ref.placeholder.length;
    });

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

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 75) {
      // Swiped left - go to next step
      handleNextStep();
    }

    if (touchEndX.current - touchStartX.current > 75) {
      // Swiped right - go to previous step
      handlePreviousStep();
    }
  };

  const handleNextStep = () => {
    if (currentStep < RECIPE_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = RECIPE_STEPS[currentStep];

  // Safety check
  if (!currentStepData) {
    return null;
  }

  return (
    <Drawer open={isOpen} onOpenChange={onClose}>
      <DrawerContent className="!h-[100dvh] !max-h-[100dvh] !mt-0 !rounded-none">
        {/* Accessibility components - visually hidden */}
        <DrawerTitle className="sr-only">
          Step-by-step cooking mode - Step {currentStep + 1} of {RECIPE_STEPS.length}
        </DrawerTitle>
        <DrawerDescription className="sr-only">
          Follow along with detailed cooking instructions. Swipe left or right to navigate between steps.
        </DrawerDescription>
        
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200 flex-shrink-0">
          <button onClick={onClose} className="p-1" aria-label="Close step-by-step mode">
            <X size={24} className="text-gray-700" />
          </button>
          <div className="text-center">
            <span className="text-sm text-gray-500">Step {currentStep + 1} of {RECIPE_STEPS.length}</span>
          </div>
          <button onClick={onShowIngredients} className="flex items-center gap-1 text-pink-600">
            <List size={20} />
            <span className="text-sm">Ingredients</span>
          </button>
        </div>

        {/* Step Content */}
        <div 
          ref={containerRef}
          className="flex-1 flex flex-col overflow-hidden relative"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Image or Video */}
          {(currentStepData.videoUrl || currentStepData.imageUrl) && (
            <div className="flex-1 bg-gray-100 relative overflow-hidden">
              {currentStepData.videoUrl ? (
                <video
                  key={currentStepData.videoUrl}
                  src={currentStepData.videoUrl}
                  poster={currentStepData.imageUrl || STEP_IMAGES[Math.min(currentStep, STEP_IMAGES.length - 1)]}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageWithFallback
                  src={currentStepData.imageUrl}
                  alt={`Step ${currentStepData.step}`}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          )}

          {/* Bottom Section */}
          <div className={`bg-white px-6 py-6 flex flex-col ${(currentStepData.videoUrl || currentStepData.imageUrl) ? 'flex-shrink-0' : 'flex-1 justify-between'}`}>
            <div>
              {/* Step number badge */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-pink-500 text-white flex items-center justify-center font-medium">
                  {currentStepData.step}
                </div>
                <h3 className="text-lg">Step {currentStepData.step}</h3>
              </div>

              {/* Step description */}
              <p className="text-gray-700 leading-relaxed mb-6">
                {renderStepText(currentStepData)}
              </p>
            </div>

            {/* Progress dots */}
            <div className="flex justify-center items-center gap-2 relative z-10">
              {RECIPE_STEPS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentStep
                      ? "w-8 bg-pink-500"
                      : "w-2 bg-gray-300"
                  }`}
                  aria-label={`Go to step ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Click zones for navigation - overlay on entire drawer */}
          <div className="absolute inset-0 flex pointer-events-none">
            {/* Left click zone - previous step */}
            <button
              onClick={handlePreviousStep}
              className="flex-1 pointer-events-auto active:bg-black/5 transition-colors"
              aria-label="Previous step"
              disabled={currentStep === 0}
              style={{ opacity: currentStep === 0 ? 0 : 1 }}
            />
            {/* Right click zone - next step */}
            <button
              onClick={handleNextStep}
              className="flex-1 pointer-events-auto active:bg-black/5 transition-colors"
              aria-label="Next step"
              disabled={currentStep === RECIPE_STEPS.length - 1}
              style={{ opacity: currentStep === RECIPE_STEPS.length - 1 ? 0 : 1 }}
            />
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}