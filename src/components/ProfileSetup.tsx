import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Alert, AlertDescription } from "./ui/alert";
import { useAccessibility } from "./AccessibilityContext";
import { User, Phone, Mail, Eye, Type, Palette, Brain, BookOpen, Zap } from "lucide-react";

interface ProfileSetupProps {
  onComplete: () => void;
}

export function ProfileSetup({ onComplete }: ProfileSetupProps) {
  const { settings, updateSetting } = useAccessibility();
  
  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6">
        <h1 className="text-2xl mb-2">Setup Your Profile</h1>
        <p className="opacity-90">Help us personalize your travel experience</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Enter your full name" />
            </div>
            <div>
              <Label htmlFor="nationality">Nationality</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select your country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">🇺🇸 United States</SelectItem>
                  <SelectItem value="uk">🇬🇧 United Kingdom</SelectItem>
                  <SelectItem value="ca">🇨🇦 Canada</SelectItem>
                  <SelectItem value="de">🇩🇪 Germany</SelectItem>
                  <SelectItem value="fr">🇫🇷 France</SelectItem>
                  <SelectItem value="in">🇮🇳 India</SelectItem>
                  <SelectItem value="jp">🇯🇵 Japan</SelectItem>
                  <SelectItem value="cn">🇨🇳 China</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Contact & Emergency
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="your@email.com" />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
            </div>
            <div>
              <Label htmlFor="emergency">Emergency Contact</Label>
              <Input id="emergency" type="tel" placeholder="Emergency contact number" />
            </div>
          </CardContent>
        </Card>

        {/* Accessibility Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Accessibility Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Brain className="w-4 h-4" />
                  <Label>Dyslexia-Friendly Mode</Label>
                </div>
                <Switch 
                  checked={settings.dyslexiaMode}
                  onCheckedChange={(checked) => updateSetting('dyslexiaMode', checked)}
                />
              </div>
              {settings.dyslexiaMode && (
                <Alert>
                  <BookOpen className="h-4 w-4" />
                  <AlertDescription>
                    Activates specialized fonts and improved text spacing for better readability.
                  </AlertDescription>
                </Alert>
              )}
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4" />
                <Label>Large Text</Label>
              </div>
              <Switch 
                checked={settings.largeText}
                onCheckedChange={(checked) => updateSetting('largeText', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4" />
                <Label>High Contrast</Label>
              </div>
              <Switch 
                checked={settings.highContrast}
                onCheckedChange={(checked) => updateSetting('highContrast', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <Label>Voice Navigation</Label>
              </div>
              <Switch 
                checked={settings.voiceNavigation}
                onCheckedChange={(checked) => updateSetting('voiceNavigation', checked)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <Label>Reduce Motion</Label>
              </div>
              <Switch 
                checked={settings.reducedMotion}
                onCheckedChange={(checked) => updateSetting('reducedMotion', checked)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Button */}
      <div className="p-6">
        <Button onClick={onComplete} className="w-full" size="lg">
          Complete Setup
        </Button>
      </div>
    </div>
  );
}