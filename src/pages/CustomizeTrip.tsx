import { useState } from "react";
import { Calendar, Users, Wallet, Heart, MapPin, ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/chat/Chatbot";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";

const interests = [
  { id: "spiritual", label: "Spiritual", icon: "🕉️" },
  { id: "adventure", label: "Adventure", icon: "🏔️" },
  { id: "food", label: "Food & Cuisine", icon: "🍛" },
  { id: "nature", label: "Nature", icon: "🌿" },
  { id: "heritage", label: "Heritage & History", icon: "🏰" },
  { id: "beach", label: "Beach & Relaxation", icon: "🏖️" },
  { id: "wildlife", label: "Wildlife", icon: "🐅" },
  { id: "photography", label: "Photography", icon: "📸" },
];

const travelStyles = [
  { id: "solo", label: "Solo", description: "Independent exploration" },
  { id: "couple", label: "Couple", description: "Romantic getaway" },
  { id: "family", label: "Family", description: "With kids & elders" },
  { id: "group", label: "Group", description: "Friends or colleagues" },
];

const destinations = [
  { id: "ujjain", name: "Ujjain", tag: "Spiritual" },
  { id: "varanasi", name: "Varanasi", tag: "Holy" },
  { id: "jaipur", name: "Jaipur", tag: "Heritage" },
  { id: "agra", name: "Agra", tag: "Wonder" },
  { id: "goa", name: "Goa", tag: "Beach" },
  { id: "rishikesh", name: "Rishikesh", tag: "Adventure" },
  { id: "kerala", name: "Kerala", tag: "Nature" },
  { id: "mumbai", name: "Mumbai", tag: "City" },
];

const CustomizeTrip = () => {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    destinations: [] as string[],
    startDate: "",
    endDate: "",
    travelers: 2,
    budget: [15000],
    interests: [] as string[],
    travelStyle: "",
    specialRequests: "",
  });

  const toggleDestination = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      destinations: prev.destinations.includes(id)
        ? prev.destinations.filter((d) => d !== id)
        : [...prev.destinations, id],
    }));
  };

  const toggleInterest = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter((i) => i !== id)
        : [...prev.interests, id],
    }));
  };

  const handleSubmit = () => {
    toast({
      title: "Trip Request Submitted! 🎉",
      description: "Our travel experts will contact you within 24 hours with personalized itineraries.",
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
          <div className="container mx-auto px-4 text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
              Personalized Travel
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Customize Your <span className="text-gradient-gold">Dream Trip</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tell us your preferences and let our experts craft the perfect itinerary for you
            </p>
          </div>
        </section>

        {/* Progress */}
        <section className="border-b border-border">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-center gap-4">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${
                      step >= s
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step > s ? <Check className="w-5 h-5" /> : s}
                  </div>
                  {s < 4 && (
                    <div className={`w-12 md:w-24 h-1 rounded-full ${step > s ? "bg-primary" : "bg-muted"}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-2">
              <span className="text-sm text-muted-foreground">
                {step === 1 && "Choose Destinations"}
                {step === 2 && "Travel Details"}
                {step === 3 && "Preferences"}
                {step === 4 && "Review & Submit"}
              </span>
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            {/* Step 1: Destinations */}
            {step === 1 && (
              <div className="animate-fade-in">
                <h2 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-primary" />
                  Where do you want to go?
                </h2>
                <p className="text-muted-foreground mb-8">Select one or more destinations</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {destinations.map((dest) => (
                    <button
                      key={dest.id}
                      onClick={() => toggleDestination(dest.id)}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${
                        formData.destinations.includes(dest.id)
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="text-xs text-primary font-medium">{dest.tag}</span>
                      <h3 className="font-serif text-lg font-bold mt-1">{dest.name}</h3>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Travel Details */}
            {step === 2 && (
              <div className="animate-fade-in">
                <h2 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-primary" />
                  When and with whom?
                </h2>
                
                <div className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label>Start Date</Label>
                      <Input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>End Date</Label>
                      <Input
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Number of Travelers: {formData.travelers}
                    </Label>
                    <Slider
                      value={[formData.travelers]}
                      onValueChange={(v) => setFormData({ ...formData, travelers: v[0] })}
                      min={1}
                      max={20}
                      step={1}
                      className="mt-4"
                    />
                  </div>

                  <div>
                    <Label className="flex items-center gap-2 mb-4">
                      <Wallet className="w-4 h-4" />
                      Budget per person: ₹{formData.budget[0].toLocaleString()}
                    </Label>
                    <Slider
                      value={formData.budget}
                      onValueChange={(v) => setFormData({ ...formData, budget: v })}
                      min={5000}
                      max={100000}
                      step={5000}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                      <span>₹5,000</span>
                      <span>₹1,00,000</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Preferences */}
            {step === 3 && (
              <div className="animate-fade-in">
                <h2 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2">
                  <Heart className="w-6 h-6 text-primary" />
                  What interests you?
                </h2>
                
                <div className="space-y-8">
                  <div>
                    <p className="text-muted-foreground mb-4">Select your interests (multiple)</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {interests.map((interest) => (
                        <button
                          key={interest.id}
                          onClick={() => toggleInterest(interest.id)}
                          className={`p-4 rounded-xl border-2 transition-all text-center ${
                            formData.interests.includes(interest.id)
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <span className="text-2xl">{interest.icon}</span>
                          <p className="font-medium mt-2">{interest.label}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-muted-foreground mb-4">Travel Style</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {travelStyles.map((style) => (
                        <button
                          key={style.id}
                          onClick={() => setFormData({ ...formData, travelStyle: style.id })}
                          className={`p-4 rounded-xl border-2 transition-all text-center ${
                            formData.travelStyle === style.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <p className="font-semibold">{style.label}</p>
                          <p className="text-xs text-muted-foreground mt-1">{style.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <div className="animate-fade-in">
                <h2 className="font-serif text-2xl font-bold mb-6">Review Your Trip</h2>
                
                <div className="bg-muted/50 rounded-2xl p-6 space-y-4">
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Destinations</span>
                    <span className="font-medium">{formData.destinations.map((d) => destinations.find((dest) => dest.id === d)?.name).join(", ") || "Not selected"}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Travel Dates</span>
                    <span className="font-medium">{formData.startDate || "TBD"} to {formData.endDate || "TBD"}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Travelers</span>
                    <span className="font-medium">{formData.travelers} person(s)</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Budget</span>
                    <span className="font-medium">₹{formData.budget[0].toLocaleString()} per person</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Interests</span>
                    <span className="font-medium">{formData.interests.map((i) => interests.find((int) => int.id === i)?.label).join(", ") || "Not selected"}</span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-muted-foreground">Travel Style</span>
                    <span className="font-medium">{travelStyles.find((s) => s.id === formData.travelStyle)?.label || "Not selected"}</span>
                  </div>
                </div>

                <div className="mt-6">
                  <Label>Special Requests (Optional)</Label>
                  <textarea
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    placeholder="Any special requirements, dietary restrictions, accessibility needs..."
                    className="mt-2 w-full h-32 px-4 py-3 rounded-xl border border-border bg-background resize-none"
                  />
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-12">
              <Button
                variant="outline"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
              >
                Previous
              </Button>
              {step < 4 ? (
                <Button
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                  className="bg-gradient-warm hover:opacity-90 text-primary-foreground gap-2"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  className="bg-gradient-warm hover:opacity-90 text-primary-foreground gap-2"
                >
                  Submit Request
                  <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default CustomizeTrip;