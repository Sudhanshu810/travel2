import { useState } from "react";
import { Search, Calendar, Users, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const HeroSection = () => {
  const [destination, setDestination] = useState("");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary-foreground">
              Discover India's Sacred & Cultural Treasures
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-background mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Make Your
            <span className="block text-gradient-gold">Destination</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-background/90 mb-12 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Embark on a personalized journey through India's most spiritual and breathtaking destinations. 
            From the holy ghats of Varanasi to the majestic temples of Ujjain.
          </p>

          {/* Search Box */}
          <div className="bg-card/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Destination */}
              <div className="md:col-span-1">
                <label className="text-xs font-medium text-muted-foreground mb-2 block text-left">
                  Destination
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                  <Input
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Where to?"
                    className="pl-10 border-muted"
                  />
                </div>
              </div>

              {/* Date */}
              <div className="md:col-span-1">
                <label className="text-xs font-medium text-muted-foreground mb-2 block text-left">
                  Travel Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                  <Input
                    type="date"
                    className="pl-10 border-muted"
                  />
                </div>
              </div>

              {/* Travelers */}
              <div className="md:col-span-1">
                <label className="text-xs font-medium text-muted-foreground mb-2 block text-left">
                  Travelers
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                  <Input
                    type="number"
                    placeholder="2 Adults"
                    min="1"
                    className="pl-10 border-muted"
                  />
                </div>
              </div>

              {/* Search Button */}
              <div className="md:col-span-1 flex items-end">
                <Button className="w-full h-10 bg-gradient-warm hover:opacity-90 text-primary-foreground gap-2">
                  <Search className="w-4 h-4" />
                  Search
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-border">
              <span className="text-xs text-muted-foreground">Popular:</span>
              {["Ujjain", "Varanasi", "Jaipur", "Agra", "Goa"].map((place) => (
                <button
                  key={place}
                  onClick={() => setDestination(place)}
                  className="text-xs px-3 py-1 rounded-full bg-muted hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {place}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            {[
              { number: "50+", label: "Destinations" },
              { number: "10K+", label: "Happy Travelers" },
              { number: "100+", label: "Tour Packages" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-serif text-3xl md:text-4xl font-bold text-primary mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-background/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-background/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 rounded-full bg-background/50 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;