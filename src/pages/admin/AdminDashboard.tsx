import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  Calendar,
  Wrench,
  TrendingUp,
  DollarSign,
  Star,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ShoppingBag,
  UserPlus,
  Activity,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Download,
  Filter,
  Search,
  RefreshCw,
  Bell,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    bookings: 0,
    services: 0,
    revenue: 0,
    vendors: 0,
    avgRating: 0,
  });
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState("week");
  const [bookingTrends, setBookingTrends] = useState<any[]>([]);
  useEffect(() => {
    const fetch = async () => {
      try {
        const [usersSnap, bookingsSnap, servicesSnap, vendorsSnap] =
          await Promise.all([
            getDocs(collection(db, "users")),
            getDocs(collection(db, "bookings")),
            getDocs(collection(db, "services")),
            getDocs(collection(db, "vendors")),
          ]);

        // ✅ Revenue calculate
        let totalRevenue = 0;
        bookingsSnap.forEach((doc) => {
          const data = doc.data();
          totalRevenue += data.price || 0;
        });

        // ✅ Recent bookings
        const bookingsQuery = query(
          collection(db, "bookings"),
          orderBy("createdAt", "desc"),
          limit(5),
        );

        const recentSnap = await getDocs(bookingsQuery);
        const recentData = recentSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // 🔥 GRAPH DATA (FIXED)
        const bookingsByDate: any = {};

        bookingsSnap.forEach((doc) => {
          const data = doc.data();

          if (data.createdAt) {
            const date = data.createdAt.toDate().toLocaleDateString();

            if (!bookingsByDate[date]) {
              bookingsByDate[date] = {
                name: date,
                bookings: 0,
                revenue: 0,
              };
            }

            bookingsByDate[date].bookings += 1;
            bookingsByDate[date].revenue += data.price || 0;
          }
        });

        const chartData = Object.values(bookingsByDate);

        // ✅ SET STATE
        setBookingTrends(chartData);

        setStats({
          users: usersSnap.size,
          bookings: bookingsSnap.size,
          services: servicesSnap.size,
          revenue: totalRevenue,
          vendors: vendorsSnap.size,
          avgRating: 4.8,
        });

        setRecentBookings(recentData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, []);

  // Chart data

  const serviceDistribution = [
    { name: "Cleaning", value: 35, color: "#10b981" },
    { name: "Plumbing", value: 25, color: "#3b82f6" },
    { name: "Electrical", value: 20, color: "#f59e0b" },
    { name: "Beauty", value: 15, color: "#ec4899" },
    { name: "Others", value: 5, color: "#8b5cf6" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge className="bg-green-100 text-green-700 border-green-200">
            <CheckCircle className="h-3 w-3 mr-1" /> Completed
          </Badge>
        );
      case "confirmed":
        return (
          <Badge className="bg-blue-100 text-blue-700 border-blue-200">
            <Clock className="h-3 w-3 mr-1" /> Confirmed
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">
            <AlertCircle className="h-3 w-3 mr-1" /> Pending
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const statCards = [
    {
      label: "Total Users",
      value: stats.users,
      icon: Users,
      change: "+12%",
      color: "from-blue-500 to-cyan-500",
      iconColor: "text-blue-600",
    },
    {
      label: "Total Bookings",
      value: stats.bookings,
      icon: Calendar,
      change: "+23%",
      color: "from-green-500 to-emerald-500",
      iconColor: "text-green-600",
    },
    {
      label: "Total Services",
      value: stats.services,
      icon: Wrench,
      change: "+8%",
      color: "from-purple-500 to-pink-500",
      iconColor: "text-purple-600",
    },
    {
      label: "Total Revenue",
      value: `₹${(stats.revenue / 1000).toFixed(0)}K`,
      icon: DollarSign,
      change: "+18%",
      color: "from-orange-500 to-red-500",
      iconColor: "text-orange-600",
    },
    {
      label: "Active Vendors",
      value: stats.vendors,
      icon: ShoppingBag,
      change: "+15%",
      color: "from-teal-500 to-green-500",
      iconColor: "text-teal-600",
    },
    {
      label: "Avg Rating",
      value: stats.avgRating,
      icon: Star,
      change: "+0.2",
      color: "from-yellow-500 to-amber-500",
      iconColor: "text-yellow-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Welcome back! Here's what's happening with your business.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="rounded-xl">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="icon" className="rounded-xl">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-xl">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Period Selector */}
        <div className="flex gap-2">
          {["today", "week", "month", "year"].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
                selectedPeriod === period
                  ? "bg-green-600 text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              {period}
            </button>
          ))}
          <Button variant="outline" size="icon" className="ml-auto rounded-xl">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
          {statCards.map((card, i) => (
            <Card
              key={i}
              className="rounded-2xl border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`h-10 w-10 rounded-xl bg-gradient-to-br ${card.color} bg-opacity-10 flex items-center justify-center`}
                  >
                    <card.icon className={`h-5 w-5 ${card.iconColor}`} />
                  </div>
                  <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    {card.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-800">{card.value}</p>
                <p className="text-xs text-gray-500 mt-1">{card.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Booking Trends Chart */}
          <Card className="rounded-2xl border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Booking Trends
                  </h3>
                  <p className="text-xs text-gray-500">Last 7 days</p>
                </div>
                <Activity className="h-5 w-5 text-gray-400" />
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={bookingTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                  <YAxis stroke="#9ca3af" fontSize={12} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="bookings"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ fill: "#10b981", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Service Distribution Pie Chart */}
          <Card className="rounded-2xl border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Service Distribution
                  </h3>
                  <p className="text-xs text-gray-500">By booking volume</p>
                </div>
                <PieChart className="h-5 w-5 text-gray-400" />
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={serviceDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    labelLine={false}
                  >
                    {serviceDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Revenue Chart */}
        <Card className="rounded-2xl border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-800">
                  Revenue Overview
                </h3>
                <p className="text-xs text-gray-500">Last 7 days (₹)</p>
              </div>
              <TrendingUp className="h-5 w-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={bookingTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip formatter={(value) => [`₹${value}`, "Revenue"]} />
                <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Bookings Table */}
        <Card className="rounded-2xl border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-800">Recent Bookings</h3>
                <p className="text-xs text-gray-500">
                  Latest customer bookings
                </p>
              </div>
              <Button variant="ghost" size="sm" className="text-green-600">
                View All
                <Eye className="h-4 w-4 ml-2" />
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2 text-xs font-semibold text-gray-500">
                      Service
                    </th>
                    <th className="text-left py-3 px-2 text-xs font-semibold text-gray-500">
                      Customer
                    </th>
                    <th className="text-left py-3 px-2 text-xs font-semibold text-gray-500">
                      Amount
                    </th>
                    <th className="text-left py-3 px-2 text-xs font-semibold text-gray-500">
                      Status
                    </th>
                    <th className="text-left py-3 px-2 text-xs font-semibold text-gray-500">
                      Date
                    </th>
                    <th className="text-right py-3 px-2 text-xs font-semibold text-gray-500">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="text-center py-8 text-gray-500"
                      >
                        No bookings yet
                      </td>
                    </tr>
                  ) : (
                    recentBookings.map((booking, i) => (
                      <tr
                        key={i}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-3 px-2">
                          <p className="font-medium text-gray-800 text-sm">
                            {booking.subServiceName}
                          </p>
                          <p className="text-xs text-gray-400">
                            {booking.serviceName}
                          </p>
                        </td>
                        <td className="py-3 px-2">
                          <p className="text-sm text-gray-700">
                            {booking.name || "Customer"}
                          </p>
                          <p className="text-xs text-gray-400">
                            {booking.phone}
                          </p>
                        </td>
                        <td className="py-3 px-2">
                          <p className="font-semibold text-green-600">
                            ₹{booking.price}
                          </p>
                        </td>
                        <td className="py-3 px-2">
                          {getStatusBadge(booking.status)}
                        </td>
                        <td className="py-3 px-2">
                          <p className="text-sm text-gray-600">
                            {booking.createdAt
                              ?.toDate?.()
                              ?.toLocaleDateString() || "N/A"}
                          </p>
                        </td>
                        <td className="py-3 px-2 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="rounded-2xl border-0 shadow-md bg-gradient-to-r from-blue-50 to-cyan-50">
            <CardContent className="p-6">
              <UserPlus className="h-8 w-8 text-blue-600 mb-3" />
              <h3 className="font-semibold text-gray-800">Add New Service</h3>
              <p className="text-sm text-gray-500 mt-1 mb-4">
                Expand your service catalog
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700 w-full">
                Add Service
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-0 shadow-md bg-gradient-to-r from-green-50 to-emerald-50">
            <CardContent className="p-6">
              <ShoppingBag className="h-8 w-8 text-green-600 mb-3" />
              <h3 className="font-semibold text-gray-800">Add New Vendor</h3>
              <p className="text-sm text-gray-500 mt-1 mb-4">
                Onboard new professionals
              </p>
              <Button className="bg-green-600 hover:bg-green-700 w-full">
                Add Vendor
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-0 shadow-md bg-gradient-to-r from-purple-50 to-pink-50">
            <CardContent className="p-6">
              <Download className="h-8 w-8 text-purple-600 mb-3" />
              <h3 className="font-semibold text-gray-800">Generate Report</h3>
              <p className="text-sm text-gray-500 mt-1 mb-4">
                Download analytics report
              </p>
              <Button className="bg-purple-600 hover:bg-purple-700 w-full">
                Generate
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
