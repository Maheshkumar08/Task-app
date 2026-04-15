// import { useState, useEffect } from "react";
// import { db } from "@/lib/firebase";
// import { doc, getDoc, setDoc } from "firebase/firestore";
// import { useAuth } from "@/contexts/AuthContext";
// import { toast } from "sonner";

// const Profile = () => {
//   const { user } = useAuth();

//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");

//   const [address, setAddress] = useState("");
//   const [landmark, setLandmark] = useState("");
//   const [pincode, setPincode] = useState("");

//   const [addresses, setAddresses] = useState<any[]>([]);
//   const [editIndex, setEditIndex] = useState<number | null>(null);

//   useEffect(() => {
//     const fetchUser = async () => {
//       if (!user) return;

//       const snap = await getDoc(doc(db, "users", user.uid));

//       if (snap.exists()) {
//         const data = snap.data();

//         setName(data.name || user.displayName || "");
//         setPhone(data.phone || "");
//         setAddresses(data.addresses || []);
//       } else {
//         setName(user.displayName || "");
//       }
//     };

//     fetchUser();
//   }, [user]);

//   // ✅ SAVE PROFILE
//   const saveProfile = async () => {
//     if (!user) return;

//     await setDoc(doc(db, "users", user.uid), { name, phone }, { merge: true });

//     toast.success("Profile updated successfully ✅");
//   };

//   // ✅ ADD / UPDATE ADDRESS
//   const handleSaveAddress = async () => {
//     if (!user || !address) {
//       toast.error("Please enter address ❌");
//       return;
//     }

//     let updated = [...addresses];

//     const newAddress = {
//       address,
//       landmark,
//       pincode,
//       isDefault: addresses.length === 0,
//     };

//     if (editIndex !== null) {
//       updated[editIndex] = newAddress;
//       setEditIndex(null);
//       toast.success("Address updated ✅");
//     } else {
//       updated.push(newAddress);
//       toast.success("Address added ✅");
//     }

//     await setDoc(
//       doc(db, "users", user.uid),
//       { addresses: updated },
//       { merge: true },
//     );

//     setAddresses(updated);
//     setAddress("");
//     setLandmark("");
//     setPincode("");
//   };

//   // ✏️ EDIT
//   const handleEdit = (index: number) => {
//     const a = addresses[index];
//     setAddress(a.address);
//     setLandmark(a.landmark);
//     setPincode(a.pincode);
//     setEditIndex(index);
//   };

//   // ❌ DELETE
//   const handleDelete = async (index: number) => {
//     if (!user) return;

//     const updated = addresses.filter((_, i) => i !== index);

//     await setDoc(
//       doc(db, "users", user.uid),
//       { addresses: updated },
//       { merge: true },
//     );

//     setAddresses(updated);

//     toast.success("Address deleted 🗑️");
//   };

//   // ⭐ DEFAULT
//   const setDefault = async (index: number) => {
//     if (!user) return;

//     const updated = addresses.map((a, i) => ({
//       ...a,
//       isDefault: i === index,
//     }));

//     await setDoc(
//       doc(db, "users", user.uid),
//       { addresses: updated },
//       { merge: true },
//     );

//     setAddresses(updated);

//     toast.success("Default address set ⭐");
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-6 space-y-6">
//       {/* 👤 PROFILE */}
//       <div className="border p-4 rounded-lg">
//         <h2 className="text-xl font-bold mb-3">Profile Info</h2>

//         <p className="text-sm text-gray-500 mb-2">
//           Logged in as: <span className="font-medium">{user?.email}</span>
//         </p>

//         <input
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="border p-2 w-full mb-2"
//         />

//         <input
//           placeholder="Phone Number"
//           value={phone}
//           onChange={(e) => setPhone(e.target.value)}
//           className="border p-2 w-full mb-2"
//         />

//         <button
//           onClick={saveProfile}
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//         >
//           Save Profile
//         </button>
//       </div>

//       {/* 📍 ADDRESS FORM */}
//       <div className="border p-4 rounded-lg">
//         <h2 className="text-lg font-semibold mb-3">Add Address</h2>

//         <input
//           placeholder="Address"
//           value={address}
//           onChange={(e) => setAddress(e.target.value)}
//           className="border p-2 w-full mb-2"
//         />

//         <input
//           placeholder="Landmark (Optional)"
//           value={landmark}
//           onChange={(e) => setLandmark(e.target.value)}
//           className="border p-2 w-full mb-2"
//         />

//         <input
//           placeholder="Pincode"
//           value={pincode}
//           onChange={(e) => setPincode(e.target.value)}
//           className="border p-2 w-full mb-2"
//         />

//         <button
//           onClick={handleSaveAddress}
//           className="bg-green-600 text-white px-4 py-2 rounded"
//         >
//           {editIndex !== null ? "Update Address" : "Add Address"}
//         </button>
//       </div>

//       {/* 📦 ADDRESS LIST */}
//       <div>
//         <h2 className="text-lg font-semibold mb-3">Saved Addresses</h2>

