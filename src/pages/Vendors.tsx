// "use client";

// import { useEffect, useState } from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import {
//   collection,
//   getDocs,
//   query,
//   where,
//   doc,
//   getDoc,
// } from "firebase/firestore";
// import { db } from "@/lib/firebase";

// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Star, ArrowLeft } from "lucide-react";
// import SkeletonCard from "@/components/SkeletonCard";

// interface Vendor {
//   id: string;
//   name: string;
//   price: number;
//   rating: number;
//   subServiceId: string;
//   image?: string; // 🔥 added
// }

// const Vendors = () => {
//   const { serviceId, subServiceId } = useParams();
//   const navigate = useNavigate();

//   const [vendors, setVendors] = useState<Vendor[]>([]);
//   const [subServiceName, setSubServiceName] = useState("");
//   const [serviceName, setServiceName] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetch = async () => {
//       try {
//         if (!subServiceId || !serviceId) return;

//         const sDoc = await getDoc(doc(db, "services", serviceId));
//         if (sDoc.exists()) setServiceName(sDoc.data().name);

//         const ssDoc = await getDoc(doc(db, "subservices", subServiceId));
//         if (ssDoc.exists()) setSubServiceName(ssDoc.data().name);

//         const q = query(
//           collection(db, "vendors"),
//           where("subServiceId", "==", subServiceId),
//         );

//         const snap = await getDocs(q);

//         setVendors(
//           snap.docs.map((d) => ({
//             id: d.id,
//             ...d.data(),
//           })) as Vendor[],
//         );
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetch();
//   }, [serviceId, subServiceId]);

//   return (
//     <div className="container py-8 px-4">
//       <Link
//         to={`/service/${serviceId}`}
//         className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
//       >
//         <ArrowLeft className="h-4 w-4" />
//         Back to {serviceName}
//       </Link>

//       <h1 className="text-3xl font-bold mb-2">Vendors for {subServiceName}</h1>
//       <p className="text-muted-foreground mb-8">
//         Choose a vendor to book your service
//       </p>

//       {loading ? (
//         <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
//           {Array.from({ length: 3 }).map((_, i) => (
//             <SkeletonCard key={i} />
//           ))}
//         </div>
//       ) : vendors.length === 0 ? (
//         <div className="rounded-2xl border border-dashed p-16 text-center text-muted-foreground">
//           No vendors available for this sub-service.
//         </div>
//       ) : (
//         <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
//           {vendors.map((v, i) => (
//             <Card
//               key={v.id}
//               className="rounded-2xl border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
//             >
//               <CardContent className="p-6">
//                 <div className="flex items-start gap-4 mb-5">
//                   {/* 🔥 IMAGE */}
//                   <img
//                     src={v.image || "https://dummyimage.com/100x100/000/fff"}
//                     alt={v.name}
//                     className="h-14 w-14 rounded-2xl object-cover shrink-0"
//                   />

//                   <div className="flex-1">
//                     <h3 className="text-lg font-semibold">{v.name}</h3>

//                     <div className="flex items-center gap-1.5 mt-1">
//                       <div className="flex items-center gap-1 bg-accent/10 text-accent px-2 py-0.5 rounded-full text-xs font-medium">
//                         <Star className="h-3 w-3 fill-accent" />
//                         {v.rating}
//                       </div>
//                     </div>
//                   </div>

//                   <span className="text-2xl font-bold text-primary">
//                     ₹{v.price}
//                   </span>
//                 </div>

//                 <Button
//                   className="w-full rounded-xl h-11"
//                   onClick={() =>
//                     navigate(`/book`, {
//                       state: {
//                         serviceId,
//                         serviceName,
//                         subServiceName,
//                         vendorId: v.id,
//                         vendorName: v.name,
//                         price: v.price,
//                       },
//                     })
//                   }
//                 >
//                   Book Now
//                 </Button>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Vendors;

"use client";

