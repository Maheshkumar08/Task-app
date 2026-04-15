import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "@/lib/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
} from "firebase/firestore";
import {
  ArrowLeft,
  Star,
  Briefcase,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Award,
  CheckCircle,
  Clock,
  Users,
  ThumbsUp,
  Calendar,
  Shield,
  Truck,
  Wrench,
  Sparkles,
  ChevronRight,
} from "lucide-react";

interface Review {
  rating: number;
  comment: string;
  userName?: string;
  createdAt?: string;
}

const VendorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vendor, setVendor] = useState<any>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [avgRating, setAvgRating] = useState(0);
  const [totalJobs, setTotalJobs] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Vendor details
        const vDoc = await getDoc(doc(db, "vendors", id));
        if (vDoc.exists()) {
          setVendor({ id: vDoc.id, ...vDoc.data() });
        }

        // Reviews
        const reviewQ = query(
          collection(db, "reviews"),
          where("vendorId", "==", id),
        );

        const reviewSnap = await getDocs(reviewQ);
        const reviewData = reviewSnap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as Review[];

        setReviews(reviewData);

        if (reviewData.length > 0) {
          const avg =
            reviewData.reduce((acc, r) => acc + r.rating, 0) /
            reviewData.length;
          setAvgRating(Number(avg.toFixed(1)));
        }

        // Total jobs
        const bookingQ = query(
          collection(db, "bookings"),
          where("vendorId", "==", id),
        );
        const bookingSnap = await getDocs(bookingQ);
        setTotalJobs(bookingSnap.size);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="flex items-center gap-0.5">
        {[...Array(fullStars)].map((_, i) => (
          <Star
            key={`full-${i}`}
            className="w-4 h-4 fill-yellow-400 text-yellow-400"
          />
        ))}
        {hasHalfStar && (
          <div className="relative">
            <Star className="w-4 h-4 text-yellow-400" />
            <div className="absolute inset-0 overflow-hidden w-1/2">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            </div>
          </div>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
        ))}
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 font-medium">
            Loading vendor profile...
          </p>
        </div>
      </div>
    );
  }

  if (!vendor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Briefcase className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Vendor Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The vendor you're looking for doesn't exist
          </p>
          <button
            onClick={() => {
              window.location.href = "/my-bookings";
            }}
            className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-all group"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section with Cover Image */}
      <div className="relative h-64 md:h-80 bg-gradient-to-r from-blue-600 to-indigo-600 overflow-hidden">
        <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>

        {/* Back Button */}
        <button
          onClick={() => navigate("/my-bookings")}
          className="absolute top-4 left-4 z-50 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-all group"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700 group-hover:scale-110 transition-transform" />
        </button>

        {/* Vendor Avatar */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="relative">
            <img
              src={
                vendor.image ||
                "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop"
              }
              alt={vendor.name}
              className="w-36 h-36 md:w-44 md:h-44 rounded-2xl border-4 border-white shadow-xl object-cover bg-white"
              onClick={() => setSelectedImage(vendor.image)}
            />
            {vendor.verified && (
              <div className="absolute -top-2 -right-2 bg-green-500 rounded-full p-1 border-2 border-white">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 pt-20 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Vendor Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Vendor Header */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">
                    {vendor.name}
                  </h1>
                  <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <div className="flex items-center gap-1">
                      <span className="text-2xl font-bold text-yellow-500">
                        {avgRating || "New"}
                      </span>
                      {avgRating > 0 && (
                        <>
                          {renderStars(avgRating)}
                          <span className="text-sm text-gray-500 ml-1">
                            ({reviews.length} reviews)
                          </span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Briefcase className="w-4 h-4" />
                      <span className="text-sm">
                        {totalJobs}+ jobs completed
                      </span>
                    </div>
                  </div>
                </div>

                <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                  Book Now
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-4 border-t">
                <div className="flex items-center gap-3 text-gray-600">
                  <MapPin className="w-5 h-5 text-blue-500" />
                  <span>{vendor.location || "Location not available"}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Phone className="w-5 h-5 text-blue-500" />
                  <span>{vendor.phone || "N/A"}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail className="w-5 h-5 text-blue-500" />
                  <span>{vendor.email || "N/A"}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Award className="w-5 h-5 text-blue-500" />
                  <span>{vendor.experience || "No experience info"}</span>
                </div>
              </div>
            </div>

            {/* About Section */}
            {vendor.about && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-500" />
                  About
                </h2>
                <p className="text-gray-600 leading-relaxed">{vendor.about}</p>
              </div>
            )}

            {/* Services Section */}
            {vendor.services && vendor.services.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-blue-500" />
                  Services Offered
                </h2>
                <div className="flex flex-wrap gap-2">
                  {vendor.services.map((service: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-blue-500" />
                Customer Reviews
                <span className="text-sm font-normal text-gray-500 ml-2">
                  ({reviews.length} reviews)
                </span>
              </h2>

              {reviews.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-10 h-10 text-gray-400" />
                  </div>
                  <p className="text-gray-500 font-medium">No reviews yet</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Be the first to review this vendor
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review, idx) => (
                    <div
                      key={idx}
                      className="border-b last:border-0 pb-4 last:pb-0"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          {renderStars(review.rating)}
                          <span className="font-semibold text-gray-800">
                            {review.userName || "Anonymous Customer"}
                          </span>
                        </div>
                        {review.createdAt && (
                          <span className="text-xs text-gray-400">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm mt-2">
                        {review.comment}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <ThumbsUp className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-400">Helpful</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Stats & Info */}
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Statistics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Star className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Average Rating</p>
                      <p className="text-xl font-bold text-gray-800">
                        {avgRating || "—"}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Total Jobs</p>
                      <p className="text-xl font-bold text-gray-800">
                        {totalJobs}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Total Reviews</p>
                      <p className="text-xl font-bold text-gray-800">
                        {reviews.length}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Quick Info</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="text-gray-600">
                    {vendor.verified
                      ? "Verified Professional"
                      : "Verification Pending"}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Truck className="w-4 h-4 text-blue-600" />
                  <span className="text-gray-600">
                    {vendor.serviceArea || "Service area not specified"}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-purple-600" />
                  <span className="text-gray-600">
                    Member since{" "}
                    {vendor.createdAt
                      ? new Date(vendor.createdAt).getFullYear()
                      : "2024"}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="w-4 h-4 text-orange-600" />
                  <span className="text-gray-600">
                    Response time: {vendor.responseTime || "Within 24 hours"}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 mb-3">
                Book Service
              </button>
              <button className="w-full border-2 border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Vendor"
            className="max-w-full max-h-full object-contain rounded-lg"
          />
          <button
            className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition"
            onClick={() => setSelectedImage(null)}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

export default VendorProfile;
