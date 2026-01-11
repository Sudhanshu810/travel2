import { Link } from "react-router-dom";
import { Clock, Users, Star, Check, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/chat/Chatbot";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const packages = [
  {
    id: 1,
    name: "Ujjain Spiritual Retreat",
    duration: "3 Days / 2 Nights",
    groupSize: "2-10",
    rating: 4.9,
    reviews: 245,
    price: 8999,
    originalPrice: 12999,
    image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?w=600&q=80",
    tag: "Best Seller",
    highlights: ["Bhasma Aarti VIP Pass", "Temple Darshan", "Shipra River Boat Ride", "Sandipani Ashram Visit"],
  },
  {
    id: 2,
    name: "Varanasi Heritage Tour",
    duration: "4 Days / 3 Nights",
    groupSize: "2-15",
    rating: 4.8,
    reviews: 312,
    price: 12999,
    originalPrice: 17999,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600&q=80",
    tag: "Popular",
    highlights: ["Ganga Aarti Seats", "Boat Ride at Sunrise", "Sarnath Day Trip", "Banarasi Silk Shopping"],
  },
  {
    id: 3,
    name: "Royal Rajasthan Circuit",
    duration: "7 Days / 6 Nights",
    groupSize: "4-20",
    rating: 4.7,
    reviews: 189,
    price: 29999,
    originalPrice: 39999,
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80",
    tag: "Premium",
    highlights: ["Jaipur, Jodhpur, Udaipur", "Heritage Hotel Stays", "Desert Safari", "Cultural Performances"],
  },
  {
    id: 4,
    name: "Golden Triangle Express",
    duration: "5 Days / 4 Nights",
    groupSize: "2-12",
    rating: 4.9,
    reviews: 428,
    price: 18999,
    originalPrice: 24999,
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80",
    tag: "Most Booked",
    highlights: ["Delhi, Agra, Jaipur", "Taj Mahal Sunrise", "Amber Fort Elephant Ride", "Old Delhi Food Walk"],
  },
  {
    id: 5,
    name: "Goa Beach Escape",
    duration: "4 Days / 3 Nights",
    groupSize: "2-8",
    rating: 4.6,
    reviews: 567,
    price: 15999,
    originalPrice: 20999,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80",
    tag: "Trending",
    highlights: ["Beach Resort Stay", "Water Sports", "Cruise Party", "Spice Plantation Visit"],
  },
  {
    id: 6,
    name: "Kerala Backwaters Bliss",
    duration: "5 Days / 4 Nights",
    groupSize: "2-6",
    rating: 4.9,
    reviews: 234,
    price: 24999,
    originalPrice: 32999,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80",
    tag: "Luxury",
    highlights: ["Houseboat Overnight", "Ayurvedic Spa", "Munnar Tea Gardens", "Kathakali Show"],
  },
];

const Packages = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
          <div className="container mx-auto px-4 text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
              Curated Experiences
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Tour <span className="text-gradient-gold">Packages</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hand-crafted itineraries for every type of traveler. All-inclusive packages with no hidden costs.
            </p>
          </div>
        </section>

        {/* Packages Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <div
                  key={pkg.id}
                  className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
                      {pkg.tag}
                    </Badge>
                    <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3 text-primary fill-primary" />
                      <span className="text-xs font-medium">{pkg.rating}</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-4">
                      <h3 className="font-serif text-xl font-bold text-background">{pkg.name}</h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {pkg.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {pkg.groupSize} persons
                      </span>
                    </div>

                    {/* Highlights */}
                    <ul className="space-y-2 mb-6">
                      {pkg.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-secondary" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Price */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-muted-foreground line-through text-sm">
                          ₹{pkg.originalPrice.toLocaleString()}
                        </span>
                        <div className="text-2xl font-bold text-primary">
                          ₹{pkg.price.toLocaleString()}
                        </div>
                        <span className="text-xs text-muted-foreground">per person</span>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}% OFF
                      </Badge>
                    </div>

                    {/* CTA */}
                    <Button className="w-full bg-gradient-warm hover:opacity-90 text-primary-foreground gap-2">
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </Button>

                    <p className="text-center text-xs text-muted-foreground mt-3">
                      {pkg.reviews} reviews
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl font-bold mb-4">
              Can't find what you're looking for?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Let us create a custom package tailored to your preferences, budget, and schedule.
            </p>
            <Link to="/customize">
              <Button size="lg" className="bg-gradient-warm hover:opacity-90 text-primary-foreground gap-2">
                Customize Your Trip
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Packages;