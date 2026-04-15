import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LogOut,
  Menu,
  X,
  User,
  Calendar,
  MapPin,
  Search,
  ChevronDown,
  Shield,
} from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const { user, userRole, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Mumbai");

  const isAdmin = location.pathname.startsWith("/admin");

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const cities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Pune",
    "Kolkata",
  ];

  if (isAdmin) return null;

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur-xl shadow-sm">
      <div className="container flex h-16 items-center gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-extrabold text-sm">
              U
            </span>
          </div>
          <span className="text-xl font-extrabold tracking-tight hidden sm:block">
            Urban<span className="text-primary">Serve</span>
          </span>
        </Link>

        {/* Location Selector - Desktop */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
            >
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{selectedCity}</span>
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-44">
            {cities.map((city) => (
              <DropdownMenuItem
                key={city}
                onClick={() => setSelectedCity(city)}
                className="cursor-pointer"
              >
                <MapPin className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
                {city}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-md mx-auto">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for services..."
              className="w-full h-9 pl-9 pr-4 rounded-full border bg-secondary/50 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
        </div>

        {/* Right Section - Desktop */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          {user && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/my-bookings")}
              className="text-muted-foreground hover:text-foreground gap-1.5"
            >
              <Calendar className="h-4 w-4" />
              <span className="text-sm">My Bookings</span>
            </Button>
          )}

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full h-9 w-9 bg-primary/10 hover:bg-primary/20"
                >
                  <User className="h-4 w-4 text-primary" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <div className="px-3 py-2">
                  <p className="text-sm font-medium truncate">{user.email}</p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {userRole}
                  </p>
                </div>
                <DropdownMenuSeparator />
                {userRole === "admin" && (
                  <DropdownMenuItem
                    onClick={() => navigate("/admin")}
                    className="cursor-pointer"
                  >
                    <Shield className="h-4 w-4 mr-2" /> Admin Panel
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => navigate("/profile")}
                  className="cursor-pointer"
                >
                  <User className="h-4 w-4 mr-2" /> Profile
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => navigate("/my-bookings")}
                  className="cursor-pointer"
                >
                  <Calendar className="h-4 w-4 mr-2" /> My Bookings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-destructive"
                >
                  <LogOut className="h-4 w-4 mr-2" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/login")}
              >
                Login
              </Button>
              <Button
                size="sm"
                className="rounded-full px-5"
                onClick={() => navigate("/signup")}
              >
                Sign Up
              </Button>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <div className="flex-1 md:hidden" />
        <button
          className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t bg-card p-4 md:hidden space-y-3 animate-fade-in">
          {/* Mobile Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for services..."
              className="w-full h-10 pl-9 pr-4 rounded-full border bg-secondary/50 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Mobile Location */}
          <div className="flex items-center gap-2 px-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-transparent font-medium text-foreground"
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="border-t pt-3 space-y-1">
            <Link
              to="/"
              className="block px-3 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>
            {user && (
              <Link
                to="/my-bookings"
                className="block px-3 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                My Bookings
              </Link>
            )}
            {userRole === "admin" && (
              <Link
                to="/admin"
                className="block px-3 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Admin Panel
              </Link>
            )}
          </div>

          <div className="border-t pt-3">
            {user ? (
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => {
                  handleLogout();
                  setMobileOpen(false);
                }}
              >
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                  onClick={() => {
                    navigate("/login");
                    setMobileOpen(false);
                  }}
                >
                  Login
                </Button>
                <Button
                  size="sm"
                  className="flex-1 rounded-full"
                  onClick={() => {
                    navigate("/signup");
                    setMobileOpen(false);
                  }}
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
