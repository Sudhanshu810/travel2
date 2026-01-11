import { Link } from "react-router-dom";
import { MapPin, Star, Filter, Search } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/chat/Chatbot";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const allDestinations = [
  {
    id: "ujjain",
    name: "Ujjain",
    state: "Madhya Pradesh",
    image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?w=600&q=80",
    rating: 4.9,
    reviews: 2840,
    tag: "Spiritual",
    category: "spiritual",
    description: "Home to Mahakaleshwar Jyotirlinga, one of the 12 sacred shrines of Lord Shiva.",
    price: "₹8,999",
  },
  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600&q=80",
    rating: 4.8,
    reviews: 5620,
    tag: "Holy City",
    category: "spiritual",
    description: "The spiritual capital of India, where life and death dance on the ghats of Ganga.",
    price: "₹12,999",
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80",
    rating: 4.7,
    reviews: 4150,
    tag: "Heritage",
    category: "heritage",
    description: "The Pink City, a UNESCO World Heritage site with royal palaces and forts.",
    price: "₹15,999",
  },
  {
    id: "agra",
    name: "Agra",
    state: "Uttar Pradesh",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80",
    rating: 4.9,
    reviews: 8920,
    tag: "Wonder",
    category: "heritage",
    description: "Home to the iconic Taj Mahal, a monument of eternal love.",
    price: "₹9,999",
  },
  {
    id: "goa",
    name: "Goa",
    state: "Goa",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80",
    rating: 4.6,
    reviews: 6340,
    tag: "Beach",
    category: "beach",
    description: "Sun, sand, and serenity - India's favorite beach destination.",
    price: "₹18,999",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80",
    rating: 4.5,
    reviews: 3890,
    tag: "Metropolitan",
    category: "city",
    description: "The city of dreams, where Bollywood meets business.",
    price: "₹14,999",
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    state: "Uttarakhand",
    image: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&q=80",
    rating: 4.8,
    reviews: 3240,
    tag: "Adventure",
    category: "adventure",
    description: "Yoga capital of the world with thrilling adventure sports.",
    price: "₹11,999",
  },
  {
    id: "kerala",
    name: "Kerala",
    state: "Kerala",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80",
    rating: 4.9,
    reviews: 4560,
    tag: "Nature",
    category: "nature",
    description: "God's Own Country - backwaters, beaches, and hill stations.",
    price: "₹22,999",
  },
];

const categories = [
  { id: "all", name: "All" },
  { id: "spiritual", name: "Spiritual" },
  { id: "heritage", name: "Heritage" },
  { id: "beach", name: "Beach" },
  { id: "adventure", name: "Adventure" },
  { id: "nature", name: "Nature" },
  { id: "city", name: "City" },
];

const Destinations = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredDestinations = allDestinations.filter((dest) => {
    const matchesSearch = dest.name.toLowerCase().includes(search.toLowerCase()) ||
      dest.state.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "all" || dest.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-20 bg-gradient-to-r from-foreground to-foreground/90">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-background mb-4">
              Explore <span className="text-gradient-gold">Destinations</span>
            </h1>
            <p className="text-background/80 text-lg max-w-2xl mx-auto mb-8">
              From sacred temples to pristine beaches, discover the diverse beauty of India
            </p>
            
            {/* Search */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search destinations..."
                className="pl-12 h-14 text-lg"
              />
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 border-b border-border sticky top-16 lg:top-20 bg-background z-40">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              <Filter className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    activeCategory === cat.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-primary/10"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Destinations Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {filteredDestinations.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No destinations found. Try a different search.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredDestinations.map((dest, index) => (
                  <Link
                    key={dest.id}
                    to={`/destinations/${dest.id}`}
                    className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                        {dest.tag}
                      </span>
                      <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-card/90">
                        <Star className="w-3 h-3 text-primary fill-primary" />
                        <span className="text-xs font-medium">{dest.rating}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-1 text-muted-foreground mb-1">
                        <MapPin className="w-3 h-3" />
                        <span className="text-xs">{dest.state}</span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {dest.name}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                        {dest.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-primary font-bold">{dest.price}</span>
                        <span className="text-xs text-muted-foreground">per person</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Destinations;