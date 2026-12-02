import { useState, useMemo, useEffect, useRef } from "react";
import { RecipeHeader } from "./components/RecipeHeader";
import { RecipeIntro } from "./components/RecipeIntro";
import { IngredientsSection } from "./components/IngredientsSection";
import { RecipeSteps } from "./components/RecipeSteps";
import { IngredientEditDrawer } from "./components/IngredientEditDrawer";
import { StepByStepDrawer } from "./components/StepByStepDrawer";
import { ProfilePage } from "./components/ProfilePage";
import { DietPreferencePage, DIET_OPTIONS } from "./components/DietPreferencePage";
import { BottomNav } from "./components/BottomNav";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { RemixControlPanel } from "./components/RemixControlPanel";
import { CustomInputDialog } from "./components/CustomInputDialog";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";

export type Ingredient = {
  id: string;
  name: string;
  amount: string;
  isEdited?: boolean;
  dependencies?: string[];
  alternatives?: Array<{
    name: string;
    amount: string;
    adjustments?: Array<{ ingredientId: string; newAmount: string; reason: string }>;
  }>;
};

// Original recipe data - immutable
const ORIGINAL_INGREDIENTS: Ingredient[] = [
  { 
    id: "butter", 
    name: "butter, melted", 
    amount: "460 g (2 cups)",
    alternatives: [
      { name: "salted butter, melted", amount: "460 g (2 cups)", adjustments: [] },
      { name: "coconut oil, melted", amount: "460 g (2 cups)", adjustments: [] },
      { name: "vegan butter, melted", amount: "460 g (2 cups)", adjustments: [] },
      { name: "olive oil", amount: "360 ml (1½ cups)", adjustments: [] },
    ],
  },
  { 
    id: "brown-sugar", 
    name: "brown sugar, packed", 
    amount: "440 g (2 cups)",
    dependencies: [],
    alternatives: [
      { name: "dark brown sugar, packed", amount: "440 g (2 cups)", adjustments: [] },
      { name: "coconut sugar", amount: "440 g (2 cups)", adjustments: [] },
      { name: "brown erythritol sweetener", amount: "440 g (2 cups)", adjustments: [] },
    ],
  },
  { 
    id: "white-sugar", 
    name: "granulated sugar", 
    amount: "400 g (2 cups)",
    alternatives: [
      { name: "coconut sugar", amount: "400 g (2 cups)", adjustments: [] },
      { name: "caster sugar", amount: "400 g (2 cups)", adjustments: [] },
      { name: "erythritol", amount: "400 g (2 cups)", adjustments: [] },
    ],
  },
  { 
    id: "eggs", 
    name: "large egg", 
    amount: "4",
    alternatives: [
      { name: "flax eggs (4 tbsp flaxseed + 12 tbsp water)", amount: "4", adjustments: [] },
      { name: "chia eggs (4 tbsp chia seeds + 12 tbsp water)", amount: "4", adjustments: [] },
      { name: "applesauce", amount: "240 ml (1 cup)", adjustments: [] },
    ],
  },
  { 
    id: "vanilla", 
    name: "vanilla extract", 
    amount: "1 tablespoon",
    alternatives: [
      { name: "vanilla bean paste", amount: "1 tablespoon", adjustments: [] },
      { name: "vanilla essence", amount: "1 tablespoon", adjustments: [] },
      { name: "almond extract", amount: "1½ teaspoons", adjustments: [] },
    ],
  },
  {
    id: "flour",
    name: "all-purpose flour",
    amount: "625 g (5 cups)",
    dependencies: [],
    alternatives: [
      { name: "bread flour", amount: "625 g (5 cups)", adjustments: [] },
      { name: "whole wheat flour", amount: "550 g (4½ cups)", adjustments: [] },
      { name: "gluten-free flour blend", amount: "625 g (5 cups)", adjustments: [] },
      { name: "almond flour", amount: "480 g (5 cups)", adjustments: [] },
      { name: "rice flour blend (gluten-free)", amount: "625 g (5 cups)", adjustments: [] },
    ],
  },
  { 
    id: "baking-powder", 
    name: "baking powder", 
    amount: "2 teaspoons",
    alternatives: [
      { name: "baking soda", amount: "⅔ teaspoon", adjustments: [] },
    ],
  },
  { 
    id: "chocolate-chips", 
    name: "chocolate chips", 
    amount: "700 g (4 cups)",
    alternatives: [
      { name: "dark chocolate chunks", amount: "700 g (4 cups)", adjustments: [] },
      { name: "milk chocolate chips", amount: "700 g (4 cups)", adjustments: [] },
      { name: "white chocolate chips", amount: "700 g (4 cups)", adjustments: [] },
      { name: "mixed nuts (walnuts, pecans)", amount: "560 g (4 cups)", adjustments: [] },
    ],
  },
];

