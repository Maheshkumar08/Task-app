import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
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
import SkeletonCard from "@/components/SkeletonCard";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Shield,
  Star,
  Wifi,
  Users,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  CreditCard,
  ThumbsUp,
  Award,
} from "lucide-react";

interface SubService {
  id: string;
  name: string;
  serviceId: string;
  price?: string;
  duration?: string;
  rating?: string;
  reviews?: string;
  description?: string;
  image?: string;
}

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const [serviceName, setServiceName] = useState("");
  const [serviceImage, setServiceImage] = useState("");
  const [subServices, setSubServices] = useState<SubService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        if (!serviceId) return;
        const sDoc = await getDoc(doc(db, "services", serviceId));
        if (sDoc.exists()) {
          const data = sDoc.data();
          setServiceName(data.name);
          setServiceImage(data.image || "");
        } else {
          console.log("Service not found");
          setServiceName("Service not found");
        }

        const q = query(
          collection(db, "subservices"),
          where("serviceId", "==", serviceId),
        );
        const snap = await getDocs(q);
        setSubServices(
          snap.docs.map((d) => ({ id: d.id, ...d.data() }) as SubService),
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [serviceId]);

  // Static sub-service data for demo (remove this when you have actual data)
  const demoSubServices: SubService[] =
    subServices.length === 0 && !loading
      ? [
          {
            id: "1",
            name: "Standard Cleaning",
            price: "₹499",
            duration: "2 hours",
            rating: "4.8",
            reviews: "2.3K",
            serviceId: serviceId || "",
            description:
              "Complete home cleaning including floors, windows, and furniture",
          },
          {
            id: "2",
            name: "Deep Cleaning",
            price: "₹999",
            duration: "4 hours",
            rating: "4.9",
            reviews: "5.1K",
            serviceId: serviceId || "",
            description:
              "Intensive cleaning with special attention to corners and appliances",
          },
          {
            id: "3",
            name: "Sofa Cleaning",
            price: "₹699",
            duration: "1.5 hours",
            rating: "4.7",
            reviews: "1.2K",
            serviceId: serviceId || "",
            description: "Professional sofa and upholstery cleaning",
          },
          {
            id: "4",
            name: "Carpet Cleaning",
            price: "₹799",
            duration: "2 hours",
            rating: "4.8",
            reviews: "892",
            serviceId: serviceId || "",
            description: "Deep carpet cleaning with steam technology",
          },
        ]
      : [];

  const displaySubServices =
    subServices.length === 0 && !loading ? demoSubServices : subServices;

  const features = [
    { icon: Shield, text: "Verified Professionals", color: "text-green-600" },
    { icon: Clock, text: "On-time Service", color: "text-blue-600" },
    { icon: Star, text: "Quality Guarantee", color: "text-yellow-600" },
    { icon: CreditCard, text: "Secure Payments", color: "text-purple-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 py-12 relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to services
          </Link>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm">
                  Professional Service
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {serviceName || "Service"}
              </h1>
              <p className="text-white/90 mb-6">
                Choose from our range of professional{" "}
                {serviceName?.toLowerCase()} services. All our professionals are
                verified, trained, and background-checked.
              </p>
              <div className="flex flex-wrap gap-4">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <feature.icon className={`h-4 w-4 ${feature.color}`} />
                    <span className="text-sm text-white/80">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {serviceImage && (
              <div className="hidden md:block">
                <img
                  src={serviceImage}
                  alt={serviceName}
                  className="rounded-2xl shadow-2xl h-64 w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-100 py-4">
        <div className="container mx-auto px-4">
          <div className="flex justify-around">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">50K+</div>
              <div className="text-xs text-gray-500">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">4.8★</div>
              <div className="text-xs text-gray-500">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">24/7</div>
              <div className="text-xs text-gray-500">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Choose Your Service Package
          </h2>
          <p className="text-gray-500">
            Select the perfect package for your needs
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : displaySubServices.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">
              <Sparkles className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              No sub-services available
            </h3>
            <p className="text-gray-500">Check back later for more options</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displaySubServices.map((subService, i) => (
              <Link
                to={`/service/${serviceId}/sub/${subService.id}`}
                key={subService.id}
                className="group"
              >
                <Card className="h-full rounded-2xl border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden">
                  {/* Price Badge */}
                  {subService.price && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-green-600 to-green-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10 shadow-lg">
                      {subService.price}
                    </div>
                  )}

                  <CardContent className="p-6">
                    {/* Icon */}
                    <div className="mb-4 overflow-hidden rounded-xl">
                      <img
                        src={
                          subService.image ||
                          "https://dummyimage.com/300x200/000/fff"
                        }
                        alt={subService.name}
                        className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {subService.name}
                    </h3>

                    {/* Description */}
                    {subService.description && (
                      <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                        {subService.description}
                      </p>
                    )}

                    {/* Details */}
                    <div className="space-y-2 mb-4">
                      {subService.duration && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span>{subService.duration}</span>
                        </div>
                      )}
                      {subService.rating && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{subService.rating} ★</span>
                          <span className="text-gray-400">
                            ({subService.reviews} reviews)
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Book Button */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-green-600 font-semibold text-sm">
                        Book Now
                      </span>
                      <ArrowRight className="h-4 w-4 text-green-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {/* Why Choose Us Section */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Why Choose UrbanServe?
            </h2>
            <p className="text-gray-500">
              We're committed to providing the best service experience
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: "Trained Professionals",
                desc: "All experts are certified and background verified",
              },
              {
                icon: Shield,
                title: "Safety Assured",
                desc: "COVID-19 safety protocols followed strictly",
              },
              {
                icon: ThumbsUp,
                title: "100% Satisfaction",
                desc: "Money-back guarantee if not satisfied",
              },
            ].map((item, i) => (
              <div key={i} className="text-center p-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                q: "How do I book a service?",
                a: "Simply select your preferred service package and choose a convenient time slot.",
              },
              {
                q: "Are the professionals verified?",
                a: "Yes, all our professionals go through strict background verification.",
              },
              {
                q: "What is the cancellation policy?",
                a: "Free cancellation up to 2 hours before the service.",
              },
              {
                q: "Do you provide service warranty?",
                a: "Yes, we provide 7-day service warranty on all repairs.",
              },
            ].map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-800 mb-2">{faq.q}</h4>
                <p className="text-sm text-gray-500">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="mt-12 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-center text-white">
        <h3 className="text-2xl font-bold mb-2">Need help choosing?</h3>
        <p className="text-white/90 mb-4">
          Our experts are here to help you select the right service
        </p>
        <button className="px-6 py-2 bg-white text-green-600 rounded-full font-semibold hover:shadow-lg transition-all">
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default ServiceDetail;
