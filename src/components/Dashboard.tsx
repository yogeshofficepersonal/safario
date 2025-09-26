import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Globe, 
  MapPin, 
  Shield, 
  Bell, 
  Sun, 
  AlertTriangle,
  Navigation,
  Clock
} from "lucide-react";

export function Dashboard() {
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const currentDate = new Date().toLocaleDateString([], { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl">Good morning, Traveler!</h1>
            <p className="opacity-90">Barcelona, Spain 🇪🇸</p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">{currentDate}</p>
            <p className="text-lg">{currentTime}</p>
          </div>
        </div>
        
        {/* Language Status */}
        <div className="flex items-center gap-2 bg-white/10 rounded-lg p-3">
          <Globe className="w-5 h-5" />
          <span>English → Spanish</span>
          <Badge variant="secondary" className="ml-auto bg-secondary">Active</Badge>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-6">
        <h2 className="mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-4 text-center">
              <Globe className="w-8 h-8 mx-auto mb-2" />
              <p>Translate</p>
            </CardContent>
          </Card>
          
          <Card className="bg-secondary text-secondary-foreground">
            <CardContent className="p-4 text-center">
              <MapPin className="w-8 h-8 mx-auto mb-2" />
              <p>Itinerary</p>
            </CardContent>
          </Card>
          
          <Card className="bg-muted">
            <CardContent className="p-4 text-center">
              <Navigation className="w-8 h-8 mx-auto mb-2" />
              <p>Navigate</p>
            </CardContent>
          </Card>
          
          <Card className="bg-muted">
            <CardContent className="p-4 text-center">
              <Clock className="w-8 h-8 mx-auto mb-2" />
              <p>Schedule</p>
            </CardContent>
          </Card>
        </div>

        {/* Current Status */}
        <div className="space-y-4">
          <h3>Current Status</h3>
          
          {/* Weather */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Sun className="w-6 h-6 text-yellow-500" />
                  <div>
                    <p>Sunny, 24°C</p>
                    <p className="text-sm text-muted-foreground">Perfect for sightseeing</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl">☀️</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Safety Alert */}
          <Card className="border-accent bg-accent/10">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-accent" />
                <div>
                  <p>Safety Notice</p>
                  <p className="text-sm text-muted-foreground">
                    Avoid Las Ramblas area after 10 PM due to pickpocketing reports
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Activity */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-primary" />
                  <div>
                    <p>Next: Sagrada Familia</p>
                    <p className="text-sm text-muted-foreground">
                      15 min walk • Opens at 9:00 AM
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Navigate
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Emergency Button - Floating */}
      <div className="fixed bottom-20 right-6">
        <Button 
          size="lg" 
          className="w-16 h-16 rounded-full bg-destructive hover:bg-destructive/90 shadow-lg"
        >
          <Shield className="w-8 h-8" />
        </Button>
      </div>
    </div>
  );
}