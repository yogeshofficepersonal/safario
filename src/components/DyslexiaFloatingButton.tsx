import { Button } from "./ui/button";
import { Brain } from "lucide-react";
import { useAccessibility } from "./AccessibilityContext";

export function DyslexiaFloatingButton() {
  const { settings, toggleDyslexiaMode } = useAccessibility();

  return (
    <div className="fixed top-4 right-4 z-50">
      <Button
        onClick={toggleDyslexiaMode}
        variant={settings.dyslexiaMode ? "default" : "outline"}
        size="sm"
        className={`rounded-full w-12 h-12 shadow-lg ${
          settings.dyslexiaMode 
            ? "bg-accent hover:bg-accent/90" 
            : "bg-white hover:bg-gray-50"
        }`}
        title={settings.dyslexiaMode ? "Disable Dyslexia Mode" : "Enable Dyslexia Mode"}
      >
        <Brain className={`w-5 h-5 ${
          settings.dyslexiaMode ? "text-accent-foreground" : "text-accent"
        }`} />
      </Button>
    </div>
  );
}