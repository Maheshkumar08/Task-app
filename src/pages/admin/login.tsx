// import { useState } from "react";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth } from "@/lib/firebase";
// import { useNavigate } from "react-router-dom";

// const AdminLogin = () => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       await signInWithEmailAndPassword(auth, email, password);

//       // ✅ redirect to admin dashboard
//       navigate("/admin");
//     } catch (error: any) {
//       console.error(error);

//       if (error.code === "auth/invalid-credential") {
//         alert("Invalid email or password");
//       } else if (error.code === "auth/user-not-found") {
//         alert("User not found");
//       } else {
//         alert("Login failed");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="h-screen flex items-center justify-center bg-gray-50">
//       <form
//         onSubmit={handleLogin}
//         className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm space-y-5"
//       >
//         <h2 className="text-2xl font-bold text-center">Admin Login</h2>

//         <div>
//           <label className="text-sm font-medium">Email</label>
//           <input
//             type="email"
//             required
//             className="mt-1 w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-black"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </div>

//         <div>
//           <label className="text-sm font-medium">Password</label>
//           <input
//             type="password"
//             required
//             className="mt-1 w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-black"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-black text-white py-2 rounded-lg hover:opacity-90 transition"
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AdminLogin;

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import {
  Shield,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  AlertCircle,
  Building,
  Users,
  Settings,
  BarChart3,
} from "lucide-react";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);

      toast.success("Welcome Admin! 🎉", {
        description: "You have successfully logged in to the admin panel.",
      });

      navigate("/admin");
    } catch (error: any) {
      console.error(error);

      if (error.code === "auth/invalid-credential") {
        toast.error("Invalid email or password");
      } else if (error.code === "auth/user-not-found") {
        toast.error("User not found");
      } else if (error.code === "auth/wrong-password") {
        toast.error("Wrong password");
      } else if (error.code === "auth/too-many-requests") {
        toast.error("Too many failed attempts. Please try again later");
      } else {
        toast.error("Login failed. Please try again");
      }
    } finally {
      setLoading(false);
    }
  };

  // Demo admin credentials
  const fillDemoCredentials = () => {
    setEmail("admin@urbanserve.com");
    setPassword("admin123");
    toast.info("Demo credentials filled", {
      description: "Email: admin@urbanserve.com | Password: admin123",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center px-4 py-12">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
          <div className="absolute top-20 left-10 w-20 h-20 border border-white/5 rounded-full" />
          <div className="absolute bottom-20 right-10 w-32 h-32 border border-white/5 rounded-full" />
          <div className="absolute top-1/3 right-1/4 w-16 h-16 border border-white/5 rounded-lg" />
        </div>
      </div>

      <div className="w-full max-w-5xl relative">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side - Admin Brand Section */}
          <div className="hidden md:block space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                <Shield className="h-4 w-4 text-green-400" />
                <span className="text-sm font-medium text-white">
                  Admin Access Only
                </span>
              </div>
              <h1 className="text-4xl font-bold text-white">
                Admin
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
                  Dashboard
                </span>
              </h1>
              <p className="text-gray-300 leading-relaxed">
                Securely access the admin panel to manage services, vendors,
                bookings, and users.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Building className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">Manage Services</p>
                  <p className="text-sm text-gray-400">
                    Add, edit, or remove services
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">Manage Vendors</p>
                  <p className="text-sm text-gray-400">
                    Onboard and manage professionals
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Settings className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">Full Control</p>
                  <p className="text-sm text-gray-400">
                    Complete platform management
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Preview */}
            <div className="grid grid-cols-3 gap-3 pt-4">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10">
                <BarChart3 className="h-5 w-5 text-green-400 mx-auto mb-1" />
                <p className="text-xs text-gray-400">Real-time</p>
                <p className="text-sm font-semibold text-white">Analytics</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10">
                <Users className="h-5 w-5 text-green-400 mx-auto mb-1" />
                <p className="text-xs text-gray-400">User</p>
                <p className="text-sm font-semibold text-white">Management</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10">
                <Shield className="h-5 w-5 text-green-400 mx-auto mb-1" />
                <p className="text-xs text-gray-400">Secure</p>
                <p className="text-sm font-semibold text-white">Access</p>
              </div>
            </div>
          </div>

          {/* Right Side - Admin Login Form */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 p-8">
            <div className="text-center mb-6">
              <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-600 flex items-center justify-center shadow-lg mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Admin Login</h2>
              <p className="text-sm text-gray-300 mt-1">
                Sign in to access the admin panel
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-200">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    required
                    className="w-full rounded-xl border border-white/20 bg-white/5 text-white pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/50 focus:border-transparent transition-all placeholder:text-gray-500"
                    placeholder="admin@urbanserve.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-200">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    className="w-full rounded-xl border border-white/20 bg-white/5 text-white pl-10 pr-10 py-2.5 outline-none focus:ring-2 focus:ring-green-500/50 focus:border-transparent transition-all placeholder:text-gray-500"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400 hover:text-gray-300" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400 hover:text-gray-300" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-white/20 bg-white/5 text-green-600 focus:ring-green-500/50"
                  />
                  <span className="text-sm text-gray-300">Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() =>
                    toast.info("Contact super admin to reset password")
                  }
                  className="text-sm text-green-400 hover:text-green-300 transition"
                >
                  Forgot password?
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2.5 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Logging in...
                  </>
                ) : (
                  <>
                    Login <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              {/* Demo Credentials Button */}
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="w-full bg-white/10 border border-white/20 text-white py-2 rounded-xl font-medium hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="h-4 w-4 text-yellow-400" />
                Use Demo Credentials
              </button>
            </form>

            {/* Security Notice */}
            <div className="mt-6 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-yellow-400 mt-0.5" />
              <p className="text-xs text-yellow-200">
                This area is restricted to authorized personnel only.
                Unauthorized access is prohibited.
              </p>
            </div>

            {/* Back to Home */}
            <div className="mt-6 text-center">
              <Link
                to="/"
                className="text-sm text-gray-400 hover:text-white transition inline-flex items-center gap-1"
              >
                ← Back to Homepage
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        
        .animate-spin {
          animation: spin 0.8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default AdminLogin;
