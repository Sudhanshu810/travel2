import { Link } from "react-router-dom";
import { MapPin, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const destinations = [
  {
    id: "ujjain",
    name: "Ujjain",
    state: "Madhya Pradesh",
    image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?w=600&q=80",
    rating: 4.9,
    reviews: 2840,
    tag: "Spiritual",
    description: "Home to Mahakaleshwar Jyotirlinga, one of the 12 sacred shrines of Lord Shiva.",
  },
  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600&q=80",
    rating: 4.8,
    reviews: 5620,
    tag: "Holy City",
    description: "The spiritual capital of India, where life and death dance on the ghats of Ganga.",
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80",
    rating: 4.7,
    reviews: 4150,
    tag: "Heritage",
    description: "The Pink City, a UNESCO World Heritage site with royal palaces and forts.",
  },
  {
    id: "agra",
    name: "Agra",
    state: "Uttar Pradesh",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80",
    rating: 4.9,
    reviews: 8920,
    tag: "Wonder",
    description: "Home to the iconic Taj Mahal, a monument of eternal love.",
  },
  {
    id: "goa",
    name: "Goa",
    state: "Goa",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80",
    rating: 4.6,
    reviews: 6340,
    tag: "Beach",
    description: "Sun, sand, and serenity - India's favorite beach destination.",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80",
    rating: 4.5,
    reviews: 3890,
    tag: "Metropolitan",
    description: "The city of dreams, where Bollywood meets business.",
  },
];

const FeaturedDestinations = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Explore India
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Popular <span className="text-gradient-gold">Destinations</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the rich tapestry of India's spiritual heritage, royal history, 
            and natural beauty across our handpicked destinations.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, index) => (
            <Link
              key={dest.id}
              to={`/destinations/${dest.id}`}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />
                
                {/* Tag */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                  {dest.tag}
                </span>

                {/* Rating */}
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full bg-card/90 backdrop-blur-sm">
                  <Star className="w-3 h-3 text-primary fill-primary" />
                  <span className="text-xs font-medium">{dest.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm">{dest.state}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {dest.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {dest.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {dest.reviews.toLocaleString()} reviews
                  </span>
                  <span className="text-primary font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Explore <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/destinations">
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              View All Destinations
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;