//         {addresses.length === 0 && (
//           <p className="text-gray-400">No saved addresses</p>
//         )}

//         {addresses.map((a, i) => (
//           <div key={i} className="border p-3 mb-2 rounded-lg">
//             <p className="font-semibold">
//               {a.address} {a.isDefault && "⭐"}
//             </p>
//             <p className="text-sm text-gray-500">
//               {a.landmark}, {a.pincode}
//             </p>

//             <div className="flex gap-3 mt-2 text-sm">
//               <button onClick={() => handleEdit(i)} className="text-blue-600">
//                 Edit
//               </button>
//               <button onClick={() => handleDelete(i)} className="text-red-600">
//                 Delete
//               </button>
//               {!a.isDefault && (
//                 <button
//                   onClick={() => setDefault(i)}
//                   className="text-green-600"
//                 >
//                   Set Default
//                 </button>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Profile;

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import {
  User,
  Phone,
  Mail,
  MapPin,
  Plus,
  Edit2,
  Trash2,
  Star,
  CheckCircle,
  Home,
  Building,
  Save,
  X,
} from "lucide-react";

const Profile = () => {
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pincode, setPincode] = useState("");
  const [isSavingAddress, setIsSavingAddress] = useState(false);

  const [addresses, setAddresses] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("info");

  useEffect(() => {
    const fetchUser = async () => {
      if (!user) {
        setIsLoading(false);
        return;
      }

      try {
        const snap = await getDoc(doc(db, "users", user.uid));

        if (snap.exists()) {
          const data = snap.data();
          setName(data.name || user.displayName || "");
          setPhone(data.phone || "");
          setAddresses(data.addresses || []);
        } else {
          setName(user.displayName || "");
          setAddresses([]);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
        toast.error("Failed to load profile data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [user]);

  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
  };

  const validatePincode = (pincode) => {
    const pincodeRegex = /^[0-9]{6}$/;
    return pincodeRegex.test(pincode);
  };

  const saveProfile = async () => {
    if (!user) {
      toast.error("Please login first");
      return;
    }

    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }

    if (phone && !validatePhone(phone)) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }

    setIsSaving(true);
    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          name: name.trim(),
          phone: phone || null,
          updatedAt: new Date().toISOString(),
        },
        { merge: true },
      );
      toast.success("Profile updated successfully ✅");
    } catch (error) {
      console.error("Error saving profile:", error);
      toast.error("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveAddress = async () => {
    if (!user) {
      toast.error("Please login first");
      return;
    }

    if (!address.trim()) {
      toast.error("Please enter address ❌");
      return;
    }

    if (pincode && !validatePincode(pincode)) {
      toast.error("Please enter a valid 6-digit pincode");
      return;
    }

    setIsSavingAddress(true);
    try {
      let updated = [...addresses];

      const newAddress = {
        id:
          editIndex !== null ? addresses[editIndex].id : Date.now().toString(),
        address: address.trim(),
        landmark: landmark.trim(),
        pincode: pincode.trim(),
        isDefault:
          editIndex !== null
            ? addresses[editIndex].isDefault
            : addresses.length === 0,
        createdAt:
          editIndex !== null
            ? addresses[editIndex].createdAt
            : new Date().toISOString(),
      };

      if (editIndex !== null) {
        updated[editIndex] = newAddress;
        toast.success("Address updated ✅");
      } else {
        updated.push(newAddress);
        toast.success("Address added ✅");
      }

      await setDoc(
        doc(db, "users", user.uid),
        { addresses: updated },
        { merge: true },
      );

      setAddresses(updated);
      resetAddressForm();
    } catch (error) {
      console.error("Error saving address:", error);
      toast.error("Failed to save address");
    } finally {
      setIsSavingAddress(false);
    }
  };

  const resetAddressForm = () => {
    setAddress("");
    setLandmark("");
    setPincode("");
    setEditIndex(null);
  };

  const handleCancelEdit = () => {
    resetAddressForm();
  };

  const handleEdit = (index) => {
    const a = addresses[index];
    setAddress(a.address);
    setLandmark(a.landmark);
    setPincode(a.pincode);
    setEditIndex(index);
    setActiveTab("address");
    document
      .getElementById("address-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDelete = async (index) => {
    if (!user) return;

    const addressToDelete = addresses[index];
    const isDeletingDefault = addressToDelete.isDefault;

    let updated = addresses.filter((_, i) => i !== index);

    if (isDeletingDefault && updated.length > 0) {
      updated = updated.map((addr, i) => ({
        ...addr,
        isDefault: i === 0,
      }));
    }

    try {
      await setDoc(
        doc(db, "users", user.uid),
        { addresses: updated },
        { merge: true },
      );
      setAddresses(updated);
      toast.success("Address deleted 🗑️");
    } catch (error) {
      console.error("Error deleting address:", error);
      toast.error("Failed to delete address");
    }
  };

  const setDefault = async (index) => {
    if (!user) return;

    const updated = addresses.map((a, i) => ({
      ...a,
      isDefault: i === index,
    }));

    try {
      await setDoc(
        doc(db, "users", user.uid),
        { addresses: updated },
        { merge: true },
      );
      setAddresses(updated);
      toast.success("Default address set ⭐");
    } catch (error) {
      console.error("Error setting default address:", error);
      toast.error("Failed to set default address");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 font-medium">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Not Logged In
          </h2>
          <p className="text-gray-600">Please login to view your profile</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            My Profile
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your personal information and addresses
          </p>
        </div>

        {/* Tab Navigation for Mobile */}
        <div className="md:hidden flex gap-2 mb-6 bg-white rounded-xl p-1 shadow-sm">
          <button
            onClick={() => setActiveTab("info")}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
              activeTab === "info"
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Personal Info
          </button>
          <button
            onClick={() => setActiveTab("address")}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
              activeTab === "address"
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Addresses ({addresses.length})
          </button>
        </div>

        {/* Main Grid - Side by Side on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT COLUMN - Profile Information */}
          <div
            className={`${activeTab === "info" ? "block" : "hidden md:block"}`}
          >
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">
                    Personal Information
                  </h2>
                </div>
                <p className="text-blue-100 text-sm mt-1">
                  Update your personal details
                </p>
              </div>

              <div className="p-6 space-y-5">
                {/* Email Display */}
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">
                        Email Address
                      </p>
                      <p className="text-gray-800 font-medium">{user?.email}</p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                </div>

                {/* Name Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Phone Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                      }
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Optional but recommended for deliveries
                  </p>
                </div>

                {/* Save Button */}
                <button
                  onClick={saveProfile}
                  disabled={isSaving}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSaving ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Address Management */}
          <div
            className={`${activeTab === "address" ? "block" : "hidden md:block"}`}
          >
            {/* Add Address Form */}
            <div
              id="address-form"
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-300 mb-6"
            >
              <div className="bg-gradient-to-r from-green-600 to-teal-600 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Plus className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">
                    {editIndex !== null ? "Edit Address" : "Add New Address"}
                  </h2>
                </div>
                <p className="text-green-100 text-sm mt-1">
                  {editIndex !== null
                    ? "Modify your existing address"
                    : "Add a new delivery address"}
                </p>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Complete Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <textarea
                      placeholder="House number, street, area, city"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      rows="3"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Landmark
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      placeholder="Nearby landmark (Optional)"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pincode
                  </label>
                  <input
                    type="text"
                    placeholder="6-digit pincode"
                    value={pincode}
                    onChange={(e) =>
                      setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleSaveAddress}
                    disabled={isSavingAddress}
                    className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSavingAddress ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        {editIndex !== null ? (
                          <Edit2 className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                        {editIndex !== null ? "Update Address" : "Add Address"}
                      </>
                    )}
                  </button>
                  {editIndex !== null && (
                    <button
                      onClick={handleCancelEdit}
                      className="px-6 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all flex items-center gap-2 font-medium"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Addresses List */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Home className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">
                    Saved Addresses
                  </h2>
                </div>
                <p className="text-purple-100 text-sm mt-1">
                  {addresses.length} address{addresses.length !== 1 ? "es" : ""}{" "}
                  saved
                </p>
              </div>

              <div className="p-6 max-h-[500px] overflow-y-auto custom-scrollbar">
                {addresses.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MapPin className="w-10 h-10 text-gray-400" />
                    </div>
                    <p className="text-gray-500 font-medium">
                      No saved addresses
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      Add your first address above
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {addresses.map((a, i) => (
                      <div
                        key={a.id || i}
                        className={`group relative rounded-xl p-4 transition-all duration-300 ${
                          a.isDefault
                            ? "bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 shadow-md"
                            : "bg-white border border-gray-200 hover:shadow-lg hover:border-gray-300"
                        }`}
                      >
                        {a.isDefault && (
                          <div className="absolute top-3 right-3">
                            <div className="flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                              <Star className="w-3 h-3 fill-current" />
                              Default
                            </div>
                          </div>
                        )}

                        <div className="pr-24">
                          <p className="font-semibold text-gray-800 text-lg">
                            {a.address}
                          </p>
                          {a.landmark && (
                            <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
                              <Building className="w-3 h-3" />
                              {a.landmark}
                            </p>
                          )}
                          {a.pincode && (
                            <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                              📮 Pincode: {a.pincode}
                            </p>
                          )}
                        </div>

                        <div className="flex gap-3 mt-3 pt-3 border-t border-gray-100">
                          <button
                            onClick={() => handleEdit(i)}
                            className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                          >
                            <Edit2 className="w-3 h-3" />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(i)}
                            className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                            Delete
                          </button>
                          {!a.isDefault && (
                            <button
                              onClick={() => setDefault(i)}
                              className="flex items-center gap-1 text-sm text-amber-600 hover:text-amber-700 font-medium transition-colors"
                            >
                              <Star className="w-3 h-3" />
                              Set Default
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
      `}</style>
    </div>
  );
};

export default Profile;
