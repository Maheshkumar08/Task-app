import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  MapPin,
  Phone,
  Calendar,
  Search,
  X,
  Filter,
  Download,
  Eye,
  ChevronLeft,
  ChevronRight,
  Users,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  Star,
  Home,
  Briefcase,
  MessageCircle,
  Mail,
  User,
  Calendar as CalendarIcon,
  Clock as ClockIcon,
  FileText,
  MoreVertical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck } from "lucide-react";
import { onSnapshot } from "firebase/firestore";

interface Booking {
  id: string;
  name: string;
  phone: string;
  address: string;
  serviceName: string;
  subServiceName: string;
  vendorName: string;
  status: string;
  price: number;
  userId: string;
  createdAt: any;
  preferredDate?: string;
  preferredTime?: string;
  additionalNotes?: string;
  email?: string;
  paymentMethod?: string;
}

const ManageBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const itemsPerPage = 10;

  useEffect(() => {
    const q = query(collection(db, "bookings"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const bookingsData = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      })) as Booking[];

      setBookings(bookingsData);
      setFilteredBookings(bookingsData);
    });

    return () => unsubscribe();
  }, []);
  useEffect(() => {
    let filtered = [...bookings];

    if (searchTerm) {
      filtered = filtered.filter(
        (b) =>
          b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          b.phone.includes(searchTerm) ||
          b.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          b.subServiceName.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((b) => b.status === statusFilter);
    }

    setFilteredBookings(filtered);
    setCurrentPage(1);
  }, [searchTerm, statusFilter, bookings]);

  const updateStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, "bookings", id), { status });
      toast.success(`Booking status updated to ${status}`);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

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

      // 🔥 ADD THESE TWO
      case "on_the_way":
        return {
          color: "bg-orange-50 text-orange-700 border-orange-200",
          icon: Truck,
          label: "On the way",
        };

      case "arrived":
        return {
          color: "bg-purple-50 text-purple-700 border-purple-200",
          icon: MapPin,
          label: "Arrived",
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

  // Pagination
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const paginatedBookings = filteredBookings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // Stats
  const totalRevenue = bookings.reduce((acc, b) => acc + b.price, 0);
  const avgOrderValue = (totalRevenue / bookings.length || 0).toFixed(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Manage Bookings
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                View and manage all customer bookings
              </p>
            </div>
            <Button variant="outline" className="rounded-xl">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Bookings</p>
                <p className="text-2xl font-bold text-gray-800">
                  {bookings.length}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-800">
                  ₹{totalRevenue.toLocaleString()}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Average Order Value</p>
                <p className="text-2xl font-bold text-gray-800">
                  ₹{avgOrderValue}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Completion Rate</p>
                <p className="text-2xl font-bold text-gray-800">
                  {(
                    (getStatusCount("completed") / bookings.length) * 100 || 0
                  ).toFixed(0)}
                  %
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Status Filter Chips */}
        <div className="flex flex-wrap gap-2">
          {["all", "confirmed", "pending", "completed", "cancelled"].map(
            (status) => {
              const config = getStatusConfig(status);
              return (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    statusFilter === status
                      ? "bg-green-600 text-white shadow-md"
                      : "bg-white border border-gray-200 text-gray-600 hover:border-green-500"
                  }`}
                >
                  {status === "all" ? "All" : config.label}
                  <span
                    className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
                      statusFilter === status ? "bg-white/20" : "bg-gray-100"
                    }`}
                  >
                    {getStatusCount(status)}
                  </span>
                </button>
              );
            },
          )}
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by name, phone, or service..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-10 rounded-xl h-11"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Booking ID
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Customer
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Service
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Vendor
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Date & Time
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Amount
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedBookings.map((booking) => {
                  const statusConfig = getStatusConfig(booking.status);
                  const StatusIcon = statusConfig.icon;

                  return (
                    <tr
                      key={booking.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <code className="text-xs text-gray-500 font-mono">
                          #{booking.id.slice(0, 8)}
                        </code>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-medium text-gray-800">
                            {booking.name}
                          </p>
                          <p className="text-xs text-gray-400">
                            {booking.phone}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="text-sm font-medium text-gray-800">
                            {booking.serviceName}
                          </p>
                          <p className="text-xs text-gray-400">
                            {booking.subServiceName}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-sm text-gray-600">
                          {booking.vendorName}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="text-sm text-gray-600">
                            {booking.preferredDate || "N/A"}
                          </p>
                          <p className="text-xs text-gray-400">
                            {booking.preferredTime || "N/A"}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-bold text-green-600">
                          ₹{booking.price}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <Badge
                          className={`${statusConfig.color} rounded-full border`}
                        >
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {statusConfig.label}
                        </Badge>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex gap-2">
                          <Select
                            defaultValue={booking.status}
                            onValueChange={(v) => updateStatus(booking.id, v)}
                          >
                            <SelectTrigger className="w-[110px] h-8 text-xs rounded-lg">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="confirmed">
                                Confirmed
                              </SelectItem>

                              {/* 🔥 ADD THESE */}
                              <SelectItem value="on_the_way">
                                On The Way 🚗
                              </SelectItem>
                              <SelectItem value="arrived">
                                Arrived 📍
                              </SelectItem>

                              <SelectItem value="completed">
                                Completed
                              </SelectItem>
                              <SelectItem value="cancelled">
                                Cancelled
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => {
                              setSelectedBooking(booking);
                              setViewDetailsOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4 text-gray-500" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredBookings.length === 0 && (
            <div className="p-12 text-center text-gray-500">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-4">
                <AlertCircle className="h-10 w-10 text-gray-400" />
              </div>
              <p className="text-lg font-medium">No bookings found</p>
              <p className="text-sm mt-1">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-4">
            <p className="text-sm text-gray-500">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, filteredBookings.length)} of{" "}
              {filteredBookings.length} bookings
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="rounded-xl"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`rounded-xl ${currentPage === pageNum ? "bg-green-600" : ""}`}
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
                className="rounded-xl"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* View Details Dialog */}
      <Dialog open={viewDetailsOpen} onOpenChange={setViewDetailsOpen}>
        <DialogContent className="rounded-2xl max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              Booking Details
            </DialogTitle>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <User className="h-4 w-4 text-green-600" />
                    Customer Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-gray-500">Name:</span>{" "}
                      {selectedBooking.name}
                    </p>
                    <p>
                      <span className="text-gray-500">Phone:</span>{" "}
                      {selectedBooking.phone}
                    </p>
                    <p>
                      <span className="text-gray-500">Email:</span>{" "}
                      {selectedBooking.email || "N/A"}
                    </p>
                    <p>
                      <span className="text-gray-500">Address:</span>{" "}
                      {selectedBooking.address}
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-green-600" />
                    Service Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-gray-500">Service:</span>{" "}
                      {selectedBooking.serviceName}
                    </p>
                    <p>
                      <span className="text-gray-500">Sub-service:</span>{" "}
                      {selectedBooking.subServiceName}
                    </p>
                    <p>
                      <span className="text-gray-500">Vendor:</span>{" "}
                      {selectedBooking.vendorName}
                    </p>
                    <p>
                      <span className="text-gray-500">Price:</span> ₹
                      {selectedBooking.price}
                    </p>
                    <p>
                      <span className="text-gray-500">Payment:</span>{" "}
                      {selectedBooking.paymentMethod || "Cash on Delivery"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-green-600" />
                  Schedule
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <p>
                    <span className="text-gray-500">Preferred Date:</span>{" "}
                    {selectedBooking.preferredDate || "N/A"}
                  </p>
                  <p>
                    <span className="text-gray-500">Preferred Time:</span>{" "}
                    {selectedBooking.preferredTime || "N/A"}
                  </p>
                  <p>
                    <span className="text-gray-500">Booked On:</span>{" "}
                    {selectedBooking.createdAt
                      ?.toDate?.()
                      ?.toLocaleDateString() || "N/A"}
                  </p>
                  <p>
                    <span className="text-gray-500">Status:</span>
                    <Badge
                      className={`${getStatusConfig(selectedBooking.status).color} rounded-full ml-2`}
                    >
                      {selectedBooking.status}
                    </Badge>
                  </p>
                </div>
              </div>

              {selectedBooking.additionalNotes && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <FileText className="h-4 w-4 text-green-600" />
                    Additional Notes
                  </h3>
                  <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-xl">
                    {selectedBooking.additionalNotes}
                  </p>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Select
                  defaultValue={selectedBooking.status}
                  onValueChange={(v) => {
                    updateStatus(selectedBooking.id, v);
                    setViewDetailsOpen(false);
                  }}
                >
                  <SelectTrigger className="flex-1 rounded-xl">
                    <SelectValue placeholder="Change status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  onClick={() => setViewDetailsOpen(false)}
                  className="rounded-xl"
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ManageBookings;
