// import { useEffect, useState } from "react";
// import { collection, getDocs } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { Link } from "react-router-dom";
// import { Card, CardContent } from "@/components/ui/card";
// import SkeletonCard from "@/components/SkeletonCard";
// import { Search, Star, Shield, Clock, ArrowRight, Sparkles } from "lucide-react";

// interface Service {
//   id: string;
//   name: string;
//   image: string;
// }

// const Home = () => {
//   const [services, setServices] = useState<Service[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");

//   useEffect(() => {
//     const fetchServices = async () => {  
//       try {
//         const snap = await getDocs(collection(db, "services"));
//         setServices(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Service)));
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchServices();
//   }, []);

//   const filteredServices = services.filter((s) =>
//     s.name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div>
//       {/* Hero */}
//       <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
//         <div className="container py-16 md:py-24 px-4">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             {/* Left Content */}
//             <div className="space-y-6 animate-fade-in">
//               <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
//                 <Sparkles className="h-3.5 w-3.5" />
//                 Trusted by 10,000+ customers
//               </div>
//               <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
//                 Home services,{" "}
//                 <span className="text-primary relative">
//                   at your doorstep
//                   <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/30" viewBox="0 0 200 12" fill="none">
//                     <path d="M2 10C50 4 150 4 198 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
//                   </svg>
//                 </span>
//               </h1>
//               <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
//                 Book trusted professionals for cleaning, repairs, beauty, and more.
//                 Quality service guaranteed with transparent pricing.
//               </p>

//               {/* Hero Search */}
//               <div className="relative max-w-md">
//                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search for a service..."
//                   className="w-full h-14 pl-12 pr-4 rounded-2xl border-2 border-border bg-card text-base shadow-lg shadow-primary/5 placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
//                 />
//               </div>
//             </div>

//             {/* Right - Image Grid */}
//             <div className="hidden lg:grid grid-cols-2 gap-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
//               <div className="space-y-4">
//                 <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 aspect-[4/3] flex items-center justify-center shadow-lg">
//                   <div className="text-center p-6">
//                     <div className="text-4xl mb-2">🧹</div>
//                     <p className="font-semibold text-sm">Cleaning</p>
//                   </div>
//                 </div>
//                 <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5 aspect-square flex items-center justify-center shadow-lg">
//                   <div className="text-center p-6">
//                     <div className="text-4xl mb-2">🔧</div>
//                     <p className="font-semibold text-sm">Repairs</p>
//                   </div>
//                 </div>
//               </div>
//               <div className="space-y-4 pt-8">
//                 <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-success/20 to-success/5 aspect-square flex items-center justify-center shadow-lg">
//                   <div className="text-center p-6">
//                     <div className="text-4xl mb-2">💅</div>
//                     <p className="font-semibold text-sm">Beauty</p>
//                   </div>
//                 </div>
//                 <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-destructive/20 to-destructive/5 aspect-[4/3] flex items-center justify-center shadow-lg">
//                   <div className="text-center p-6">
//                     <div className="text-4xl mb-2">🎨</div>
//                     <p className="font-semibold text-sm">Painting</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Trust badges */}
//       <section className="border-y bg-card/50 py-5">
//         <div className="container flex flex-wrap items-center justify-center gap-8 md:gap-16 text-sm">
//           <div className="flex items-center gap-2.5 text-muted-foreground">
//             <div className="h-9 w-9 rounded-xl bg-accent/10 flex items-center justify-center">
//               <Star className="h-4 w-4 text-accent" />
//             </div>
//             <div>
//               <p className="font-semibold text-foreground">4.8 Rating</p>
//               <p className="text-xs">50K+ reviews</p>
//             </div>
//           </div>
//           <div className="flex items-center gap-2.5 text-muted-foreground">
//             <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
//               <Shield className="h-4 w-4 text-primary" />
//             </div>
//             <div>
//               <p className="font-semibold text-foreground">Verified Pros</p>
//               <p className="text-xs">Background checked</p>
//             </div>
//           </div>
//           <div className="flex items-center gap-2.5 text-muted-foreground">
//             <div className="h-9 w-9 rounded-xl bg-success/10 flex items-center justify-center">
//               <Clock className="h-4 w-4 text-success" />
//             </div>
//             <div>
//               <p className="font-semibold text-foreground">On-time</p>
//               <p className="text-xs">Guaranteed service</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Services */}
//       <section className="container py-16 px-4">
//         <div className="flex items-center justify-between mb-8">
//           <div>
//             <h2 className="text-2xl font-bold">Our Services</h2>
//             <p className="text-muted-foreground text-sm mt-1">Choose from our wide range of professional services</p>
//           </div>
//           {searchQuery && (
//             <p className="text-sm text-muted-foreground">
//               {filteredServices.length} result{filteredServices.length !== 1 ? "s" : ""} found
//             </p>
//           )}
//         </div>

