import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  MapPin, 
  Clock, 
  Star, 
  Navigation, 
  AlertTriangle,
  Camera,
  Calendar,
  DollarSign,
  Users
} from "lucide-react";

export function TravelGuidanceScreen() {
  const [selectedAttraction, setSelectedAttraction] = useState(null);

  const currentLocation = {
    name: "Park Güell",
    coordinates: "41.4145, 2.1527",
    status: "safe"
  };

  const itinerary = [
    {
      time: "9:00 AM",
      location: "Sagrada Família",
      duration: "2 hours",
      status: "upcoming",
      distance: "1.2 km",
      rating: 4.8,
      price: "€26",
      tips: "Book skip-the-line tickets"
    },
    {
      time: "12:00 PM",
      location: "Park Güell",
      duration: "1.5 hours",
      status: "current",
      distance: "Current location",
      rating: 4.6,
      price: "€10",
      tips: "Best photos at the mosaic bench"
    },
    {
      time: "3:00 PM",
      location: "Casa Batlló",
      duration: "1 hour",
      status: "pending",
      distance: "2.8 km",
      rating: 4.7,
      price: "€35",
      tips: "Audio guide included"
    }
  ];

  const nearbyAttractions = [
    {
      name: "Casa Vicens",
      distance: "0.8 km",
      rating: 4.4,
      category: "Architecture",
      openUntil: "8:00 PM",
      price: "€18"
    },
    {
      name: "Carmel Bunkers",
      distance: "1.5 km",
      rating: 4.5,
      category: "Viewpoint",
      openUntil: "Sunset",
      price: "Free"
    },
    {
      name: "Gracia Neighborhood",
      distance: "1.0 km",
      rating: 4.3,
      category: "Cultural",
      openUntil: "24h",
      price: "Free"
    }
  ];

  const safetyAlerts = [
    {
      type: "caution",
      zone: "Las Ramblas",
      message: "High pickpocketing activity reported",
      distance: "3.2 km"
    },
    {
      type: "info",
      zone: "Metro L3",
      message: "Service delays due to maintenance",
      distance: "0.5 km"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "current": return "bg-secondary";
      case "upcoming": return "bg-primary";
      case "completed": return "bg-muted";
      default: return "bg-muted";
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case "warning": return "border-destructive bg-destructive/10";
      case "caution": return "border-accent bg-accent/10";
      default: return "border-primary bg-primary/10";
    }
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6">
        <h1 className="text-2xl mb-2">Travel Guidance</h1>
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          <span>{currentLocation.name}</span>
          <Badge 
            variant="secondary" 
            className={`ml-auto ${
              currentLocation.status === 'safe' ? 'bg-secondary' : 'bg-accent'
            }`}
          >
            {currentLocation.status === 'safe' ? '✓ Safe Zone' : '⚠ Caution'}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="itinerary" className="h-full">
          <TabsList className="grid w-full grid-cols-3 m-4">
            <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
            <TabsTrigger value="nearby">Nearby</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
          </TabsList>

          <TabsContent value="itinerary" className="px-4 pb-4 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3>Today's Schedule</h3>
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                Edit
              </Button>
            </div>

            {itinerary.map((item, index) => (
              <Card key={index} className={`${item.status === 'current' ? 'border-secondary' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={getStatusColor(item.status)}>
                          {item.time}
                        </Badge>
                        {item.status === 'current' && (
                          <Badge variant="secondary">Current</Badge>
                        )}
                      </div>
                      
                      <h4 className="mb-1">{item.location}</h4>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Navigation className="w-3 h-3" />
                          {item.distance}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          {item.rating}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-3 h-3" />
                          {item.price}
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground">💡 {item.tips}</p>
                    </div>
                    
                    <div className="flex flex-col gap-2 ml-4">
                      <Button variant="outline" size="sm">
                        <Navigation className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Camera className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="nearby" className="px-4 pb-4 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3>Nearby Attractions</h3>
              <Button variant="outline" size="sm">
                <MapPin className="w-4 h-4 mr-2" />
                Map View
              </Button>
            </div>

            {nearbyAttractions.map((attraction, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4>{attraction.name}</h4>
                        <Badge variant="outline">{attraction.category}</Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <Navigation className="w-3 h-3" />
                          {attraction.distance}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          {attraction.rating}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Open until {attraction.openUntil}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{attraction.price}</Badge>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2 ml-4">
                      <Button variant="outline" size="sm">
                        Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Navigation className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="alerts" className="px-4 pb-4 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3>Safety & Travel Alerts</h3>
              <Badge variant="outline">{safetyAlerts.length} Active</Badge>
            </div>

            {safetyAlerts.map((alert, index) => (
              <Card key={index} className={getAlertColor(alert.type)}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      alert.type === 'warning' ? 'text-destructive' : 'text-accent'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4>{alert.zone}</h4>
                        <Badge 
                          variant="outline" 
                          className="text-xs"
                        >
                          {alert.distance}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{alert.message}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Safety Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="w-5 h-5" />
                  Local Safety Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-sm">🎒 Keep your bag in front of you on crowded metro lines</p>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-sm">🍽️ Restaurants open late - dinner typically starts at 9 PM</p>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-sm">💳 Many places accept card, but keep some cash for small vendors</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}