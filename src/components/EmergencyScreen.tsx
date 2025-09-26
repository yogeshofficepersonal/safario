import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Alert, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { 
  Shield, 
  Phone, 
  MapPin, 
  AlertTriangle, 
  Users, 
  Mic,
  Clock,
  CheckCircle
} from "lucide-react";

export function EmergencyScreen() {
  const [sosActive, setSosActive] = useState(false);
  const [voiceMonitoring, setVoiceMonitoring] = useState(true);
  const [locationSharing, setLocationSharing] = useState(true);

  const handleSOS = () => {
    setSosActive(true);
    // Mock SOS activation
    setTimeout(() => {
      setSosActive(false);
    }, 5000);
  };

  const emergencyContacts = [
    { name: "Local Police", number: "112", type: "police", icon: "🚔" },
    { name: "Medical Emergency", number: "061", type: "medical", icon: "🚑" },
    { name: "Tourist Police", number: "+34 900 300 600", type: "tourist", icon: "👮" },
    { name: "Embassy (US)", number: "+34 91 587 2200", type: "embassy", icon: "🏛️" }
  ];

  const emergencyTips = [
    "Always carry a copy of your passport",
    "Know your hotel address in local language",
    "Keep emergency contacts easily accessible",
    "Trust your instincts in unfamiliar situations"
  ];

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="bg-destructive text-destructive-foreground p-6">
        <h1 className="text-2xl mb-2 flex items-center gap-2">
          <Shield className="w-6 h-6" />
          Emergency Assistance
        </h1>
        <p className="opacity-90">Your safety is our priority</p>
      </div>

      {/* SOS Status */}
      {sosActive && (
        <Alert className="m-4 border-destructive bg-destructive/10">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>SOS Alert Sent! Help is on the way.</span>
            <Badge variant="destructive">Active</Badge>
          </AlertDescription>
        </Alert>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Main SOS Button */}
        <Card className="border-destructive">
          <CardContent className="p-6 text-center">
            <Button
              onClick={handleSOS}
              size="lg"
              className={`w-32 h-32 rounded-full text-xl ${
                sosActive 
                  ? "bg-destructive/80 animate-pulse" 
                  : "bg-destructive hover:bg-destructive/90"
              } shadow-lg`}
              disabled={sosActive}
            >
              {sosActive ? (
                <div className="flex flex-col items-center">
                  <Clock className="w-8 h-8 mb-1" />
                  <span className="text-sm">Sending...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <Shield className="w-8 h-8 mb-1" />
                  <span className="text-sm">SOS</span>
                </div>
              )}
            </Button>
            <p className="mt-4 text-muted-foreground">
              Press and hold for 3 seconds to activate emergency alert
            </p>
          </CardContent>
        </Card>

        {/* Emergency Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Emergency Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mic className="w-4 h-4" />
                <Label>Voice-triggered SOS</Label>
              </div>
              <Switch 
                checked={voiceMonitoring} 
                onCheckedChange={setVoiceMonitoring}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <Label>Auto-location sharing</Label>
              </div>
              <Switch 
                checked={locationSharing} 
                onCheckedChange={setLocationSharing}
              />
            </div>
            {voiceMonitoring && (
              <Alert>
                <Mic className="h-4 w-4" />
                <AlertDescription>
                  Say "Help me safario" to trigger emergency alert
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Emergency Contacts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Emergency Contacts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {emergencyContacts.map((contact, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-3 bg-muted rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{contact.icon}</span>
                  <div>
                    <p>{contact.name}</p>
                    <p className="text-sm text-muted-foreground">{contact.number}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Personal Emergency Contacts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Personal Contacts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">👤</span>
                <div>
                  <p>Sarah Johnson</p>
                  <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              Add Emergency Contact
            </Button>
          </CardContent>
        </Card>

        {/* Safety Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Safety Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {emergencyTips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}