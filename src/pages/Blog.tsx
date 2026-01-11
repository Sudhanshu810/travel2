import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/chat/Chatbot";

const blogPosts = [
  {
    id: 1,
    slug: "bhasma-aarti-guide",
    title: "The Ultimate Guide to Bhasma Aarti at Mahakaleshwar Temple",
    excerpt: "Everything you need to know about attending the sacred Bhasma Aarti ceremony in Ujjain - booking, timings, rituals, and spiritual significance.",
    image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?w=800&q=80",
    category: "Spiritual Guide",
    author: "Priya Sharma",
    date: "Jan 5, 2025",
    readTime: "8 min read",
  },
  {
    id: 2,
    slug: "varanasi-ganga-aarti",
    title: "Experiencing the Divine Ganga Aarti in Varanasi",
    excerpt: "A complete guide to witnessing the mesmerizing Ganga Aarti at Dashashwamedh Ghat - best spots, timings, and the spiritual essence.",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&q=80",
    category: "Travel Guide",
    author: "Rahul Verma",
    date: "Dec 28, 2024",
    readTime: "6 min read",
  },
  {
    id: 3,
    slug: "jaipur-photography-spots",
    title: "10 Best Photography Spots in Jaipur",
    excerpt: "Capture the Pink City's beauty at these stunning locations - from Hawa Mahal's honeycomb windows to Amber Fort's mirror palace.",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80",
    category: "Photography",
    author: "Ankit Joshi",
    date: "Dec 20, 2024",
    readTime: "5 min read",
  },
  {
    id: 4,
    slug: "rajasthan-food-trail",
    title: "A Foodie's Guide to Rajasthan: Must-Try Dishes",
    excerpt: "From Dal Baati Churma to Laal Maas - explore the rich culinary heritage of Rajasthan with our comprehensive food trail guide.",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
    category: "Food & Cuisine",
    author: "Meera Patel",
    date: "Dec 15, 2024",
    readTime: "7 min read",
  },
  {
    id: 5,
    slug: "simhastha-kumbh-mela",
    title: "Simhastha Kumbh Mela: The Largest Spiritual Gathering",
    excerpt: "Everything about the once-in-12-years grand festival in Ujjain - history, significance, rituals, and how to plan your visit.",
    image: "https://images.unsplash.com/photo-1544015759-62e51d4d8cbf?w=800&q=80",
    category: "Festivals",
    author: "Amit Singh",
    date: "Dec 10, 2024",
    readTime: "10 min read",
  },
  {
    id: 6,
    slug: "kerala-backwaters-tips",
    title: "Kerala Backwaters: Complete Houseboat Guide",
    excerpt: "Planning a houseboat stay in Kerala? Here's everything you need to know - routes, booking tips, what to pack, and best time to visit.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
    category: "Travel Tips",
    author: "Lakshmi Nair",
    date: "Dec 5, 2024",
    readTime: "6 min read",
  },
];

const categories = ["All", "Spiritual Guide", "Travel Guide", "Photography", "Food & Cuisine", "Festivals", "Travel Tips"];

const Blog = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
          <div className="container mx-auto px-4 text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
              Travel Stories & Tips
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Travel <span className="text-gradient-gold">Blog</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Insights, guides, and stories to inspire your next Indian adventure
            </p>
          </div>
        </section>

        {/* Categories */}
        <section className="border-b border-border sticky top-16 lg:top-20 bg-background z-40">
          <div className="container mx-auto px-4 py-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    i === 0
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-primary/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <Link
              to={`/blog/${blogPosts[0].slug}`}
              className="block group"
            >
              <div className="grid lg:grid-cols-2 gap-8 bg-card rounded-2xl overflow-hidden shadow-lg">
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <img
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                    Featured
                  </span>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <span className="text-primary font-medium text-sm">{blogPosts[0].category}</span>
                  <h2 className="font-serif text-2xl md:text-3xl font-bold mt-2 mb-4 group-hover:text-primary transition-colors">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-muted-foreground mb-6">{blogPosts[0].excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {blogPosts[0].author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {blogPosts[0].date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {blogPosts[0].readTime}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.slice(1).map((post, index) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2 py-1 rounded-full bg-card/90 text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Blog;