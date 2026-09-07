import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Bot, Send, Leaf, TreePine, Droplets, Sun, Clock } from "lucide-react";

interface Message {
  id: number;
  content: string;
  isUser: boolean;
  timestamp: Date;
  plantInfo?: {
    name: string;
    co2Absorption: string;
    oxygenProduction: string;
    growthTime: string;
    waterNeeds: string;
    sunlightNeeds: string;
  };
}

const plantDatabase = {
  "neem": {
    name: "Neem Tree",
    co2Absorption: "38 kg/year",
    oxygenProduction: "28 kg/year",
    growthTime: "3-5 years to maturity",
    waterNeeds: "Moderate (once every 2-3 days)",
    sunlightNeeds: "Full sun (6-8 hours daily)"
  },
  "tulsi": {
    name: "Tulsi (Holy Basil)",
    co2Absorption: "5 kg/year",
    oxygenProduction: "3.7 kg/year",
    growthTime: "2-3 months",
    waterNeeds: "Regular (daily watering)",
    sunlightNeeds: "Partial sun (4-6 hours daily)"
  },
  "mango": {
    name: "Mango Tree",
    co2Absorption: "28 kg/year",
    oxygenProduction: "20 kg/year",
    growthTime: "3-5 years for fruit",
    waterNeeds: "Deep watering weekly",
    sunlightNeeds: "Full sun (6-8 hours daily)"
  },
  "bamboo": {
    name: "Bamboo",
    co2Absorption: "35 kg/year",
    oxygenProduction: "25 kg/year",
    growthTime: "1-3 years",
    waterNeeds: "Regular watering",
    sunlightNeeds: "Partial to full sun"
  },
  "peepal": {
    name: "Peepal Tree",
    co2Absorption: "45 kg/year",
    oxygenProduction: "32 kg/year",
    growthTime: "5-7 years",
    waterNeeds: "Moderate watering",
    sunlightNeeds: "Full sun"
  }
};

export function EcoChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      content: "Hello! I'm your Eco Assistant 🌱 I can help you learn about plants, their CO₂ absorption rates, oxygen production, and care tips. Ask me about any plant species!",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const generateBotResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check if user is asking about a specific plant
    const plantName = Object.keys(plantDatabase).find(plant => 
      lowerMessage.includes(plant)
    );
    
    if (plantName) {
      const plantInfo = plantDatabase[plantName as keyof typeof plantDatabase];
      return {
        id: Date.now(),
        content: `Here's information about the ${plantInfo.name}:`,
        isUser: false,
        timestamp: new Date(),
        plantInfo
      };
    }
    
    // General responses
    if (lowerMessage.includes("co2") || lowerMessage.includes("carbon")) {
      return {
        id: Date.now(),
        content: "Plants absorb CO₂ and convert it to oxygen through photosynthesis! Trees like Peepal (45 kg/year) and Neem (38 kg/year) are excellent for carbon absorption. Which specific plant would you like to know about?",
        isUser: false,
        timestamp: new Date()
      };
    }
    
    if (lowerMessage.includes("oxygen")) {
      return {
        id: Date.now(),
        content: "Plants produce oxygen as a byproduct of photosynthesis! A mature tree can produce oxygen for 2 people per day. Would you like to know about specific plants and their oxygen production rates?",
        isUser: false,
        timestamp: new Date()
      };
    }
    
    if (lowerMessage.includes("water") || lowerMessage.includes("care")) {
      return {
        id: Date.now(),
        content: "Plant care varies by species! Some like Tulsi need daily watering, while others like Neem prefer moderate watering every 2-3 days. What plant are you caring for?",
        isUser: false,
        timestamp: new Date()
      };
    }
    
    if (lowerMessage.includes("best") || lowerMessage.includes("recommend")) {
      return {
        id: Date.now(),
        content: "For beginners, I recommend Tulsi (quick growth, medicinal), Neem (hardy, pest-resistant), or Bamboo (fast-growing, high CO₂ absorption). What's your growing environment like?",
        isUser: false,
        timestamp: new Date()
      };
    }
    
    // Default response
    return {
      id: Date.now(),
      content: "I can help you learn about plants! Try asking me about specific plants like Neem, Tulsi, Mango, Bamboo, or Peepal. Or ask about CO₂ absorption, oxygen production, or plant care tips!",
      isUser: false,
      timestamp: new Date()
    };
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    const userMessage: Message = {
      id: Date.now(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    
    // Generate bot response after a short delay
    setTimeout(() => {
      const botResponse = generateBotResponse(inputMessage);
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const quickActions = [
    "Tell me about Neem tree",
    "Which plant absorbs most CO₂?",
    "How to care for Tulsi?",
    "Best plants for beginners"
  ];

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1>Eco Assistant</h1>
        <p className="text-muted-foreground">Learn about plants, CO₂ absorption, and eco-friendly practices</p>
      </div>

      <Card className="h-[600px] flex flex-col">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-green-600" />
            Plant Knowledge Assistant
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col p-0">
          <ScrollArea className="flex-1 px-6">
            <div className="space-y-4 pb-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[80%] ${message.isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarFallback className={message.isUser ? 'bg-blue-100' : 'bg-green-100'}>
                        {message.isUser ? 'U' : <Bot className="w-4 h-4 text-green-600" />}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-2">
                      <div className={`p-3 rounded-lg ${
                        message.isUser 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-muted border'
                      }`}>
                        <p>{message.content}</p>
                      </div>
                      
                      {message.plantInfo && (
                        <Card className="bg-green-50 border-green-200">
                          <CardContent className="p-4 space-y-3">
                            <h4 className="font-medium text-green-800">{message.plantInfo.name}</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                              <div className="flex items-center gap-2">
                                <Leaf className="w-4 h-4 text-green-600" />
                                <span>CO₂: {message.plantInfo.co2Absorption}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <TreePine className="w-4 h-4 text-green-600" />
                                <span>O₂: {message.plantInfo.oxygenProduction}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-green-600" />
                                <span>{message.plantInfo.growthTime}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Droplets className="w-4 h-4 text-blue-600" />
                                <span>{message.plantInfo.waterNeeds}</span>
                              </div>
                              <div className="flex items-center gap-2 md:col-span-2">
                                <Sun className="w-4 h-4 text-yellow-600" />
                                <span>{message.plantInfo.sunlightNeeds}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                      
                      <p className="text-xs text-muted-foreground">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          
          {/* Quick Actions */}
          <div className="px-6 py-3 border-t">
            <div className="flex flex-wrap gap-2 mb-3">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => setInputMessage(action)}
                  className="text-xs"
                >
                  {action}
                </Button>
              ))}
            </div>
          </div>
          
          {/* Input Area */}
          <div className="px-6 pb-6">
            <div className="flex gap-2">
              <Input
                placeholder="Ask me about plants, CO₂ absorption, or eco tips..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} disabled={!inputMessage.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}