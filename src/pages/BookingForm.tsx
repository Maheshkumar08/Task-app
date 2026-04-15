import { useState } from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { query, where, getDocs } from "firebase/firestore";
import { useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { toast } from "sonner";
import {
  CheckCircle2,
  Banknote, 
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Home,
  CreditCard,
  Shield,
  Sparkles,
  ArrowLeft,
  ChevronRight,
  Truck,
  Award,
  Star,
  MessageCircle,
  HelpCircle,
  Wallet,
  Lock,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const BookingForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const state = location.state as any;

  const [name, setName] = useState(user?.displayName || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pincode, setPincode] = useState("");
  const [cod, setCod] = useState(true);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [savedAddresses, setSavedAddresses] = useState<any[]>([]);
  if (!state || !user) return <Navigate to="/" />;
  const fetchBookedSlots = async (date: string) => {
    if (!state.vendorId) return;

    const q = query(
      collection(db, "bookings"),
      where("preferredDate", "==", date),
      where("vendorId", "==", state.vendorId),
    );

    const snapshot = await getDocs(q);

    const slots = snapshot.docs.map((doc) => doc.data().preferredTime);
    setBookedSlots(slots);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreeTerms) {
      toast.error("Please agree to the terms and conditions");
      return;
    }

    if (!cod) {
      toast.error("Please select a payment method");
      return;
    }

    if (!preferredDate || !preferredTime) {
      toast.error("Please select preferred date and time");
      return;
    }

    setLoading(true);

    try {
      // 🔥 CHECK SLOT AVAILABILITY
      const q = query(
        collection(db, "bookings"),
        where("preferredDate", "==", preferredDate),
        where("preferredTime", "==", preferredTime),
        where("vendorId", "==", state.vendorId), // ✅ only this
      );

      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        toast.error("This slot is already booked ❌");
        setLoading(false);
        return;
      }

      // ✅ SLOT FREE → CONTINUE BOOKING
      await addDoc(collection(db, "bookings"), {
        userId: user.uid,
        name,
        phone,
        address: `${address}, ${landmark ? landmark + ", " : ""}${pincode}`,
        landmark,
        pincode,
        preferredDate,
        preferredTime,
        additionalNotes,
        serviceName: state.serviceName,
        subServiceName: state.subServiceName,
        vendorName: state.vendorName,
        vendorId: state.vendorId, // ✅ ADD THIS LINE
        price: state.price,
        paymentMethod: "Cash on Delivery",
        status: "confirmed",
        createdAt: Timestamp.now(),
      });

      toast.success("Booking confirmed successfully!");
      navigate("/my-bookings");
    } catch (err: any) {
      toast.error(err.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return;

      const snap = await getDoc(doc(db, "users", user.uid));

      if (snap.exists()) {
        const data = snap.data();

        // ✅ NAME AUTO FILL
        setName(data.name || user.displayName || "");

        // ✅ PHONE AUTO FILL
        setPhone(data.phone || "");

        // ✅ ADDRESS LIST
        const addresses = data.addresses || [];
        setSavedAddresses(addresses);

        // ⭐ DEFAULT ADDRESS AUTO FILL
        const defaultAddr = addresses.find((a: any) => a.isDefault);

        if (defaultAddr) {
          setAddress(defaultAddr.address);
          setLandmark(defaultAddr.landmark);
          setPincode(defaultAddr.pincode);
        }
      } else {
        // first time user
        setName(user.displayName || "");
      }
    };

    fetchUserData();
  }, [user]);

  // Available time slots
  const timeSlots = [
    "9:00 AM - 11:00 AM",
    "11:00 AM - 1:00 PM",
    "1:00 PM - 3:00 PM",
    "3:00 PM - 5:00 PM",
    "5:00 PM - 7:00 PM",
  ];

  // Get tomorrow's date as min date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  // Get date 7 days from now as max date
  const maxDateObj = new Date();
  maxDateObj.setDate(maxDateObj.getDate() + 7);
  const maxDate = maxDateObj.toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16">
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm">Back</span>
            </Link>
            <div className="flex-1 text-center">
              <span className="font-semibold text-gray-800">
                Complete Booking
              </span>
            </div>
            <div className="w-16" />
          </div>
        </div>
      </div>

      <div className="container max-w-4xl py-8 px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Form - 2 columns */}
          <div className="md:col-span-2 space-y-6">
            {/* Progress Steps */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                {[
                  { step: 1, name: "Service", active: true },
                  { step: 2, name: "Details", active: true },
                  { step: 3, name: "Payment", active: true },
                ].map((item, i) => (
                  <div key={i} className="flex items-center flex-1">
                    <div className="text-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto ${
                          item.active
                            ? "bg-green-600 text-white"
                            : "bg-gray-200 text-gray-500"
                        }`}
                      >
                        {item.active ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          item.step
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{item.name}</p>
                    </div>
                    {i < 2 && (
                      <div className="flex-1 h-0.5 mx-4 bg-green-600" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <Card className="rounded-2xl border-0 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl flex items-center gap-2">
                  <User className="h-5 w-5 text-green-600" />
                  Your Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-semibold">
                        Full Name
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          placeholder="Your name"
                          className="rounded-xl h-11 pl-10"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-semibold">
                        Phone Number
                      </Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                          placeholder="9876543210"
                          className="rounded-xl h-11 pl-10"
                        />
                      </div>
                    </div>
                  </div>
                  <select
                    onChange={(e) => {
                      const index = e.target.value;

                      if (index === "") return;

                      const selected = savedAddresses[index];

                      if (selected) {
                        setAddress(selected.address);
                        setLandmark(selected.landmark);
                        setPincode(selected.pincode);
                      }
                    }}
                    className="w-full mb-3 border p-2"
                  >
                    <option>Select saved address</option>
                    {savedAddresses.map((addr, index) => (
                      <option key={index} value={index}>
                        {addr.address}
                      </option>
                    ))}
                  </select>

                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-sm font-semibold">
                      Address
                    </Label>
                    <div className="relative">
                      <Home className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                        placeholder="House/Flat no., Building name, Street"
                        className="rounded-xl pl-10"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="landmark"
                        className="text-sm font-semibold"
                      >
                        Landmark (Optional)
                      </Label>
                      <Input
                        id="landmark"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        placeholder="Near metro station, hospital etc."
                        className="rounded-xl h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="pincode"
                        className="text-sm font-semibold"
                      >
                        Pincode
                      </Label>
                      <Input
                        id="pincode"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        required
                        placeholder="110001"
                        className="rounded-xl h-11"
                      />
                    </div>
                  </div>

                  {/* Date & Time Selection */}
                  <div className="border-t border-gray-100 pt-5 mt-2">
                    <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-green-600" />
                      Schedule Service
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold">
                          Preferred Date
                        </Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <input
                            type="date"
                            value={preferredDate}
                            onChange={(e) => {
                              setPreferredDate(e.target.value);
                              setPreferredTime("");
                              fetchBookedSlots(e.target.value);
                            }}
                            min={minDate}
                            max={maxDate}
                            required
                            className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500"
                          />
                        </div>
                        <p className="text-xs text-gray-400">
                          Select between{" "}
                          {new Date(minDate).toLocaleDateString()} -{" "}
                          {new Date(maxDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold">
                          Preferred Time Slot
                        </Label>
                        <select
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          required
                          className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 bg-white"
                        >
                          <option value="">Select time slot</option>
                          {timeSlots.map((slot) => {
                            const isBooked = bookedSlots.includes(slot);

                            return (
                              <option
                                key={slot}
                                value={slot}
                                disabled={isBooked}
                              >
                                {slot} {isBooked ? "❌ (Booked)" : ""}
                              </option>
                            );
                          })}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div className="space-y-2">
                    <Label htmlFor="notes" className="text-sm font-semibold">
                      Additional Instructions (Optional)
                    </Label>
                    <textarea
                      id="notes"
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      placeholder="Any special requests or instructions for the professional..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 resize-none"
                    />
                  </div>

                  {/* Terms */}
                  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                    <Checkbox
                      id="terms"
                      checked={agreeTerms}
                      onCheckedChange={(v) => setAgreeTerms(!!v)}
                    />
                    <Label
                      htmlFor="terms"
                      className="text-sm text-gray-600 cursor-pointer"
                    >
                      I agree to the{" "}
                      <a href="#" className="text-green-600 hover:underline">
                        Terms & Conditions
                      </a>{" "}
                      and
                      <a
                        href="#"
                        className="text-green-600 hover:underline ml-1"
                      >
                        Cancellation Policy
                      </a>
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full rounded-xl h-12 text-base bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    disabled={loading}
                  >
                    {loading ? (
                      "Confirming..."
                    ) : (
                      <span className="flex items-center gap-2">
                        <Lock className="h-4 w-4" /> Confirm & Book
                      </span>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar - 1 column */}
          <div className="space-y-6">
            {/* Booking Summary */}
            <Card className="rounded-2xl border-0 shadow-sm sticky top-20">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-green-600" />
                  Booking Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Service</span>
                    <span className="font-medium text-gray-800">
                      {state.serviceName}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Sub-service</span>
                    <span className="font-medium text-gray-800">
                      {state.subServiceName}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Professional</span>
                    <span className="font-medium text-gray-800">
                      {state.vendorName}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-800">
                      Total Amount
                    </span>
                    <span className="text-2xl font-bold text-green-600">
                      ₹{state.price}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Inclusive of all taxes
                  </p>
                </div>

                <div className="bg-green-50 rounded-xl p-3 flex items-start gap-2">
                  <Shield className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-green-800">
                      Safety Assured
                    </p>
                    <p className="text-xs text-green-700">
                      Background verified professionals
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="rounded-2xl border-0 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-green-600" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    cod
                      ? "border-green-600 bg-green-50"
                      : "border-gray-200 hover:border-green-300"
                  }`}
                  onClick={() => setCod(true)}
                >
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      cod ? "border-green-600" : "border-gray-300"
                    }`}
                  >
                    {cod && (
                      <div className="w-3 h-3 rounded-full bg-green-600" />
                    )}
                  </div>
                  <Banknote className="h-5 w-5 text-green-600" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">
                      Cash on Delivery
                    </p>
                    <p className="text-xs text-gray-500">
                      Pay when service is completed
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs text-gray-500 justify-center">
                  <Lock className="h-3 w-3" />
                  <span>Secure payment. No extra charges.</span>
                </div>
              </CardContent>
            </Card>

            {/* Help Section */}
            <Card className="rounded-2xl border-0 shadow-sm bg-gradient-to-r from-blue-50 to-cyan-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <HelpCircle className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-800">Need help?</p>
                    <p className="text-xs text-gray-600">
                      Call us at +91 98765 43210
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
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
        
        input[type="date"]::-webkit-calendar-picker-indicator {
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default BookingForm;
