import { useState } from "react";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { ProfileSetup } from "./components/ProfileSetup";
import { Dashboard } from "./components/Dashboard";
import { TranslationScreen } from "./components/TranslationScreen";
import { TravelGuidanceScreen } from "./components/TravelGuidanceScreen";
import { EmergencyScreen } from "./components/EmergencyScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { BottomNavigation } from "./components/BottomNavigation";
import { AccessibilityProvider } from "./components/AccessibilityContext";
import { DyslexiaFloatingButton } from "./components/DyslexiaFloatingButton";
import { LoginScreen } from "./components/LoginScreen";
import { SignupScreen } from "./components/SignupScreen";
import { AuthProvider, useAuth } from "./components/AuthContext";

type Screen = "welcome" | "login" | "signup" | "profile" | "main";

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome");
  const [activeTab, setActiveTab] = useState("home");

  const handleWelcomeComplete = () => {
    setCurrentScreen("login");
  };

  const handleLoginSuccess = () => {
    setCurrentScreen("main");
  };

  const handleSignupComplete = () => {
    setCurrentScreen("main");
  };

  const handleProfileComplete = () => {
    setCurrentScreen("main");
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  // If authenticated, go directly to main app
  if (isAuthenticated && currentScreen !== "main") {
    setCurrentScreen("main");
  }

  return (
    <AccessibilityProvider>
      {currentScreen === "welcome" && (
        <WelcomeScreen onComplete={handleWelcomeComplete} />
      )}
      
      {currentScreen === "login" && (
        <LoginScreen 
          onBack={() => setCurrentScreen("welcome")}
          onSignup={() => setCurrentScreen("signup")}
          onSuccess={handleLoginSuccess}
        />
      )}
      
      {currentScreen === "signup" && (
        <SignupScreen 
          onBack={() => setCurrentScreen("login")}
          onSuccess={handleSignupComplete}
        />
      )}
      
      {currentScreen === "profile" && (
        <ProfileSetup onComplete={handleProfileComplete} />
      )}
      
      {currentScreen === "main" && (
        <div className="h-screen flex flex-col bg-background">
          <DyslexiaFloatingButton />
          <div className="flex-1 overflow-hidden">
            {activeTab === "home" && <Dashboard />}
            {activeTab === "translate" && <TranslationScreen />}
            {activeTab === "travel" && <TravelGuidanceScreen />}
            {activeTab === "sos" && <EmergencyScreen />}
            {activeTab === "settings" && <SettingsScreen />}
          </div>
          
          <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
        </div>
      )}
    </AccessibilityProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}