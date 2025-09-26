import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Mic, 
  Volume2, 
  Copy, 
  Share, 
  Languages, 
  BookOpen,
  RotateCcw
} from "lucide-react";

export function TranslationScreen() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isListening, setIsListening] = useState(false);

  const handleTranslate = () => {
    // Mock translation
    if (inputText) {
      setTranslatedText("¿Dónde está la estación de tren más cercana?");
    }
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    // Mock voice input
    if (!isListening) {
      setTimeout(() => {
        setInputText("Where is the nearest train station?");
        setIsListening(false);
        handleTranslate();
      }, 2000);
    }
  };

  const phrasebookCategories = [
    {
      title: "Emergency",
      icon: "🚨",
      phrases: [
        { english: "Help me!", spanish: "¡Ayúdame!" },
        { english: "Call the police", spanish: "Llama a la policía" },
        { english: "I need a doctor", spanish: "Necesito un médico" }
      ]
    },
    {
      title: "Directions",
      icon: "🗺️",
      phrases: [
        { english: "Where is...?", spanish: "¿Dónde está...?" },
        { english: "How far is it?", spanish: "¿Qué tan lejos está?" },
        { english: "Turn left/right", spanish: "Gira a la izquierda/derecha" }
      ]
    },
    {
      title: "Food & Dining",
      icon: "🍽️",
      phrases: [
        { english: "I would like...", spanish: "Me gustaría..." },
        { english: "The bill, please", spanish: "La cuenta, por favor" },
        { english: "Do you have vegetarian options?", spanish: "¿Tienen opciones vegetarianas?" }
      ]
    }
  ];

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6">
        <h1 className="text-2xl mb-2">Translation</h1>
        <div className="flex items-center gap-2">
          <Languages className="w-5 h-5" />
          <span>English → Spanish</span>
          <Button 
            variant="ghost" 
            size="sm" 
            className="ml-auto text-primary-foreground hover:bg-white/10"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="translate" className="h-full">
          <TabsList className="grid w-full grid-cols-2 m-4">
            <TabsTrigger value="translate">Live Translation</TabsTrigger>
            <TabsTrigger value="phrasebook">Phrasebook</TabsTrigger>
          </TabsList>

          <TabsContent value="translate" className="px-4 pb-4 space-y-4">
            {/* Language Selection */}
            <div className="grid grid-cols-2 gap-4">
              <Select defaultValue="en">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">🇺🇸 English</SelectItem>
                  <SelectItem value="es">🇪🇸 Spanish</SelectItem>
                  <SelectItem value="fr">🇫🇷 French</SelectItem>
                </SelectContent>
              </Select>
              
              <Select defaultValue="es">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="es">🇪🇸 Spanish</SelectItem>
                  <SelectItem value="en">🇺🇸 English</SelectItem>
                  <SelectItem value="fr">🇫🇷 French</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Input Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Input Text</span>
                  <Badge variant="outline">🇺🇸 English</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Type or speak your text..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[100px]"
                />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={handleVoiceInput}
                    className={isListening ? "bg-destructive text-destructive-foreground" : ""}
                  >
                    <Mic className="w-4 h-4 mr-2" />
                    {isListening ? "Listening..." : "Voice Input"}
                  </Button>
                  <Button onClick={handleTranslate} className="flex-1">
                    Translate
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Output Section */}
            {translatedText && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Translation</span>
                    <Badge variant="outline">🇪🇸 Spanish</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted p-4 rounded-lg min-h-[100px] flex items-center">
                    <p className="text-lg">{translatedText}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Volume2 className="w-4 h-4 mr-2" />
                      Listen
                    </Button>
                    <Button variant="outline" size="sm">
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="phrasebook" className="px-4 pb-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5" />
                <h3>Common Phrases</h3>
                <Badge variant="secondary" className="ml-auto">Offline Ready</Badge>
              </div>
              
              {phrasebookCategories.map((category, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-2xl">{category.icon}</span>
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {category.phrases.map((phrase, phraseIndex) => (
                      <div 
                        key={phraseIndex} 
                        className="bg-muted p-3 rounded-lg cursor-pointer hover:bg-muted/80 transition-colors"
                      >
                        <p className="mb-1">{phrase.english}</p>
                        <p className="text-primary">{phrase.spanish}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}