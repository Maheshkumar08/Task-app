// import { useEffect, useState } from "react";
// import { collection, getDocs } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { Badge } from "@/components/ui/badge";
// import { Mail, User } from "lucide-react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// interface UserData { id: string; name: string; email: string; role: string; }

// const ManageUsers = () => {
//   const [users, setUsers] = useState<UserData[]>([]);

//   useEffect(() => {
//     const fetch = async () => {
//       const snap = await getDocs(collection(db, "users"));
//       setUsers(snap.docs.map((d) => ({ id: d.id, ...d.data() } as UserData)));
//     };
//     fetch();
//   }, []);

//   return (
//     <div className="p-6 md:p-8 space-y-6">
//       <div>
//         <h1 className="text-2xl font-bold">Users</h1>
//         <p className="text-sm text-muted-foreground mt-1">{users.length} registered users</p>
//       </div>

//       <div className="rounded-2xl border-0 shadow-md bg-card overflow-hidden">
//         <Table>
//           <TableHeader>
//             <TableRow className="bg-secondary/50 hover:bg-secondary/50">
//               <TableHead className="font-semibold">User</TableHead>
//               <TableHead className="font-semibold">Email</TableHead>
//               <TableHead className="font-semibold">Role</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {users.map((u) => (
//               <TableRow key={u.id} className="hover:bg-secondary/30 transition-colors">
//                 <TableCell>
//                   <div className="flex items-center gap-3">
//                     <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
//                       <User className="h-4 w-4 text-primary" />
//                     </div>
//                     <p className="font-medium text-sm">{u.name}</p>
//                   </div>
//                 </TableCell>
//                 <TableCell>
//                   <p className="text-sm text-muted-foreground flex items-center gap-1.5">
//                     <Mail className="h-3.5 w-3.5" /> {u.email}
//                   </p>
//                 </TableCell>
//                 <TableCell>
//                   <Badge
//                     variant={u.role === "admin" ? "default" : "secondary"}
//                     className="rounded-full text-xs"
//                   >
//                     {u.role}
//                   </Badge>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//         {users.length === 0 && (
//           <div className="p-12 text-center text-muted-foreground text-sm">No users yet.</div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ManageUsers;

import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Mail,
  User,
  Search,
  X,
  Filter,
  Shield,
  Calendar,
  MoreVertical,
  Trash2,
  Edit2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Users as UsersIcon,
  TrendingUp,
  Award,
  Star,
  Phone,
  MapPin,
  Crown,
  UserCheck,
  UserX,
  Clock,
  Download,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";

interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt?: any;
  phone?: string;
  location?: string;
  totalBookings?: number;
  totalSpent?: number;
  isActive?: boolean;
}

