import { useState, useEffect } from "react";
import { X, Mic, Camera, Sparkles } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "./ui/drawer";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";

type CustomInputDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  mode: "voice" | "image" | null;
  onSubmit: (input: string, keywords: string[]) => void;
};

export function CustomInputDialog({
  isOpen,
  onClose,
  mode,
  onSubmit,
}: CustomInputDialogProps) {
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [extractedKeywords, setExtractedKeywords] = useState<string[]>([]);

  // Reset state when drawer closes
  useEffect(() => {
    if (!isOpen) {
      setInput("");
      setIsRecording(false);
      setExtractedKeywords([]);
    }
  }, [isOpen]);

  const handleRecord = () => {
    setIsRecording(true);
    // Mock voice recording - in real implementation, use Web Speech API
    setTimeout(() => {
      const mockInput = "I have brown butter and sea salt. Make it extra chewy and less sweet.";
      setInput(mockInput);
      extractKeywords(mockInput);
      setIsRecording(false);
    }, 2000);
  };

  const handleImageUpload = () => {
    // Mock image upload and OCR - in real implementation, use image recognition API
    const mockInput = "Detected ingredients: dark chocolate, brown butter, sea salt, vanilla extract";
    setInput(mockInput);
    extractKeywords(mockInput);
  };

  const extractKeywords = (text: string) => {
    // Simple keyword extraction - in real implementation, use NLP
    const commonWords = [
      "chewy",
      "crispy",
      "gooey",
      "fudgy",
      "soft",
      "crunchy",
      "sweet",
      "chocolatey",
      "easier",
      "nutritious",
      "healthy",
      "quick",
      "vegan",
      "gluten-free",
    ];

    const ingredients = [
      "chocolate",
      "butter",
      "vanilla",
      "caramel",
      "nuts",
      "flour",
      "sugar",
      "salt",
      "cinnamon",
      "espresso",
      "peanut",
      "almond",
    ];

    const words = text.toLowerCase().split(/\s+/);
    const keywords: string[] = [];

    words.forEach((word) => {
      const cleanWord = word.replace(/[.,!?]/g, "");
      if (commonWords.includes(cleanWord) || ingredients.includes(cleanWord)) {
        if (!keywords.includes(cleanWord)) {
          keywords.push(cleanWord);
        }
      }
    });

    setExtractedKeywords(keywords);
  };

  const handleSubmit = () => {
    if (input && extractedKeywords.length > 0) {
      // Submit the data
      onSubmit(input, extractedKeywords);
      
      // Reset state
      setInput("");
      setIsRecording(false);
      setExtractedKeywords([]);
    }
  };

  const handleTextChange = (value: string) => {
    setInput(value);
    if (value.length > 10) {
      extractKeywords(value);
    } else {
      setExtractedKeywords([]);
    }
  };

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent className="max-w-md mx-auto">
        <DrawerHeader>
          <DrawerTitle className="flex items-center gap-2">
            {mode === "voice" ? (
              <>
                <Mic size={24} className="text-purple-600" />
                Voice Input
              </>
            ) : (
              <>
                <Camera size={24} className="text-blue-600" />
                Image Input
              </>
            )}
          </DrawerTitle>
          <DrawerDescription>
            {mode === "voice"
              ? "Tell us what ingredients you have and how you'd like to modify the recipe"
              : "Upload a photo of your available ingredients"}
          </DrawerDescription>
        </DrawerHeader>

        <div className="space-y-4 px-4 pb-6">
          {mode === "voice" && (
            <div className="space-y-3">
              <Button
                onClick={handleRecord}
                disabled={isRecording}
                className={`w-full h-20 text-lg ${
                  isRecording
                    ? "bg-red-500 hover:bg-red-600 animate-pulse"
                    : "bg-purple-500 hover:bg-purple-600"
                }`}
              >
                <Mic size={24} className="mr-2" />
                {isRecording ? "Recording..." : "Start Recording"}
              </Button>

              <div className="text-center text-sm text-gray-500">or type manually</div>

              <Textarea
                value={input}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder="e.g., I have brown butter and sea salt. Make it extra chewy and less sweet."
                rows={4}
                className="resize-none"
              />
            </div>
          )}

          {mode === "image" && (
            <div className="space-y-3">
              <div
                className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                onClick={handleImageUpload}
              >
                <Camera size={48} className="mx-auto mb-3 text-gray-400" />
                <p className="text-sm text-gray-600">
                  Tap to upload or take a photo
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  (Mock: will simulate ingredient detection)
                </p>
              </div>

              {input && (
                <Textarea
                  value={input}
                  onChange={(e) => handleTextChange(e.target.value)}
                  placeholder="Detected ingredients will appear here"
                  rows={3}
                  className="resize-none"
                />
              )}
            </div>
          )}

          {/* Extracted Keywords */}
          {extractedKeywords.length > 0 && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={16} className="text-purple-600" />
                <span className="text-sm text-purple-900">Extracted Keywords</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {extractedKeywords.map((keyword, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-purple-200 text-purple-900 hover:bg-purple-300"
                  >
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button 
              variant="outline" 
              onClick={() => onClose()} 
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!input || extractedKeywords.length === 0}
              className="flex-1 bg-pink-500 hover:bg-pink-600"
            >
              Apply Changes
            </Button>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}