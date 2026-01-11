import { Shield, Clock, Heart, Headphones, Award, Users } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Trusted & Safe",
    description: "Verified hotels, licensed guides, and secure payments for your peace of mind.",
  },
  {
    icon: Heart,
    title: "Personalized Trips",
    description: "Tailored itineraries based on your interests, budget, and travel style.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock assistance before, during, and after your journey.",
  },
  {
    icon: Award,
    title: "Best Price Guarantee",
    description: "Competitive pricing with no hidden costs. Find cheaper? We'll match it!",
  },
  {
    icon: Users,
    title: "Expert Local Guides",
    description: "Knowledgeable guides who bring destinations to life with stories and insights.",
  },
  {
    icon: Headphones,
    title: "Easy Booking",
    description: "Simple booking process with flexible cancellation policies.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Why Travel With Us
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Your Journey, <span className="text-gradient-gold">Our Priority</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We don't just plan trips – we create memories. Here's why thousands of 
            travelers choose Make Your Destination.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-warm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;