import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Globe, MapPin, Shield, Users } from "lucide-react";

interface WelcomeScreenProps {
  onComplete: () => void;
}

export function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col h-full bg-primary text-primary-foreground">
      {/* Header */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8">
          <div className="text-4xl">🧭</div>
        </div>
        
        <h1 className="text-3xl mb-4 text-center">safario</h1>
        <p className="text-xl text-center mb-8 opacity-90">
          Your Multilingual Travel Companion
        </p>

        {/* Language Selection */}
        <div className="w-full max-w-sm mb-8">
          <label className="block mb-2 opacity-90">Choose your language:</label>
          <Select defaultValue="en">
            <SelectTrigger className="bg-white text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">🇺🇸 English</SelectItem>
              <SelectItem value="es">🇪🇸 Español</SelectItem>
              <SelectItem value="fr">🇫🇷 Français</SelectItem>
              <SelectItem value="de">🇩🇪 Deutsch</SelectItem>
              <SelectItem value="hi">🇮🇳 हिन्दी</SelectItem>
              <SelectItem value="zh">🇨🇳 中文</SelectItem>
              <SelectItem value="ja">🇯🇵 日本語</SelectItem>
              <SelectItem value="ar">🇸🇦 العربية</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Features Overview */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-8">
          <div className="text-center">
            <Globe className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm opacity-90">Live Translation</p>
          </div>
          <div className="text-center">
            <MapPin className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm opacity-90">Travel Guidance</p>
          </div>
          <div className="text-center">
            <Shield className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm opacity-90">Emergency SOS</p>
          </div>
          <div className="text-center">
            <Users className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm opacity-90">Accessibility</p>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="p-6">
        <Button 
          onClick={onComplete}
          className="w-full bg-white text-primary hover:bg-gray-100 py-4"
          size="lg"
        >
          Get Started
        </Button>
      </div>
    </div>
  );
}