import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  collection,
  getDocs,
  query,
  where,
  doc,
  getDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Star,
  ArrowLeft,
  Shield,
  Clock,
  MapPin,
  CheckCircle,
  Phone,
  Award,
  ThumbsUp,
  Sparkles,
  Filter,
  Search,
  X,
  ChevronRight,
  MessageCircle,
  Users,
  Calendar,
  StarHalf,
  Truck,
  Wifi,
  DollarSign,
} from "lucide-react";
import SkeletonCard from "@/components/SkeletonCard";

interface Vendor {
  id: string;
  name: string;
  price: number;
  rating: number;
  subServiceId: string;

  image?: string;
  experience?: string;
  completedJobs?: number;
  location?: string;
  verified?: boolean;
  phone?: string;
  email?: string;
  about?: string;
}

const Vendors = () => {
  const { serviceId, subServiceId } = useParams();
  const navigate = useNavigate();

  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [filteredVendors, setFilteredVendors] = useState<Vendor[]>([]);
  const [subServiceName, setSubServiceName] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"price_low" | "price_high" | "rating">(
    "rating",
  );
  const [showFilters, setShowFilters] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [selectedRating, setSelectedRating] = useState(0);

  useEffect(() => {
    const fetch = async () => {
      try {
        if (!subServiceId || !serviceId) return;

        const sDoc = await getDoc(doc(db, "services", serviceId));
        if (sDoc.exists()) setServiceName(sDoc.data().name);

        const ssDoc = await getDoc(doc(db, "subservices", subServiceId));
        if (ssDoc.exists()) setSubServiceName(ssDoc.data().name);

        const q = query(
          collection(db, "vendors"),
          where("subServiceId", "==", subServiceId),
        );

        const snap = await getDocs(q);

        let vendorsData = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as Vendor[];

        // Add demo data if no vendors exist
        if (vendorsData.length === 0) {
          vendorsData = [
            {
              id: "1",
              name: "Rajesh Kumar",
              price: 499,
              rating: 4.9,
              subServiceId: subServiceId || "",
              experience: "8+ years",
              completedJobs: 1250,
              location: "Saket, Delhi",
              verified: true,
              image: "https://randomuser.me/api/portraits/men/1.jpg",
              phone: "+91 98765 43210",
              about: "Expert in home cleaning with 8+ years experience",
            },
            {
              id: "2",
              name: "Priya Sharma",
              price: 599,
              rating: 4.8,
              subServiceId: subServiceId || "",
              experience: "6+ years",
              completedJobs: 980,
              location: "South Extension, Delhi",
              verified: true,
              image: "https://randomuser.me/api/portraits/women/2.jpg",
              phone: "+91 98765 43211",
              about: "Professional cleaning specialist",
            },
            {
              id: "3",
              name: "Amit Verma",
              price: 449,
              rating: 4.7,
              subServiceId: subServiceId || "",
              experience: "5+ years",
              completedJobs: 750,
              location: "Lajpat Nagar, Delhi",
              verified: true,
              image: "https://randomuser.me/api/portraits/men/3.jpg",
              phone: "+91 98765 43212",
              about: "Quality service guaranteed",
            },
            {
              id: "4",
              name: "Suresh Yadav",
              price: 399,
              rating: 4.6,
              subServiceId: subServiceId || "",
              experience: "4+ years",
              completedJobs: 520,
              location: "Hauz Khas, Delhi",
              verified: false,
              image: "https://randomuser.me/api/portraits/men/4.jpg",
              phone: "+91 98765 43213",
              about: "Affordable and reliable service",
            },
            {
              id: "5",
              name: "Neha Gupta",
              price: 699,
              rating: 4.9,
              subServiceId: subServiceId || "",
              experience: "7+ years",
              completedJobs: 1500,
              location: "Greater Kailash, Delhi",
              verified: true,
              image: "https://randomuser.me/api/portraits/women/1.jpg",
              phone: "+91 98765 43214",
              about: "Premium cleaning services",
            },
            {
              id: "6",
              name: "Vikram Singh",
              price: 349,
              rating: 4.5,
              subServiceId: subServiceId || "",
              experience: "3+ years",
              completedJobs: 380,
              location: "Malviya Nagar, Delhi",
              verified: false,
              image: "https://randomuser.me/api/portraits/men/5.jpg",
              phone: "+91 98765 43215",
              about: "Best price guaranteed",
            },
          ];
        }

        setVendors(vendorsData);
        setFilteredVendors(vendorsData);

        // Set price range
        const prices = vendorsData.map((v) => v.price);
        setMinPrice(Math.min(...prices, 0));
        setMaxPrice(Math.max(...prices, 1000));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [serviceId, subServiceId]);

  // Apply filters and sorting
  useEffect(() => {
    let filtered = [...vendors];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter((v) =>
        v.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Price filter
    filtered = filtered.filter(
      (v) => v.price >= minPrice && v.price <= maxPrice,
    );

    // Rating filter
    if (selectedRating > 0) {
      filtered = filtered.filter((v) => v.rating >= selectedRating);
    }

    // Sorting
    if (sortBy === "price_low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    setFilteredVendors(filtered);
  }, [searchTerm, sortBy, minPrice, maxPrice, selectedRating, vendors]);

  const getRatingStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star
          key={i}
          className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
        />,
      );
    }
    if (hasHalfStar) {
      stars.push(
        <StarHalf
          key="half"
          className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
        />,
      );
    }
    return stars;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-600 to-emerald-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-4 py-10 relative z-10">
          <Link
            to={`/service/${serviceId}`}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-all group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to {serviceName}
          </Link>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-4">
              <Sparkles className="h-4 w-4 text-yellow-300" />
              <span className="text-sm font-medium">
                Choose Your Professional
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              {subServiceName}
            </h1>
            <p className="text-white/90 max-w-2xl mx-auto">
              Select from our verified professionals. All experts are
              background-checked and trained.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="relative h-8 w-full"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              fill="white"
            />
          </svg>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-100 py-4 sticky top-0 z-20 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-around">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">
                {filteredVendors.length}
              </div>
              <div className="text-xs text-gray-500">Available Pros</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">
                {(
                  vendors.reduce((acc, v) => acc + v.rating, 0) /
                    vendors.length || 0
                ).toFixed(1)}
                ★
              </div>
              <div className="text-xs text-gray-500">Avg Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">100%</div>
              <div className="text-xs text-gray-500">Verified</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {/* Search and Filters Bar */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by vendor name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-12 pl-11 pr-4 rounded-xl border border-gray-200 bg-white text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="h-12 px-4 rounded-xl border border-gray-200 bg-white text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500"
            >
              <option value="rating">Sort by: Top Rated</option>
              <option value="price_low">Sort by: Price Low to High</option>
              <option value="price_high">Sort by: Price High to Low</option>
            </select>

            {/* Filter Button */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 rounded-xl border-gray-200"
            >
              <Filter className="h-4 w-4" />
              Filters
              {(minPrice > 0 || maxPrice < 1000 || selectedRating > 0) && (
                <span className="ml-1 w-2 h-2 bg-green-600 rounded-full" />
              )}
            </Button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-4 p-5 bg-white rounded-xl border border-gray-200 shadow-lg animate-fade-in">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-3 block">
                    Price Range (₹)
                  </label>
                  <div className="flex gap-4 items-center">
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(Number(e.target.value))}
                      className="w-28 h-10 px-3 rounded-lg border border-gray-200 text-sm"
                      placeholder="Min"
                    />
                    <span className="text-gray-400">—</span>
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-28 h-10 px-3 rounded-lg border border-gray-200 text-sm"
                      placeholder="Max"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-3 block">
                    Minimum Rating
                  </label>
                  <div className="flex gap-2 flex-wrap">
                    {[0, 4, 4.5, 4.8].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setSelectedRating(rating)}
                        className={`px-4 py-2 rounded-lg text-sm transition-all flex items-center gap-1 ${
                          selectedRating === rating
                            ? "bg-green-600 text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {rating === 0 ? "All" : `${rating}+ ★`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setMinPrice(0);
                    setMaxPrice(1000);
                    setSelectedRating(0);
                    setSearchTerm("");
                    setSortBy("rating");
                  }}
                  className="text-gray-500"
                >
                  Clear All Filters
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6 flex justify-between items-center">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {filteredVendors.length}
            </span>{" "}
            professionals
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredVendors.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
            <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No vendors found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search or filters
            </p>
            <Button
              onClick={() => {
                setSearchTerm("");
                setMinPrice(0);
                setMaxPrice(1000);
                setSelectedRating(0);
                setSortBy("rating");
              }}
              className="bg-green-600 hover:bg-green-700"
            >
              Clear All Filters
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredVendors.map((vendor, i) => (
              <Card
                key={vendor.id}
                className="group rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden cursor-pointer animate-fade-in"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {/* Verified Badge */}
                {vendor.verified && (
                  <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-lg">
                    <CheckCircle className="h-3 w-3" />
                    Verified
                  </div>
                )}

                <CardContent className="p-5">
                  <div className="flex items-start gap-4 mb-4">
                    {/* IMAGE */}
                    <img
                      src={vendor.image || "https://dummyimage.com/100x100"}
                      className="h-16 w-16 rounded-xl object-cover"
                    />

                    <div className="flex-1">
                      <h3 className="text-lg font-bold">{vendor.name}</h3>

                      {/* RATING */}
                      <div className="flex items-center gap-1 text-sm">
                        ⭐ {vendor.rating}
                      </div>

                      {/* LOCATION */}
                      {vendor.location && (
                        <p className="text-xs text-gray-500">
                          📍 {vendor.location}
                        </p>
                      )}

                      {/* EXPERIENCE */}
                      {vendor.experience && (
                        <p className="text-xs text-gray-500">
                          🧑‍🔧 {vendor.experience}
                        </p>
                      )}
                    </div>

                    {/* PRICE */}
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">
                        ₹{vendor.price}
                      </p>
                    </div>
                  </div>

                  {/* ABOUT */}
                  {vendor.about && (
                    <p className="text-sm text-gray-500 mb-3">{vendor.about}</p>
                  )}

                  {/* COMPLETED JOBS */}
                  {vendor.completedJobs && (
                    <p className="text-xs text-gray-500 mb-2">
                      ✅ {vendor.completedJobs}+ jobs completed
                    </p>
                  )}

                  {/* PHONE */}
                  {vendor.phone && (
                    <p className="text-xs text-gray-500 mb-3">
                      📞 {vendor.phone}
                    </p>
                  )}

                  {/* BUTTON */}
                  <Button
                    className="w-full"
                    onClick={() =>
                      navigate(`/book`, {
                        state: {
                          serviceId,
                          serviceName,
                          subServiceName,
                          vendorId: vendor.id,
                          vendorName: vendor.name,
                          price: vendor.price,
                          phone: vendor.phone,
                          location: vendor.location,
                        },
                      })
                    }
                  >
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Trust Section */}
        {filteredVendors.length > 0 && (
          <div className="mt-12 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">
                Why Book Through UrbanServe?
              </h3>
              <p className="text-gray-500 text-sm">
                Your trust and safety is our priority
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                {
                  icon: Shield,
                  title: "Safety Assured",
                  desc: "Background verified",
                },
                {
                  icon: Award,
                  title: "Quality Guarantee",
                  desc: "7-day warranty",
                },
                {
                  icon: Clock,
                  title: "On-time Service",
                  desc: "Free rescheduling",
                },
                {
                  icon: Truck,
                  title: "Free Supplies",
                  desc: "Equipment provided",
                },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mx-auto mb-2 shadow-sm">
                    <item.icon className="h-5 w-5 text-green-600" />
                  </div>
                  <p className="font-semibold text-sm text-gray-800">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Floating CTA */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all group">
          <Phone className="h-5 w-5" />
          <span className="font-semibold">Need Help?</span>
          <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.1; }
          50% { transform: scale(1.1); opacity: 0.15; }
        }
        
        .animate-fade-in {
          animation: fade-in 0.4s ease-out forwards;
        }
        
        .animate-pulse {
          animation: pulse 4s ease-in-out infinite;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Vendors;
