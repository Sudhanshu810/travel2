import { useParams, Link } from "react-router-dom";
import { MapPin, Clock, Star, Calendar, Sun, Cloud, ThermometerSun, Users, Camera, ArrowLeft, Heart, Share2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/chat/Chatbot";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const destinationData: Record<string, {
  name: string;
  state: string;
  tagline: string;
  description: string;
  heroImage: string;
  gallery: string[];
  rating: number;
  reviews: number;
  bestTime: string;
  duration: string;
  price: string;
  weather: { temp: string; condition: string };
  attractions: { name: string; description: string; image: string }[];
  hotels: { name: string; rating: number; price: string; image: string }[];
  festivals: { name: string; month: string; description: string }[];
  tips: string[];
}> = {
  ujjain: {
    name: "Ujjain",
    state: "Madhya Pradesh",
    tagline: "The City of Temples",
    description: "Ujjain, one of the seven sacred cities of India, is a place where spirituality meets history. Located on the banks of the holy Shipra River, this ancient city is home to the famous Mahakaleshwar Jyotirlinga, one of the twelve revered Jyotirlingas of Lord Shiva. The city has been a center of learning, art, and culture since ancient times, with references dating back to the Mahabharata.",
    heroImage: "https://images.unsplash.com/photo-1627894483216-2138af692e32?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1627894483216-2138af692e32?w=600&q=80",
      "https://images.unsplash.com/photo-1587135941948-670b381f08ce?w=600&q=80",
      "https://images.unsplash.com/photo-1544015759-62e51d4d8cbf?w=600&q=80",
      "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&q=80",
    ],
    rating: 4.9,
    reviews: 2840,
    bestTime: "October to March",
    duration: "2-3 Days",
    price: "₹8,999",
    weather: { temp: "25°C", condition: "Pleasant" },
    attractions: [
      {
        name: "Mahakaleshwar Temple",
        description: "One of the 12 Jyotirlingas, famous for the Bhasma Aarti performed at 4 AM with sacred ash from funeral pyres.",
        image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?w=400&q=80",
      },
      {
        name: "Shipra River & Ram Ghat",
        description: "The sacred river where pilgrims take holy dips. Ram Ghat hosts the famous evening aarti ceremony.",
        image: "https://images.unsplash.com/photo-1587135941948-670b381f08ce?w=400&q=80",
      },
      {
        name: "Kal Bhairav Temple",
        description: "Unique temple where liquor is offered to the deity. One of the eight Bhairav temples.",
        image: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=400&q=80",
      },
      {
        name: "Sandipani Ashram",
        description: "Ancient ashram where Lord Krishna and Sudama studied under Guru Sandipani.",
        image: "https://images.unsplash.com/photo-1544015759-62e51d4d8cbf?w=400&q=80",
      },
    ],
    hotels: [
      { name: "Hotel Rudraksh", rating: 4.5, price: "₹2,500/night", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80" },
      { name: "Avantika Heritage", rating: 4.7, price: "₹4,000/night", image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&q=80" },
      { name: "Ujjain Palace", rating: 4.3, price: "₹1,800/night", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80" },
    ],
    festivals: [
      { name: "Maha Shivaratri", month: "February/March", description: "Grand celebration with thousands of devotees, special rituals, and Bhandara." },
      { name: "Simhastha Kumbh Mela", month: "Every 12 years", description: "One of the largest spiritual gatherings with millions of pilgrims taking holy dip in Shipra." },
      { name: "Kartik Mela", month: "October/November", description: "Month-long fair on the banks of Shipra with cultural programs and religious activities." },
    ],
    tips: [
      "Book Bhasma Aarti tickets online in advance - they get sold out quickly",
      "Dress modestly when visiting temples - cover shoulders and knees",
      "Carry cash as many local shops don't accept cards",
      "Best to hire a local guide for temple history and rituals",
      "Try local delicacies like poha-jalebi and bhutte ka kees",
      "Visit Ram Ghat for evening aarti - arrive 30 mins early for good spots",
    ],
  },
  varanasi: {
    name: "Varanasi",
    state: "Uttar Pradesh",
    tagline: "The Eternal City",
    description: "Varanasi, also known as Kashi or Benares, is one of the world's oldest continuously inhabited cities. Situated on the banks of the sacred Ganges, it's the spiritual capital of India where death is celebrated as liberation. The city's ghats, temples, and narrow lanes have witnessed thousands of years of devotion, philosophy, and art.",
    heroImage: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600&q=80",
      "https://images.unsplash.com/photo-1571536802807-30451e3955d8?w=600&q=80",
      "https://images.unsplash.com/photo-1570018144715-43110363d70a?w=600&q=80",
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=600&q=80",
    ],
    rating: 4.8,
    reviews: 5620,
    bestTime: "October to March",
    duration: "3-4 Days",
    price: "₹12,999",
    weather: { temp: "22°C", condition: "Cool" },
    attractions: [
      {
        name: "Dashashwamedh Ghat",
        description: "The main ghat famous for the spectacular Ganga Aarti performed every evening.",
        image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=400&q=80",
      },
      {
        name: "Kashi Vishwanath Temple",
        description: "One of the most sacred Hindu temples dedicated to Lord Shiva, with the famous golden dome.",
        image: "https://images.unsplash.com/photo-1571536802807-30451e3955d8?w=400&q=80",
      },
      {
        name: "Sarnath",
        description: "Where Buddha gave his first sermon. Features ancient stupas and the Ashoka Pillar.",
        image: "https://images.unsplash.com/photo-1570018144715-43110363d70a?w=400&q=80",
      },
      {
        name: "Manikarnika Ghat",
        description: "The main cremation ghat where the eternal flame has burned for thousands of years.",
        image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=400&q=80",
      },
    ],
    hotels: [
      { name: "Taj Ganges", rating: 4.8, price: "₹8,000/night", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80" },
      { name: "BrijRama Palace", rating: 4.9, price: "₹15,000/night", image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&q=80" },
      { name: "Hotel Surya", rating: 4.2, price: "₹2,500/night", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80" },
    ],
    festivals: [
      { name: "Dev Deepawali", month: "November", description: "Festival of lights on ghats with thousands of diyas, 15 days after Diwali." },
      { name: "Ganga Mahotsav", month: "November", description: "Five-day cultural festival with music, dance, and boat races." },
      { name: "Maha Shivaratri", month: "February/March", description: "Grand celebrations at Kashi Vishwanath with processions." },
    ],
    tips: [
      "Take a sunrise boat ride on the Ganges - magical experience",
      "Explore the narrow lanes (galis) for authentic local experience",
      "Try the famous Banarasi paan and kachori-sabzi",
      "Book a seat for Ganga Aarti at Dashashwamedh Ghat early",
      "Visit Sarnath for a day trip - only 10 km away",
      "Shop for Banarasi silk sarees from trusted shops",
    ],
  },
  jaipur: {
    name: "Jaipur",
    state: "Rajasthan",
    tagline: "The Pink City",
    description: "Jaipur, the capital of Rajasthan, is a vibrant blend of royal heritage, stunning architecture, and colorful culture. Founded in 1727 by Maharaja Sawai Jai Singh II, the city is known for its distinctive pink-colored buildings in the old city. A UNESCO World Heritage Site, Jaipur forms the famous Golden Triangle with Delhi and Agra.",
    heroImage: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1920&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80",
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&q=80",
      "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=600&q=80",
      "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?w=600&q=80",
    ],
    rating: 4.7,
    reviews: 4150,
    bestTime: "October to March",
    duration: "3-4 Days",
    price: "₹15,999",
    weather: { temp: "24°C", condition: "Sunny" },
    attractions: [
      {
        name: "Amber Fort",
        description: "Magnificent hilltop fort with stunning architecture, mirror work, and elephant rides.",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&q=80",
      },
      {
        name: "Hawa Mahal",
        description: "Iconic pink sandstone palace with 953 small windows for royal women to observe street life.",
        image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&q=80",
      },
      {
        name: "City Palace",
        description: "Royal residence with museums, courtyards, and blend of Rajasthani and Mughal architecture.",
        image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=400&q=80",
      },
      {
        name: "Jantar Mantar",
        description: "UNESCO World Heritage astronomical observation site with world's largest sundial.",
        image: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?w=400&q=80",
      },
    ],
    hotels: [
      { name: "Rambagh Palace", rating: 4.9, price: "₹25,000/night", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80" },
      { name: "ITC Rajputana", rating: 4.7, price: "₹10,000/night", image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&q=80" },
      { name: "Pearl Palace", rating: 4.5, price: "₹2,000/night", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80" },
    ],
    festivals: [
      { name: "Jaipur Literature Festival", month: "January", description: "World's largest free literary festival with authors from around the globe." },
      { name: "Teej Festival", month: "July/August", description: "Women's festival celebrating monsoon with processions and swings." },
      { name: "Elephant Festival", month: "March", description: "Colorful elephant parade during Holi with decorations and games." },
    ],
    tips: [
      "Start early to visit Amber Fort before the crowds",
      "Bargain at Johari Bazaar for jewelry and Bapu Bazaar for textiles",
      "Try Dal Baati Churma and Laal Maas for authentic Rajasthani cuisine",
      "Book a heritage hotel for royal experience",
      "Visit Nahargarh Fort for sunset views of the city",
      "Attend a puppet show at Chokhi Dhani for cultural experience",
    ],
  },
};

// Default data for destinations not yet detailed
const defaultData = {
  name: "Coming Soon",
  state: "India",
  tagline: "Discover the Magic",
  description: "Detailed information about this destination is coming soon. Stay tuned!",
  heroImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920&q=80",
  gallery: [],
  rating: 4.5,
  reviews: 1000,
  bestTime: "October to March",
  duration: "2-3 Days",
  price: "₹10,999",
  weather: { temp: "25°C", condition: "Pleasant" },
  attractions: [],
  hotels: [],
  festivals: [],
  tips: [],
};

const DestinationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const destination = destinationData[id || ""] || { ...defaultData, name: id?.charAt(0).toUpperCase() + (id?.slice(1) || "") };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16 lg:pt-20">
        {/* Hero */}
        <section className="relative h-[60vh] min-h-[400px]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${destination.heroImage}')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/40 to-transparent" />
          </div>
          <div className="relative h-full container mx-auto px-4 flex flex-col justify-end pb-12">
            <Link to="/destinations" className="inline-flex items-center gap-2 text-background/80 hover:text-background mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Destinations
            </Link>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-sm font-medium mb-4">
                  {destination.tagline}
                </span>
                <h1 className="font-serif text-4xl md:text-6xl font-bold text-background mb-2">
                  {destination.name}
                </h1>
                <div className="flex items-center gap-4 text-background/80">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {destination.state}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    {destination.rating} ({destination.reviews.toLocaleString()} reviews)
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="bg-background/10 border-background/30 text-background hover:bg-background/20">
                  <Heart className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="bg-background/10 border-background/30 text-background hover:bg-background/20">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Info */}
        <section className="bg-card border-b border-border">
          <div className="container mx-auto px-4 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Best Time</p>
                  <p className="font-semibold">{destination.bestTime}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="font-semibold">{destination.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <ThermometerSun className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Weather</p>
                  <p className="font-semibold">{destination.weather.temp}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Starting From</p>
                  <p className="font-semibold text-primary">{destination.price}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Content */}
              <div className="lg:col-span-2">
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent mb-8">
                    <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                      Overview
                    </TabsTrigger>
                    <TabsTrigger value="attractions" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                      Attractions
                    </TabsTrigger>
                    <TabsTrigger value="hotels" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                      Hotels
                    </TabsTrigger>
                    <TabsTrigger value="festivals" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                      Festivals
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="mt-0">
                    <div className="prose prose-lg max-w-none">
                      <p className="text-foreground leading-relaxed">{destination.description}</p>
                    </div>
                    
                    {/* Gallery */}
                    {destination.gallery.length > 0 && (
                      <div className="mt-8">
                        <h3 className="font-serif text-2xl font-bold mb-4">Gallery</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {destination.gallery.map((img, i) => (
                            <div key={i} className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer">
                              <img src={img} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors flex items-center justify-center">
                                <Camera className="w-6 h-6 text-background opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Travel Tips */}
                    {destination.tips.length > 0 && (
                      <div className="mt-8">
                        <h3 className="font-serif text-2xl font-bold mb-4">Travel Tips</h3>
                        <ul className="space-y-3">
                          {destination.tips.map((tip, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span className="text-muted-foreground">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="attractions" className="mt-0">
                    <div className="space-y-6">
                      {destination.attractions.map((attraction, i) => (
                        <div key={i} className="flex gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                          <img src={attraction.image} alt={attraction.name} className="w-32 h-24 rounded-lg object-cover flex-shrink-0" />
                          <div>
                            <h4 className="font-serif text-lg font-bold mb-1">{attraction.name}</h4>
                            <p className="text-muted-foreground text-sm">{attraction.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="hotels" className="mt-0">
                    <div className="grid md:grid-cols-2 gap-6">
                      {destination.hotels.map((hotel, i) => (
                        <div key={i} className="bg-card rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                          <img src={hotel.image} alt={hotel.name} className="w-full h-40 object-cover" />
                          <div className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-serif text-lg font-bold">{hotel.name}</h4>
                              <span className="flex items-center gap-1 text-sm">
                                <Star className="w-4 h-4 text-primary fill-primary" />
                                {hotel.rating}
                              </span>
                            </div>
                            <p className="text-primary font-semibold">{hotel.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="festivals" className="mt-0">
                    <div className="space-y-4">
                      {destination.festivals.map((festival, i) => (
                        <div key={i} className="p-4 rounded-xl bg-gradient-to-r from-primary/5 to-secondary/5 border border-border">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                              {festival.month}
                            </span>
                            <h4 className="font-serif text-lg font-bold">{festival.name}</h4>
                          </div>
                          <p className="text-muted-foreground text-sm">{festival.description}</p>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Booking Card */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-card rounded-2xl shadow-lg p-6 border border-border">
                  <h3 className="font-serif text-2xl font-bold mb-2">Book This Trip</h3>
                  <p className="text-muted-foreground mb-6">Starting from <span className="text-primary font-bold text-xl">{destination.price}</span>/person</p>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Travel Date</label>
                      <input type="date" className="w-full px-4 py-3 rounded-lg border border-border bg-background" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Number of Travelers</label>
                      <input type="number" min="1" defaultValue="2" className="w-full px-4 py-3 rounded-lg border border-border bg-background" />
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-warm hover:opacity-90 text-primary-foreground h-12 text-lg">
                    Check Availability
                  </Button>

                  <p className="text-center text-xs text-muted-foreground mt-4">
                    Free cancellation up to 24 hours before
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default DestinationDetail;