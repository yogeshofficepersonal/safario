import { createContext, useContext, useState, ReactNode } from "react";

interface AccessibilitySettings {
  dyslexiaMode: boolean;
  largeText: boolean;
  highContrast: boolean;
  voiceNavigation: boolean;
  reducedMotion: boolean;
}

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateSetting: (key: keyof AccessibilitySettings, value: boolean) => void;
  toggleDyslexiaMode: () => void;
}

const defaultSettings: AccessibilitySettings = {
  dyslexiaMode: false,
  largeText: false,
  highContrast: false,
  voiceNavigation: false,
  reducedMotion: false,
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(defaultSettings);

  const updateSetting = (key: keyof AccessibilitySettings, value: boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    
    // Apply/remove dyslexia class to document
    if (key === 'dyslexiaMode') {
      if (value) {
        document.documentElement.classList.add('dyslexia');
      } else {
        document.documentElement.classList.remove('dyslexia');
      }
    }
    
    // Apply/remove high contrast class
    if (key === 'highContrast') {
      if (value) {
        document.documentElement.classList.add('high-contrast');
      } else {
        document.documentElement.classList.remove('high-contrast');
      }
    }
    
    // Apply reduced motion preference
    if (key === 'reducedMotion') {
      if (value) {
        document.documentElement.style.setProperty('--animation-duration', '0s');
      } else {
        document.documentElement.style.removeProperty('--animation-duration');
      }
    }
  };

  const toggleDyslexiaMode = () => {
    updateSetting('dyslexiaMode', !settings.dyslexiaMode);
  };

  return (
    <AccessibilityContext.Provider value={{ settings, updateSetting, toggleDyslexiaMode }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}