export default function App() {
  const [servings, setServings] = useState(30);
  const [customizedIngredients, setCustomizedIngredients] = useState<Ingredient[]>(
    ORIGINAL_INGREDIENTS.map(ing => ({ ...ing }))
  );
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [activeTab, setActiveTab] = useState<string>("customized");
  const [selectedRemixes, setSelectedRemixes] = useState<string[]>([]);
  const [customInputMode, setCustomInputMode] = useState<"voice" | "image" | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isStepByStepOpen, setIsStepByStepOpen] = useState(false);
  const [stepByStepInitialStep, setStepByStepInitialStep] = useState(0);
  const [currentPage, setCurrentPage] = useState<"discover" | "community" | "meal-plans" | "profile">("profile");
  const [showDietPreference, setShowDietPreference] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const ingredientsAnchorRef = useRef<HTMLDivElement>(null);

  // Check if there are any customizations
  const hasCustomizations = useMemo(() => {
    return customizedIngredients.some(ing => ing.isEdited);
  }, [customizedIngredients]);

  // Handle scroll to show/hide title in header
  useEffect(() => {
    const handleScroll = () => {
      const containerTop = scrollContainerRef.current?.scrollTop ?? 0;
      setIsScrolled(window.scrollY > 100 || containerTop > 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll, { passive: true });
    }
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, [currentPage, showDietPreference]);

  const handleIngredientClick = (ingredient: Ingredient) => {
    // Only allow editing in customized tab
    if (activeTab === "customized") {
      setSelectedIngredient(ingredient);
    }
  };

  const handleUpdateIngredient = (updatedIngredient: Ingredient) => {
    setCustomizedIngredients((prev) =>
      prev.map((ing) => (ing.id === updatedIngredient.id ? updatedIngredient : ing))
    );
  };

  const handleSelectAlternative = (
    ingredientId: string,
    alternative: Ingredient["alternatives"][0]
  ) => {
    setCustomizedIngredients((prev) => {
      const updated = prev.map((ing) => {
        if (ing.id === ingredientId) {
          return {
            ...ing,
            name: alternative.name,
            amount: alternative.amount,
            isEdited: true,
          };
        }
        return ing;
      });

      // Apply adjustments to dependent ingredients
      if (alternative.adjustments && alternative.adjustments.length > 0) {
        return updated.map((ing) => {
          const adjustment = alternative.adjustments.find((adj) => adj.ingredientId === ing.id);
          if (adjustment) {
            return {
              ...ing,
              amount: adjustment.newAmount,
              isEdited: true,
            };
          }
          return ing;
        });
      }

      return updated;
    });
  };

  const applyRemixChanges = (remixId: string) => {
    const remixAdjustments: Record<string, Array<{ id: string; amount?: string; name?: string }>> = {
      "extra-chocolatey": [
        { id: "chocolate-chips", amount: "510 g (3 cups)" },
      ],
      "less-sweet": [
        { id: "white-sugar", amount: "50 g (¼ cup)" },
        { id: "brown-sugar", amount: "165 g (¾ cup)" },
      ],
      easier: [
        { id: "flour", amount: "320 g (2⅔ cups)", name: "store-bought cookie mix" },
      ],
      nutritious: [
        { id: "flour", amount: "280 g (2⅓ cups)", name: "whole wheat flour" },
        { id: "butter", amount: "170 g (¾ cup)" },
        { id: "chocolate-chips", amount: "170 g (1 cup)", name: "dark chocolate chunks (70% cacao)" },
      ],
    };

    const adjustments = remixAdjustments[remixId];
    if (!adjustments) return;

    setCustomizedIngredients((prev) =>
      prev.map((ing) => {
        const adjustment = adjustments.find((adj) => adj.id === ing.id);
        if (adjustment) {
          return {
            ...ing,
            ...(adjustment.amount && { amount: adjustment.amount }),
            ...(adjustment.name && { name: adjustment.name }),
            isEdited: true,
          };
        }
        return ing;
      })
    );
  };

  const handleRemixSelect = (remixId: string) => {
    if (selectedRemixes.includes(remixId)) {
      // Deselect - reset to original
      setSelectedRemixes(selectedRemixes.filter((id) => id !== remixId));
      setCustomizedIngredients(ORIGINAL_INGREDIENTS.map((ing) => ({ ...ing })));
      
      // Reapply other selected remixes
      selectedRemixes
        .filter((id) => id !== remixId)
        .forEach((id) => applyRemixChanges(id));
      
      toast.success("Remix removed");
    } else {
      // Select - apply changes
      setSelectedRemixes([...selectedRemixes, remixId]);
      applyRemixChanges(remixId);
      toast.success("Remix applied! Check the ingredients.");
    }
  };

  const handleCustomInput = (input: string, keywords: string[]) => {
    // Mock implementation - in real app, this would use AI/NLP
    toast.success(`Custom remix applied with keywords: ${keywords.join(", ")}`);
    
    // Apply changes based on keywords
    keywords.forEach((keyword) => {
      if (keyword === "spicy") applyRemixChanges("spicy");
      if (keyword === "healthy" || keyword === "nutritious") applyRemixChanges("nutritious");
      if (keyword === "sweet") applyRemixChanges("less-sweet");
    });
    
    // Close the drawer
    setCustomInputMode(null);
  };

  const handleDietPreferenceClick = () => {
    setShowDietPreference(true);
  };

  const handleBackFromDietPreference = () => {
    setShowDietPreference(false);
  };

  const handleDietPreferenceApply = () => {
    // Load saved diet preferences from localStorage
    const savedPreferences = localStorage.getItem('dietPreferences');
    
    if (!savedPreferences) {
      toast.error("No diet preferences found. Please set your preferences first.");
      return;
    }
    
    const preferenceIds: string[] = JSON.parse(savedPreferences);
    
    if (preferenceIds.length === 0) {
      toast.error("No diet preferences selected.");
      return;
    }
    
    let appliedCount = 0;
    
    // Apply ingredient replacements based on saved preferences
    preferenceIds.forEach(prefId => {
      // Find the diet option
      const dietOption = DIET_OPTIONS.find(opt => opt.id === prefId);
      
      if (dietOption && dietOption.replacements) {
        // Apply each replacement
        dietOption.replacements.forEach(replacement => {
          const normalizedFrom = replacement.from
            .toLowerCase()
            .replace(/^wheat\s+/, "")
            .replace(/s$/, "");
          const normalizedTo = replacement.to
            .toLowerCase()
            .replace(/s$/, "");

          // Find ingredients that match the "from" value (supporting singular/plural and flour variants)
          const matchingIngredients = ORIGINAL_INGREDIENTS.filter(ing =>
            ing.name.toLowerCase().includes(normalizedFrom)
          );

          matchingIngredients.forEach(ingredient => {
            // Find the alternative that matches our replacement
            const alternative = ingredient.alternatives?.find(alt =>
              alt.name.toLowerCase().includes(normalizedTo)
            );

            if (alternative) {
              handleSelectAlternative(ingredient.id, alternative);
              appliedCount++;
            }
          });
        });
      }
    });
    
    const preferencesText = preferenceIds.map(id => {
      const option = DIET_OPTIONS.find(opt => opt.id === id);
      return option?.label;
    }).filter(Boolean).join(", ");
    
    if (appliedCount > 0) {
      setActiveTab("customized");
      toast.success(`Applied your diet preferences: ${preferencesText}`);
    } else {
      toast.info(`No matching ingredients found for: ${preferencesText}`);
    }
  };

  const handleStepClick = (stepIndex: number) => {
    setStepByStepInitialStep(stepIndex);
    setIsStepByStepOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-white sm:shadow-xl flex flex-col relative">
      <Toaster position="top-center" />
      
      {showDietPreference ? (
        <DietPreferencePage onBack={handleBackFromDietPreference} />
      ) : currentPage === "profile" ? (
        <ProfilePage onDietPreferenceClick={handleDietPreferenceClick} />
      ) : (
        <>
          <RecipeHeader isScrolled={isScrolled} />
          
          <div ref={scrollContainerRef} className="flex-1 overflow-y-auto pb-20">
        <div className="space-y-0">
          <RecipeIntro />
          
          <RemixControlPanel
            onRemixSelect={handleRemixSelect}
            onVoiceInput={() => setCustomInputMode("voice")}
            onImageInput={() => setCustomInputMode("image")}
            onDietPreferenceApply={handleDietPreferenceApply}
            onDietPreferenceEdit={handleDietPreferenceClick}
            selectedRemixes={selectedRemixes}
          />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div ref={ingredientsAnchorRef}>
            <TabsList className="w-[calc(100%-2rem)] bg-gray-100 p-1 mx-4 my-4 rounded-xl">
            <TabsTrigger 
              value="original" 
              className="flex-1 data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm rounded-lg py-2.5 text-gray-600 transition-all"
            >
              Original Recipe
            </TabsTrigger>
            <TabsTrigger 
              value="customized" 
              className="flex-1 data-[state=active]:bg-white data-[state=active]:text-pink-600 data-[state=active]:shadow-sm rounded-lg py-2.5 text-gray-600 transition-all relative"
            >
              My Version
              {hasCustomizations && (
                <span className="ml-1.5 inline-flex items-center justify-center w-2 h-2 bg-pink-500 rounded-full"></span>
              )}
            </TabsTrigger>
          </TabsList>
          </div>

          <TabsContent value="original" className="mt-0 space-y-0">
            <IngredientsSection
              servings={servings}
              onServingsChange={setServings}
              ingredients={ORIGINAL_INGREDIENTS}
              onIngredientClick={() => {}} // No editing in original view
              isReadOnly={true}
            />
            <RecipeSteps 
              ingredients={ORIGINAL_INGREDIENTS}
              isCustomized={false}
              showButton={false}
              onOpenStepByStep={() => setIsStepByStepOpen(true)}
              onStepClick={handleStepClick}
            />
          </TabsContent>

          <TabsContent value="customized" className="mt-0 space-y-0">
            <IngredientsSection
              servings={servings}
              onServingsChange={setServings}
              ingredients={customizedIngredients}
              onIngredientClick={handleIngredientClick}
              isReadOnly={false}
            />
            <RecipeSteps 
              ingredients={customizedIngredients}
              isCustomized={true}
              showButton={true}
              onOpenStepByStep={() => setIsStepByStepOpen(true)}
              onStepClick={handleStepClick}
            />
          </TabsContent>
        </Tabs>
        </div>
      </div>
        </>
      )}

      <IngredientEditDrawer
        ingredient={selectedIngredient}
        servings={servings}
        onClose={() => setSelectedIngredient(null)}
        onUpdate={handleUpdateIngredient}
        onSelectAlternative={handleSelectAlternative}
      />

      <CustomInputDialog
        isOpen={customInputMode !== null}
        onClose={() => setCustomInputMode(null)}
        mode={customInputMode}
        onSubmit={handleCustomInput}
      />

      <StepByStepDrawer
        isOpen={isStepByStepOpen}
        onClose={() => setIsStepByStepOpen(false)}
        ingredients={activeTab === "customized" ? customizedIngredients : ORIGINAL_INGREDIENTS}
        initialStep={stepByStepInitialStep}
        onShowIngredients={() => {
          setIsStepByStepOpen(false);
          setTimeout(() => {
            ingredientsAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 150);
        }}
      />

      {/* Floating Start Cooking Button - only show on discover page */}
      {!showDietPreference && currentPage === "discover" && (
        <div className="fixed bottom-24 left-0 right-0 max-w-[430px] mx-auto px-4 flex justify-end pointer-events-none z-40">
          <button
            onClick={() => {
              setStepByStepInitialStep(0);
              setIsStepByStepOpen(true);
            }}
            className="pointer-events-auto bg-gradient-to-r from-pink-500 to-pink-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 active:scale-95 transition-transform"
            style={{ fontSize: '16px', fontWeight: '600' }}
          >
            Start Cooking
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="ml-1">
              <path d="M4 2l8 6-8 6V2z" />
            </svg>
          </button>
        </div>
      )}

      <BottomNav activePage={currentPage} onNavigate={setCurrentPage} />
    </div>
  );
}