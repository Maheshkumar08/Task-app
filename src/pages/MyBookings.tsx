import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SkeletonCard from "@/components/SkeletonCard";
import ReviewForm from "@/components/ReviewForm";
import TrackingStatus from "@/components/TrackingStatus";
import { doc, updateDoc } from "firebase/firestore";
import {
  Calendar,
  MapPin,
  User,
  Phone,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronRight,
  Star,
  MessageCircle,
  Receipt,
  Download,
  Filter,
  Search,
  Sparkles,
  Home,
  Briefcase,
  Smile,
  ThumbsUp,
  Calendar as CalendarIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import jsPDF from "jspdf";

interface Booking {
  id: string;
  serviceName: string;
  subServiceName: string;
  vendorName: string;
  address: string;
  phone: string;
  status: string;
  price: number;
  createdAt: any;
  preferredDate?: string;
  preferredTime?: string;
  paymentMethod?: string;
  vendorId?: string;
}

const downloadInvoice = (booking: Booking) => {
  const doc = new jsPDF();

  // 🔹 HEADER
  doc.setFontSize(18);
  doc.text("UrbanServe", 14, 20);

  doc.setFontSize(10);
  doc.text("Service Invoice", 14, 26);

  // 🔹 INVOICE INFO (RIGHT SIDE)
  doc.text(`Invoice ID: ${booking.id}`, 140, 20);
  doc.text(`Date: ${booking.preferredDate}`, 140, 26);

  // 🔹 CLIENT DETAILS
  doc.setFontSize(12);
  doc.text("Bill To:", 14, 40);

  doc.setFontSize(10);
  doc.text(`Name: ${booking.name}`, 14, 46);
  doc.text(`Phone: ${booking.phone}`, 14, 52);
  doc.text(`Address: ${booking.address}`, 14, 58);

  // 🔹 VENDOR DETAILS
  doc.setFontSize(12);
  doc.text("Service Provider:", 140, 40);

  doc.setFontSize(10);
  doc.text(`Name: ${booking.vendorName}`, 140, 46);
  doc.text(`Service: ${booking.serviceName}`, 140, 52);
  doc.text(`Sub-Service: ${booking.subServiceName}`, 140, 58);

  // 🔹 TABLE HEADER
  doc.setFontSize(12);
  doc.text("Service Details", 14, 75);

  doc.setFontSize(10);
  doc.text("Service", 14, 85);
  doc.text("Time Slot", 90, 85);
  doc.text("Amount", 160, 85);

  // LINE
  doc.line(14, 88, 195, 88);

  // 🔹 TABLE DATA
  doc.text(booking.subServiceName, 14, 95);
  doc.text(booking.preferredTime, 90, 95);
  doc.text(`₹${booking.price}`, 160, 95);

  // 🔹 TOTAL SECTION
  doc.line(14, 105, 195, 105);

  doc.setFontSize(12);
  doc.text("Total", 140, 115);
  doc.text(`₹${booking.price}`, 160, 115);

  // 🔹 FOOTER
  doc.setFontSize(10);
  doc.text("Thank you for choosing UrbanServe 🙏", 14, 140);

  doc.save(`invoice-${booking.id}.pdf`);
};
const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [rescheduleBooking, setRescheduleBooking] = useState<Booking | null>(
    null,
  );
  const [cancelBooking, setCancelBooking] = useState<Booking | null>(null);
  const [cancelReason, setCancelReason] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const timeSlots = [
    "9:00 AM - 11:00 AM",
    "11:00 AM - 1:00 PM",
    "2:00 PM - 4:00 PM",
    "4:00 PM - 6:00 PM",
  ];
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "bookings"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc"),
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const bookingsData = snapshot.docs.map(
        (d) => ({ id: d.id, ...d.data() }) as Booking,
      );

      setBookings(bookingsData);
      setFilteredBookings(bookingsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  // Apply filters
  useEffect(() => {
    let filtered = [...bookings];

    if (filterStatus !== "all") {
      filtered = filtered.filter((b) => b.status === filterStatus);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (b) =>
          b.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          b.subServiceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          b.vendorName.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    setFilteredBookings(filtered);
  }, [filterStatus, searchTerm, bookings]);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "completed":
        return {
          color: "bg-green-50 text-green-700 border-green-200",
          icon: CheckCircle,
          label: "Completed",
        };
      case "confirmed":
        return {
          color: "bg-blue-50 text-blue-700 border-blue-200",
          icon: CalendarIcon,
          label: "Confirmed",
        };
      case "pending":
        return {
          color: "bg-yellow-50 text-yellow-700 border-yellow-200",
          icon: Clock,
          label: "Pending",
        };
      case "cancelled":
        return {
          color: "bg-red-50 text-red-700 border-red-200",
          icon: XCircle,
          label: "Cancelled",
        };
      default:
        return {
          color: "bg-gray-50 text-gray-700 border-gray-200",
          icon: AlertCircle,
          label: status,
        };
    }
  };

  const getStatusCount = (status: string) => {
    if (status === "all") return bookings.length;
    return bookings.filter((b) => b.status === status).length;
  };

  const handleCancelBooking = async (booking: Booking) => {
    try {
      await updateDoc(doc(db, "bookings", booking.id), {
        status: "cancelled",
      });

      toast.success("Booking cancelled successfully ❌");
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleReorder = (booking: Booking) => {
    toast.success(`Booking again!`, {
      description: `Redirecting to ${booking.subServiceName}`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-20 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <Home className="h-5 w-5 text-green-600" />
              <span className="text-sm text-gray-600">Home</span>
            </Link>
            <div className="flex-1 text-center">
              <span className="font-bold text-gray-800 text-lg">
                My Bookings
              </span>
            </div>
            <div className="w-16" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total Bookings",
              value: bookings.length,
              icon: Briefcase,
              color: "from-blue-500 to-cyan-500",
            },
            {
              label: "Completed",
              value: getStatusCount("completed"),
              icon: CheckCircle,
              color: "from-green-500 to-emerald-500",
            },
            {
              label: "Upcoming",
              value: getStatusCount("confirmed"),
              icon: Calendar,
              color: "from-purple-500 to-pink-500",
            },
            {
              label: "Cancelled",
              value: getStatusCount("cancelled"),
              icon: XCircle,
              color: "from-red-500 to-orange-500",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className={`bg-gradient-to-r ${stat.color} rounded-2xl p-4 text-white shadow-lg`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <stat.icon className="h-8 w-8 opacity-80" />
              </div>
            </div>
          ))}
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by service or vendor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-12 pl-11 pr-4 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {["all", "confirmed", "pending", "completed", "cancelled"].map(
                (status) => {
                  const config = getStatusConfig(status);
                  return (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                        filterStatus === status
                          ? "bg-green-600 text-white shadow-md"
                          : "bg-white border border-gray-200 text-gray-600 hover:border-green-500"
                      }`}
                    >
                      {status === "all" ? "All" : config.label}
                      <span
                        className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
                          filterStatus === status
                            ? "bg-white/20"
                            : "bg-gray-100"
                        }`}
                      >
                        {getStatusCount(status)}
                      </span>
                    </button>
                  );
                },
              )}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">
              <Calendar className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No bookings found</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm || filterStatus !== "all"
                ? "Try changing your search or filters"
                : "You haven't made any bookings yet"}
            </p>
            {!searchTerm && filterStatus === "all" && (
              <Link to="/">
                <Button className="bg-green-600 hover:bg-green-700">
                  Browse Services
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking, i) => {
              const statusConfig = getStatusConfig(booking.status);
              const StatusIcon = statusConfig.icon;
              const bookingDate = booking.createdAt?.toDate?.() || new Date();

              return (
                <Card
                  key={booking.id}
                  className="rounded-2xl border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden group animate-fade-in"
                  style={{ animationDelay: `${i * 0.05}s` }}
                  onClick={() =>
                    setSelectedBooking(
                      selectedBooking?.id === booking.id ? null : booking,
                    )
                  }
                >
                  <CardContent className="p-0">
                    {/* Main Content */}
                    <div className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex gap-4 flex-1">
                          {/* Icon */}
                          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center shrink-0">
                            <Briefcase className="h-6 w-6 text-green-600" />
                          </div>

                          {/* Details */}
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <h3 className="font-bold text-gray-800 text-lg">
                                {booking.serviceName}
                              </h3>
                              <Badge
                                className={`${statusConfig.color} rounded-full border`}
                              >
                                <StatusIcon className="h-3 w-3 mr-1" />
                                {statusConfig.label}
                              </Badge>
                            </div>
                            <p className="text-gray-600 text-sm mb-1 flex items-center gap-2 flex-wrap">
                              {booking.subServiceName} • {booking.vendorName}
                              {booking.vendorId && (
                                <Link to={`/vendor/${booking.vendorId}`}>
                                  <span className="text-xs border border-green-500 text-green-600 px-2 py-1 rounded-full hover:bg-green-50">
                                    Profile →
                                  </span>
                                </Link>
                              )}
                            </p>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" />
                                {booking.preferredDate ||
                                  bookingDate.toLocaleDateString()}
                              </span>
                              {booking.preferredTime && (
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5" />
                                  {booking.preferredTime}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3.5 w-3.5" />
                                {booking.address.split(",")[0]}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Price and Actions */}
                        <div className="flex items-center gap-4 lg:flex-col lg:items-end">
                          <div className="text-right">
                            <p className="text-2xl font-bold text-green-600">
                              ₹{booking.price}
                            </p>
                            <p className="text-xs text-gray-400">
                              {booking.paymentMethod}
                            </p>
                          </div>
                          <ChevronRight
                            className={`h-5 w-5 text-gray-400 transition-transform lg:hidden ${
                              selectedBooking?.id === booking.id
                                ? "rotate-90"
                                : ""
                            }`}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {selectedBooking?.id === booking.id && (
                      <div className="border-t border-gray-100 bg-gray-50 p-6 animate-fade-in">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                              <User className="h-4 w-4 text-green-600" />
                              Service Details
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-500">
                                  Professional:
                                </span>
                                <span className="font-medium">
                                  {booking.vendorName}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-500">Phone:</span>
                                <span className="font-medium">
                                  {booking.phone}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-500">Address:</span>
                                <span className="font-medium text-right">
                                  {booking.address}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                              <Clock className="h-4 w-4 text-green-600" />
                              Schedule
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-500">
                                  Booked on:
                                </span>
                                <span className="font-medium">
                                  {bookingDate.toLocaleDateString()}
                                </span>
                              </div>
                              {booking.preferredDate && (
                                <div className="flex justify-between">
                                  <span className="text-gray-500">
                                    Service Date:
                                  </span>
                                  <span className="font-medium">
                                    {booking.preferredDate}
                                  </span>
                                </div>
                              )}
                              {booking.preferredTime && (
                                <div className="flex justify-between">
                                  <span className="text-gray-500">
                                    Time Slot:
                                  </span>
                                  <span className="font-medium">
                                    {booking.preferredTime}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <TrackingStatus status={booking.status} />
                        <div className="flex gap-3 mt-6 pt-4 border-t border-gray-200">
                          {/* 🔥 CANCEL + RESCHEDULE (only before completion) */}
                          {booking.status !== "cancelled" &&
                            booking.status !== "completed" && (
                              <>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCancelBooking(booking);
                                  }}
                                  className="border-red-200 text-red-600 hover:bg-red-50"
                                >
                                  <XCircle className="h-4 w-4 mr-2" />
                                  Cancel Booking
                                </Button>

                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setRescheduleBooking(booking);
                                    setNewDate(booking.preferredDate || "");
                                    setNewTime(booking.preferredTime || "");
                                  }}
                                >
                                  📅 Reschedule
                                </Button>
                              </>
                            )}

                          {/* 🔥 INVOICE BUTTON (IMPORTANT FIX) */}
                          {booking.status?.toLowerCase() === "completed" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                downloadInvoice(booking);
                              }}
                            >
                              📄 Invoice
                            </Button>
                          )}

                          {/* 🔥 BOOK AGAIN + REVIEW */}
                          {booking.status?.toLowerCase() === "completed" && (
                            <>
                              <Button
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleReorder(booking);
                                }}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <ThumbsUp className="h-4 w-4 mr-2" />
                                Book Again
                              </Button>

                              <div onClick={(e) => e.stopPropagation()}>
                                <ReviewForm
                                  vendorId={booking.vendorId}
                                  bookingId={booking.id}
                                  userId={user.uid}
                                />
                              </div>
                            </>
                          )}

                          {/* 🔥 SUPPORT */}
                          <Button variant="outline" size="sm">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Contact Support
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {rescheduleBooking && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl w-80">
              <h3 className="font-semibold mb-3">Reschedule Booking</h3>

              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="border p-2 w-full mb-2"
              />

              <select
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="border p-2 w-full mb-2"
              >
                <option value="">Select Time Slot</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>

              <div className="flex gap-2">
                <button
                  onClick={async () => {
                    if (!newDate || !newTime) {
                      toast.error("Select date & time ❌");
                      return;
                    }

                    await updateDoc(doc(db, "bookings", rescheduleBooking.id), {
                      preferredDate: newDate,
                      preferredTime: newTime,
                    });

                    toast.success("Booking rescheduled 📅");

                    setRescheduleBooking(null);
                    setNewDate("");
                    setNewTime("");
                  }}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Save
                </button>

                <button
                  onClick={() => {
                    setRescheduleBooking(null);
                    setNewDate("");
                    setNewTime("");
                  }}
                  className="border px-3 py-1 rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
        {cancelBooking && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl w-80">
              <h3 className="font-semibold mb-3">Cancel Booking</h3>

              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="border p-2 w-full mb-3"
              >
                <option value="">Select reason</option>
                <option value="Too expensive">Too expensive</option>
                <option value="Not needed">Not needed</option>
                <option value="Wrong booking">Wrong booking</option>
              </select>

              <div className="flex gap-2">
                <button
                  onClick={async () => {
                    if (!cancelReason) {
                      toast.error("Select reason ❌");
                      return;
                    }

                    await updateDoc(doc(db, "bookings", cancelBooking.id), {
                      status: "cancelled",
                      cancelReason,
                    });

                    toast.success("Booking cancelled ❌");

                    setCancelBooking(null);
                    setCancelReason("");
                  }}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Confirm
                </button>

                <button
                  onClick={() => {
                    setCancelBooking(null);
                    setCancelReason("");
                  }}
                  className="border px-3 py-1 rounded"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Need Help Section */}
        {bookings.length > 0 && (
          <div className="mt-12 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 text-center">
            <h3 className="font-semibold text-gray-800 mb-2">
              Need help with your booking?
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Our support team is available 24/7
            </p>
            <div className="flex gap-3 justify-center">
              <Button
                variant="outline"
                className="border-green-200 text-green-600"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Chat with Us
              </Button>
              <Button className="bg-green-600 hover:bg-green-700">
                <Phone className="h-4 w-4 mr-2" />
                Call Support
              </Button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default MyBookings;