//         {loading ? (
//           <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
//             {Array.from({ length: 8 }).map((_, i) => (
//               <SkeletonCard key={i} />
//             ))}
//           </div>
//         ) : filteredServices.length === 0 ? (
//           <div className="rounded-2xl border border-dashed p-16 text-center text-muted-foreground">
//             {searchQuery ? "No services match your search." : "No services available yet. Ask the admin to add services."}
//           </div>
//         ) : (
//           <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
//             {filteredServices.map((s, i) => (
//               <Link to={`/service/${s.id}`} key={s.id}>
//                 <Card className="group overflow-hidden rounded-2xl border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
//                   <div className="aspect-square overflow-hidden bg-muted">
//                     <img src={s.image} alt={s.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
//                   </div>
//                   <CardContent className="p-4">
//                     <p className="font-semibold text-sm text-center">{s.name}</p>
//                     <div className="flex items-center justify-center gap-1 mt-2 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                       Explore <ArrowRight className="h-3 w-3" />
//                     </div>
//                   </CardContent>
//                 </Card>
//               </Link>
//             ))}
//           </div>
//         )}
//       </section>

//       {/* Footer */}
//       <footer className="border-t bg-card/50 py-10">
//         <div className="container px-4">
//           <div className="flex flex-col md:flex-row items-center justify-between gap-4">
//             <div className="flex items-center gap-2">
//               <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
//                 <span className="text-primary-foreground font-extrabold text-xs">U</span>
//               </div>
//               <span className="font-bold">UrbanServe</span>
//             </div>
//             <p className="text-sm text-muted-foreground">© 2026 UrbanServe. All rights reserved.</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Home;

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import SkeletonCard from "@/components/SkeletonCard";
import {
  Search,
  Star,
  Shield,
  Clock,
  ArrowRight,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ChevronRight,
  Play,
  CheckCircle,
  Award,
  Zap,
  Headphones,
  ThumbsUp,
} from "lucide-react";

interface Service {
  id: string;
  name: string;
  image: string;
}