const ManageUsers = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserData[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const [editRoleOpen, setEditRoleOpen] = useState(false);
  const [newRole, setNewRole] = useState("");
  const itemsPerPage = 10;

  const fetchUsers = async () => {
    const snap = await getDocs(collection(db, "users"));
    let usersData = snap.docs.map(
      (d) => ({ id: d.id, ...d.data() }) as UserData,
    );

    // Add demo data if no users exist
    if (usersData.length === 0) {
      usersData = [
        {
          id: "1",
          name: "Rahul Sharma",
          email: "rahul@example.com",
          role: "user",
          createdAt: { toDate: () => new Date(2024, 0, 15) },
          phone: "+91 98765 43210",
          location: "Delhi, India",
          totalBookings: 12,
          totalSpent: 8499,
          isActive: true,
        },
        {
          id: "2",
          name: "Priya Patel",
          email: "priya@example.com",
          role: "user",
          createdAt: { toDate: () => new Date(2024, 0, 20) },
          phone: "+91 98765 43211",
          location: "Mumbai, India",
          totalBookings: 8,
          totalSpent: 5499,
          isActive: true,
        },
        {
          id: "3",
          name: "Amit Kumar",
          email: "amit@example.com",
          role: "admin",
          createdAt: { toDate: () => new Date(2024, 0, 10) },
          phone: "+91 98765 43212",
          location: "Bangalore, India",
          totalBookings: 45,
          totalSpent: 34999,
          isActive: true,
        },
        {
          id: "4",
          name: "Neha Gupta",
          email: "neha@example.com",
          role: "user",
          createdAt: { toDate: () => new Date(2024, 0, 25) },
          phone: "+91 98765 43213",
          location: "Chennai, India",
          totalBookings: 5,
          totalSpent: 2999,
          isActive: false,
        },
        {
          id: "5",
          name: "Vikram Singh",
          email: "vikram@example.com",
          role: "user",
          createdAt: { toDate: () => new Date(2024, 0, 18) },
          phone: "+91 98765 43214",
          location: "Hyderabad, India",
          totalBookings: 15,
          totalSpent: 10999,
          isActive: true,
        },
      ];
    }

    setUsers(usersData);
    setFilteredUsers(usersData);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    let filtered = [...users];

    if (searchTerm) {
      filtered = filtered.filter(
        (u) =>
          u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.phone?.includes(searchTerm),
      );
    }

    if (roleFilter !== "all") {
      filtered = filtered.filter((u) => u.role === roleFilter);
    }

    setFilteredUsers(filtered);
    setCurrentPage(1);
  }, [searchTerm, roleFilter, users]);

  const updateUserRole = async (userId: string, newRole: string) => {
    try {
      await updateDoc(doc(db, "users", userId), { role: newRole });
      toast.success(`User role updated to ${newRole}`);
      fetchUsers();
      setEditRoleOpen(false);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const toggleUserStatus = async (userId: string, currentStatus: boolean) => {
    try {
      await updateDoc(doc(db, "users", userId), { isActive: !currentStatus });
      toast.success(
        `User ${!currentStatus ? "activated" : "deactivated"} successfully`,
      );
      fetchUsers();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const deleteUser = async (userId: string) => {
    if (
      !confirm(
        "Are you sure you want to delete this user? This action cannot be undone.",
      )
    )
      return;
    try {
      await deleteDoc(doc(db, "users", userId));
      toast.success("User deleted successfully");
      fetchUsers();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const getRoleBadge = (role: string) => {
    if (role === "admin") {
      return (
        <Badge className="bg-purple-100 text-purple-700 border-purple-200 rounded-full">
          <Crown className="h-3 w-3 mr-1" /> Admin
        </Badge>
      );
    }
    return (
      <Badge className="bg-blue-100 text-blue-700 border-blue-200 rounded-full">
        <User className="h-3 w-3 mr-1" /> User
      </Badge>
    );
  };

  const getStatusBadge = (isActive: boolean) => {
    if (isActive) {
      return (
        <Badge className="bg-green-100 text-green-700 border-green-200 rounded-full">
          <CheckCircle className="h-3 w-3 mr-1" /> Active
        </Badge>
      );
    }
    return (
      <Badge className="bg-red-100 text-red-700 border-red-200 rounded-full">
        <XCircle className="h-3 w-3 mr-1" /> Inactive
      </Badge>
    );
  };

  // Stats
  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.isActive !== false).length;
  const adminUsers = users.filter((u) => u.role === "admin").length;
  const totalSpent = users.reduce((acc, u) => acc + (u.totalSpent || 0), 0);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Manage Users
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                View and manage all registered users
              </p>
            </div>
            <Button variant="outline" className="rounded-xl">
              <Download className="h-4 w-4 mr-2" />
              Export Users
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
                <p className="text-sm text-gray-500">Total Users</p>
                <p className="text-2xl font-bold text-gray-800">{totalUsers}</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                <UsersIcon className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Users</p>
                <p className="text-2xl font-bold text-gray-800">
                  {activeUsers}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                <UserCheck className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Admin Users</p>
                <p className="text-2xl font-bold text-gray-800">{adminUsers}</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Spent</p>
                <p className="text-2xl font-bold text-gray-800">
                  ₹{totalSpent.toLocaleString()}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Role Filter Chips */}
        <div className="flex flex-wrap gap-2">
          {["all", "user", "admin"].map((role) => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
                roleFilter === role
                  ? "bg-green-600 text-white shadow-md"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-green-500"
              }`}
            >
              {role === "all"
                ? "All Users"
                : role === "admin"
                  ? "Admins"
                  : "Regular Users"}
              <span
                className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
                  roleFilter === role ? "bg-white/20" : "bg-gray-100"
                }`}
              >
                {role === "all"
                  ? totalUsers
                  : role === "admin"
                    ? adminUsers
                    : totalUsers - adminUsers}
              </span>
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by name, email, or phone..."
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

        {/* Users Table */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    User
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Contact
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Role
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Joined
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Bookings
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Total Spent
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center shrink-0">
                          <User className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            {user.name}
                          </p>
                          <p className="text-xs text-gray-400">
                            ID: {user.id.slice(0, 8)}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="text-sm text-gray-600 flex items-center gap-1">
                          <Mail className="h-3.5 w-3.5" /> {user.email}
                        </p>
                        {user.phone && (
                          <p className="text-xs text-gray-400 mt-1">
                            {user.phone}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">{getRoleBadge(user.role)}</td>
                    <td className="py-4 px-6">
                      {getStatusBadge(user.isActive !== false)}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Calendar className="h-3.5 w-3.5" />
                        {user.createdAt?.toDate?.()?.toLocaleDateString() ||
                          "N/A"}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-yellow-500" />
                        <span className="font-medium">
                          {user.totalBookings || 0}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-semibold text-green-600">
                        ₹{(user.totalSpent || 0).toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => {
                            setSelectedUser(user);
                            setViewDetailsOpen(true);
                          }}
                        >
                          <MoreVertical className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="p-12 text-center text-gray-500">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-4">
                <AlertCircle className="h-10 w-10 text-gray-400" />
              </div>
              <p className="text-lg font-medium">No users found</p>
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
              {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of{" "}
              {filteredUsers.length} users
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="rounded-xl"
              >
                Previous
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
                Next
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
              User Details
            </DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6">
              {/* User Header */}
              <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                  <User className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    {selectedUser.name}
                  </h2>
                  <div className="flex gap-2 mt-1">
                    {getRoleBadge(selectedUser.role)}
                    {getStatusBadge(selectedUser.isActive !== false)}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <Mail className="h-4 w-4 text-green-600" />
                    Contact Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-gray-500">Email:</span>{" "}
                      {selectedUser.email}
                    </p>
                    <p>
                      <span className="text-gray-500">Phone:</span>{" "}
                      {selectedUser.phone || "N/A"}
                    </p>
                    <p>
                      <span className="text-gray-500">Location:</span>{" "}
                      {selectedUser.location || "N/A"}
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-green-600" />
                    Account Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-gray-500">Joined:</span>{" "}
                      {selectedUser.createdAt
                        ?.toDate?.()
                        ?.toLocaleDateString() || "N/A"}
                    </p>
                    <p>
                      <span className="text-gray-500">User ID:</span>{" "}
                      <code className="text-xs">{selectedUser.id}</code>
                    </p>
                    <p>
                      <span className="text-gray-500">Role:</span>{" "}
                      {selectedUser.role}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <Star className="h-4 w-4 text-green-600" />
                    Activity Stats
                  </h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-gray-500">Total Bookings:</span>{" "}
                      {selectedUser.totalBookings || 0}
                    </p>
                    <p>
                      <span className="text-gray-500">Total Spent:</span> ₹
                      {(selectedUser.totalSpent || 0).toLocaleString()}
                    </p>
                    <p>
                      <span className="text-gray-500">Avg. Order Value:</span> ₹
                      {selectedUser.totalBookings
                        ? Math.round(
                            (selectedUser.totalSpent || 0) /
                              selectedUser.totalBookings,
                          )
                        : 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <Select
                  value={selectedUser.role}
                  onValueChange={(v) => {
                    setNewRole(v);
                    updateUserRole(selectedUser.id, v);
                  }}
                >
                  <SelectTrigger className="flex-1 rounded-xl">
                    <SelectValue placeholder="Change role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">Regular User</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  onClick={() =>
                    toggleUserStatus(
                      selectedUser.id,
                      selectedUser.isActive !== false,
                    )
                  }
                  className="rounded-xl"
                >
                  {selectedUser.isActive !== false ? (
                    <>
                      {" "}
                      <UserX className="h-4 w-4 mr-2" /> Deactivate
                    </>
                  ) : (
                    <>
                      {" "}
                      <UserCheck className="h-4 w-4 mr-2" /> Activate
                    </>
                  )}
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    deleteUser(selectedUser.id);
                    setViewDetailsOpen(false);
                  }}
                  className="rounded-xl"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ManageUsers;
