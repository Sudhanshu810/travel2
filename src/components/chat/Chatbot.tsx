import { useState } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const quickReplies = [
  "Popular destinations",
  "Best time to visit Ujjain",
  "Customize my trip",
  "Hotel recommendations",
];

const botResponses: Record<string, string> = {
  "popular destinations": "🌟 Our most popular destinations include:\n\n• **Ujjain** - Home to Mahakaleshwar Jyotirlinga\n• **Varanasi** - The spiritual capital of India\n• **Jaipur** - The Pink City with royal heritage\n• **Agra** - Home to the Taj Mahal\n• **Goa** - Beautiful beaches and nightlife\n\nWhich destination interests you most?",
  "best time to visit ujjain": "🕉️ The best time to visit Ujjain is:\n\n• **October to March** - Pleasant weather, ideal for temple visits\n• **Maha Shivaratri** - Grand celebrations at Mahakaleshwar\n• **Simhastha Kumbh Mela** - Every 12 years, a spectacular gathering\n\nWould you like help planning your Ujjain trip?",
  "customize my trip": "✨ I'd love to help you create your perfect trip!\n\nPlease tell me:\n1. Your preferred destination(s)\n2. Travel dates\n3. Budget range\n4. Interests (spiritual, adventure, food, etc.)\n5. Group size\n\nOr visit our **Customize Trip** page for a detailed planner!",
  "hotel recommendations": "🏨 We partner with the best hotels across India:\n\n• **Budget** - Clean, comfortable stays from ₹800/night\n• **Mid-range** - Quality hotels from ₹2,000/night\n• **Luxury** - Premium properties from ₹5,000/night\n\nWhich destination are you looking for hotels in?",
  "default": "👋 Namaste! I'm your travel assistant.\n\nI can help you with:\n• Destination recommendations\n• Trip planning & customization\n• Hotel & transport bookings\n• Local attractions & festivals\n• Travel tips & guides\n\nHow can I assist you today?",
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "👋 Namaste! Welcome to Make Your Destination!\n\nI'm here to help you plan your perfect Indian adventure. Whether you're seeking spiritual enlightenment in Ujjain, exploring the ghats of Varanasi, or discovering royal Jaipur - I've got you covered!\n\nHow can I assist you today?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Simulate bot response
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let response = botResponses.default;

      for (const [key, value] of Object.entries(botResponses)) {
        if (lowerText.includes(key)) {
          response = value;
          break;
        }
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        isBot: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-warm shadow-warm flex items-center justify-center transition-all hover:scale-110 ${
          isOpen ? "hidden" : ""
        }`}
      >
        <MessageCircle className="w-6 h-6 text-primary-foreground" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] h-[600px] max-h-[calc(100vh-100px)] bg-card rounded-2xl shadow-2xl border border-border flex flex-col animate-fade-in overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-warm p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-primary-foreground">Travel Assistant</h3>
                <p className="text-xs text-primary-foreground/80">Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
            >
              <X className="w-4 h-4 text-primary-foreground" />
            </button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.isBot ? "" : "flex-row-reverse"}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.isBot
                        ? "bg-primary/10"
                        : "bg-secondary"
                    }`}
                  >
                    {message.isBot ? (
                      <Bot className="w-4 h-4 text-primary" />
                    ) : (
                      <User className="w-4 h-4 text-secondary-foreground" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.isBot
                        ? "bg-muted"
                        : "bg-primary text-primary-foreground"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Quick Replies */}
          <div className="px-4 py-2 border-t border-border">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleSend(reply)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full bg-muted text-xs font-medium text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1"
              />
              <Button type="submit" size="icon" className="bg-gradient-warm hover:opacity-90">
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;