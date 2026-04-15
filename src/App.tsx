import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import AdminLayout from "@/components/AdminLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
import AdminLogin from "@/pages/admin/login";

import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import ServiceDetail from "@/pages/ServiceDetail";
import Vendors from "@/pages/Vendors";
import BookingForm from "@/pages/BookingForm";
import MyBookings from "@/pages/MyBookings";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import ManageServices from "@/pages/admin/ManageServices";
import ManageSubServices from "@/pages/admin/ManageSubServices";
import ManageVendors from "@/pages/admin/ManageVendors";
import ManageBookings from "@/pages/admin/ManageBookings";
import ManageUsers from "@/pages/admin/ManageUsers";
import NotFound from "@/pages/NotFound";
import Profile from "@/pages/Profile";
import VendorProfile from "@/pages/VendorProfile";
import ScrollToTop from "@/components/ScrollToTop";

const queryClient = new QueryClient();

const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ProtectedRoute adminOnly>
    <AdminLayout>{children}</AdminLayout>
  </ProtectedRoute>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public routes */}
            <Route
              path="/"
              element={
                <>
                  <Navbar />
                  <Home />
                </>
              }
            />
            <Route
              path="/login"
              element={
                <>
                  <Navbar />
                  <Login />
                </>
              }
            />
            <Route
              path="/signup"
              element={
                <>
                  <Navbar />
                  <Signup />
                </>
              }
            />

            {/* ✅ SERVICE ROUTES (FIX ADDED HERE) */}
            <Route
              path="/service/:serviceId"
              element={
                <>
                  <Navbar />
                  <ServiceDetail />
                </>
              }
            />
            <Route
              path="/service/:serviceId/sub/:subServiceId"
              element={
                <>
                  <Navbar />
                  <Vendors />
                </>
              }
            />
            <Route
              path="/vendor/:id"
              element={
                <>
                  <Navbar />
                  <VendorProfile />
                </>
              }
            />
            {/* Admin login */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Protected user routes */}
            <Route
              path="/book"
              element={
                <ProtectedRoute>
                  <Navbar />
                  <BookingForm />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-bookings"
              element={
                <ProtectedRoute>
                  <Navbar />
                  <MyBookings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Navbar />
                  <Profile />
                </ProtectedRoute>
              }
            />

            {/* Admin routes */}
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/services"
              element={
                <AdminRoute>
                  <ManageServices />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/subservices"
              element={
                <AdminRoute>
                  <ManageSubServices />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/vendors"
              element={
                <AdminRoute>
                  <ManageVendors />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/bookings"
              element={
                <AdminRoute>
                  <ManageBookings />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <AdminRoute>
                  <ManageUsers />
                </AdminRoute>
              }
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