const Home = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const snap = await getDocs(collection(db, "services"));
        setServices(
          snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Service),
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const filteredServices = services.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/50" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 px-4 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6 border border-white/20">
              <Sparkles className="h-4 w-4 text-yellow-400" />
              <span className="text-white text-sm font-medium">
                Trusted by 50,000+ happy customers
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Professional Home Services
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                At Your Doorstep
              </span>
            </h1>

            <p className="text-lg text-gray-200 mb-8 max-w-xl">
              Book trusted professionals for cleaning, repairs, beauty, and
              more. 100% satisfaction guaranteed with transparent pricing.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="relative bg-white rounded-2xl shadow-2xl">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for a service... (e.g., Cleaning, Plumbing, Electrician)"
                  className="w-full h-14 pl-12 pr-32 rounded-2xl bg-white text-gray-800 placeholder:text-gray-400 focus:outline-none"
                />
                <button className="absolute right-2 top-2 bottom-2 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                  Search
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-8">
              {[
                { value: "24/7", label: "Support" },
                { value: "100%", label: "Guarantee" },
                { value: "30min", label: "Response" },
              ].map((stat, i) => (
                <div key={i} className="text-white">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-b border-gray-100 bg-white">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: Star,
                label: "4.9 Rating",
                sub: "100K+ Reviews",
                color: "text-yellow-500",
              },
              {
                icon: Shield,
                label: "Verified Pros",
                sub: "Background Checked",
                color: "text-green-500",
              },
              {
                icon: Clock,
                label: "On-Time Service",
                sub: "100% Punctual",
                color: "text-blue-500",
              },
              {
                icon: Award,
                label: "Award Winner",
                sub: "Best Service 2024",
                color: "text-purple-500",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center">
                  <item.icon className={`h-6 w-6 ${item.color}`} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{item.label}</p>
                  <p className="text-sm text-gray-500">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Services Grid from Firebase */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                All Services
              </h2>
              <p className="text-gray-600">
                Browse through our complete range of services
              </p>
            </div>
            {searchQuery && (
              <p className="text-sm text-gray-500">
                Found {filteredServices.length} services
              </p>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {Array.from({ length: 10 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-2xl">
              <p className="text-gray-500">
                {searchQuery
                  ? "No services found matching your search"
                  : "No services available yet"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {filteredServices.map((service, i) => (
                <Link to={`/service/${service.id}`} key={service.id}>
                  <Card className="group overflow-hidden rounded-2xl border-0 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <CardContent className="p-4 text-center">
                      <p className="font-semibold text-gray-900">
                        {service.name}
                      </p>
                      <div className="flex items-center justify-center gap-1 mt-2 text-sm text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        Book Now <ArrowRight className="h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Popular Services
            </h2>
            <p className="text-gray-600">
              Choose from our wide range of professional services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Home Cleaning",
                image:
                  "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                price: "From $49",
                rating: "4.9",
              },
              {
                name: "Plumbing",
                image:
                  "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                price: "From $79",
                rating: "4.8",
              },
              {
                name: "Electrical",
                image:
                  "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                price: "From $89",
                rating: "4.9",
              },
              {
                name: "AC Repair",
                image:
                  "https://images.unsplash.com/photo-1589386417686-0d34b5903d23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                price: "From $99",
                rating: "4.8",
              },
            ].map((service, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative rounded-2xl overflow-hidden mb-4">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-bold text-xl">
                      {service.name}
                    </p>
                    <p className="text-white/80 text-sm">{service.price}</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-bold text-gray-900">
                    ⭐ {service.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-gray-600">
              Simple steps to get your service done
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Book Service",
                desc: "Choose your service and schedule a time",
                image:
                  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              },
              {
                step: "02",
                title: "Get Matched",
                desc: "We assign the best professional for you",
                image:
                  "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              },
              {
                step: "03",
                title: "Service Done",
                desc: "Professional arrives and completes the job",
                image:
                  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              },
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Choose UrbanServe?
              </h2>
              <p className="text-gray-600 mb-8">
                We're committed to providing the best home service experience
                with verified professionals and guaranteed satisfaction.
              </p>
              <div className="space-y-4">
                {[
                  "✓ 100% Verified & Background Checked Professionals",
                  "✓ Transparent Pricing - No Hidden Costs",
                  "✓ 24/7 Customer Support",
                  "✓ Free Rescheduling & Cancellation",
                  "✓ Quality Work Guarantee",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <button className="mt-8 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                Learn More
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Service"
                className="rounded-2xl h-80 object-cover"
              />
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Service"
                  className="rounded-2xl h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1556911073-52527ac437b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Service"
                  className="rounded-2xl h-48 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Customers Say
            </h2>
            <p className="text-gray-600">Don't just take our word for it</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Rahul Sharma",
                rating: 5,
                text: "Excellent service! The plumber arrived on time and fixed the issue quickly. Very professional.",
                image: "https://randomuser.me/api/portraits/men/1.jpg",
              },
              {
                name: "Priya Patel",
                rating: 5,
                text: "Best home service platform. Used it for cleaning and the team did an amazing job. Highly recommend!",
                image: "https://randomuser.me/api/portraits/women/2.jpg",
              },
              {
                name: "Amit Kumar",
                rating: 5,
                text: "Quick response and quality work. The electrician was very knowledgeable and fixed all issues.",
                image: "https://randomuser.me/api/portraits/men/3.jpg",
              },
            ].map((testimonial, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <Star
                          key={j}
                          className="h-4 w-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Experience Quality Service?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust UrbanServe for their
            home service needs
          </p>
          <button className="px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-xl transition-all">
            Book a Service Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                UrbanServe
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                Making home services easy, reliable, and affordable for
                everyone.
              </p>
              <div className="flex gap-4">
                <Facebook className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
                <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
                <Instagram className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
                <Linkedin className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Press
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Cleaning
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Plumbing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Electrical
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Painting
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Safety
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            <p>© 2026 UrbanServe. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
