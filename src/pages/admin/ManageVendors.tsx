// "use client";

// import { useEffect, useState } from "react";
// import {
//   collection,
//   getDocs,
//   addDoc,
//   deleteDoc,
//   doc,
// } from "firebase/firestore";
// import { db } from "@/lib/firebase";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Card, CardContent } from "@/components/ui/card";
// import { toast } from "sonner";
// import { Plus, Trash2, Star } from "lucide-react";

// interface SubService {
//   id: string;
//   name: string;
//   serviceId: string;
// }

// interface Vendor {
//   id: string;
//   name: string;
//   price: number;
//   rating: number;
//   subServiceId: string;
//   image?: string; // 🔥 added
// }

// // 🔥 CLOUDINARY
// const uploadImage = async (file: File) => {
//   const formData = new FormData();
//   formData.append("file", file);
//   formData.append("upload_preset", "urban_clone");

//   const res = await fetch(
//     "https://api.cloudinary.com/v1_1/dbudrbqgb/image/upload",
//     {
//       method: "POST",
//       body: formData,
//     },
//   );

//   const data = await res.json();
//   return data.secure_url;
// };

// const ManageVendors = () => {
//   const [subServices, setSubServices] = useState<SubService[]>([]);
//   const [vendors, setVendors] = useState<Vendor[]>([]);
//   const [name, setName] = useState("");
//   const [price, setPrice] = useState("");
//   const [rating, setRating] = useState("");
//   const [subServiceId, setSubServiceId] = useState("");

//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [preview, setPreview] = useState("");

//   const [open, setOpen] = useState(false);

//   const fetchAll = async () => {
//     const [ss, v] = await Promise.all([
//       getDocs(collection(db, "subservices")),
//       getDocs(collection(db, "vendors")),
//     ]);

//     setSubServices(
//       ss.docs.map((d) => ({ id: d.id, ...d.data() }) as SubService),
//     );

//     setVendors(v.docs.map((d) => ({ id: d.id, ...d.data() }) as Vendor));
//   };

//   useEffect(() => {
//     fetchAll();
//   }, []);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     try {
//       let imageUrl = "";

//       if (imageFile) {
//         imageUrl = await uploadImage(imageFile);
//       }

//       await addDoc(collection(db, "vendors"), {
//         name,
//         price: Number(price),
//         rating: Number(rating),
//         subServiceId,
//         image: imageUrl,
//       });

//       toast.success("Vendor added");

//       setName("");
//       setPrice("");
//       setRating("");
//       setSubServiceId("");
//       setImageFile(null);
//       setPreview("");
//       setOpen(false);
//       fetchAll();
//     } catch (err: any) {
//       toast.error(err.message);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (!confirm("Delete?")) return;
//     await deleteDoc(doc(db, "vendors", id));
//     toast.success("Deleted");
//     fetchAll();
//   };

//   const getSSName = (id: string) =>
//     subServices.find((s) => s.id === id)?.name || "Unknown";

//   return (
//     <div className="p-6 md:p-8 space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold">Vendors</h1>
//         </div>

//         <Dialog open={open} onOpenChange={setOpen}>
//           <DialogTrigger asChild>
//             <Button>
//               <Plus className="mr-2 h-4 w-4" /> Add Vendor
//             </Button>
//           </DialogTrigger>

//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>Add Vendor</DialogTitle>
//             </DialogHeader>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               <Select value={subServiceId} onValueChange={setSubServiceId}>
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select sub-service" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {subServices.map((s) => (
//                     <SelectItem key={s.id} value={s.id}>
//                       {s.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>

//               <Input
//                 placeholder="Vendor name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//               />

//               <Input
//                 type="number"
//                 placeholder="Price"
//                 value={price}
//                 onChange={(e) => setPrice(e.target.value)}
//               />

//               <Input
//                 type="number"
//                 placeholder="Rating"
//                 value={rating}
//                 onChange={(e) => setRating(e.target.value)}
//               />

//               {/* IMAGE */}
//               <Input
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => {
//                   if (e.target.files) {
//                     const file = e.target.files[0];
//                     setImageFile(file);
//                     setPreview(URL.createObjectURL(file));
//                   }
//                 }}
//               />

//               {preview && (
//                 <img
//                   src={preview}
//                   className="h-24 w-full object-cover rounded-lg"
//                 />
//               )}

//               <Button type="submit" className="w-full">
//                 Add
//               </Button>
//             </form>
//           </DialogContent>
//         </Dialog>
//       </div>

//       {/* LIST */}
//       <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
//         {vendors.map((v) => (
//           <Card key={v.id}>
//             <CardContent className="p-5 flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <img
//                   src={v.image || "https://dummyimage.com/100x100/000/fff"}
//                   className="h-14 w-14 rounded-xl object-cover"
//                 />

//                 <div>
//                   <p className="font-semibold">{v.name}</p>
//                   <p className="text-sm text-gray-500">
//                     {getSSName(v.subServiceId)}
//                   </p>
//                   <div className="flex gap-2 mt-1">
//                     ₹{v.price} ⭐ {v.rating}
//                   </div>
//                 </div>
//               </div>

//               <Button onClick={() => handleDelete(v.id)}>Delete</Button>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ManageVendors;

"use client";

import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import {
  Plus,
  Trash2,
  Star,
  Search,
  X,
  Edit,
  Image as ImageIcon,
  Upload,
  Sparkles,
  Grid3x3,
  List,
  ChevronLeft,
  ChevronRight,
  Users,
  Award,
  DollarSign,
  TrendingUp,
  Phone,
  Mail,
  MapPin,
  Shield,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

interface SubService {
  id: string;
  name: string;
  serviceId?: string;
}

interface Vendor {
  id: string;
  name: string;
  price: number;
  rating: number;
  subServiceId: string;
  image?: string;
  phone?: string;
  email?: string;
  location?: string;
  experience?: string;
  completedJobs?: number;
  verified?: boolean;
  about?: string;
}

// Cloudinary Upload
const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "urban_clone");

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/dbudrbqgb/image/upload",
    {
      method: "POST",
      body: formData,
    },
  );

  const data = await res.json();
  return data.secure_url;
};

const ManageVendors = () => {
  const [subServices, setSubServices] = useState<SubService[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [filteredVendors, setFilteredVendors] = useState<Vendor[]>([]);

  // Form state
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [rating, setRating] = useState("");
  const [subServiceId, setSubServiceId] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("");
  const [completedJobs, setCompletedJobs] = useState("");
  const [verified, setVerified] = useState(false);
  const [about, setAbout] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  // UI state
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubService, setSelectedSubService] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const fetchAll = async () => {
    const [ss, v] = await Promise.all([
      getDocs(collection(db, "subservices")),
      getDocs(collection(db, "vendors")),
    ]);

    setSubServices(
      ss.docs.map((d) => ({ id: d.id, ...d.data() }) as SubService),
    );

    const vendorsData = v.docs.map(
      (d) => ({ id: d.id, ...d.data() }) as Vendor,
    );

    // Add demo data if no vendors exist
    let finalVendors = vendorsData;
    if (vendorsData.length === 0) {
      const firstSubService = ss.docs[0]?.id || "";
      finalVendors = [
        {
          id: "1",
          name: "Rajesh Kumar",
          price: 499,
          rating: 4.9,
          subServiceId: firstSubService,
          image: "https://randomuser.me/api/portraits/men/1.jpg",
          phone: "+91 98765 43210",
          email: "rajesh@example.com",
          location: "Saket, Delhi",
          experience: "8+ years",
          completedJobs: 1250,
          verified: true,
          about: "Expert professional with 8+ years experience",
        },
        {
          id: "2",
          name: "Priya Sharma",
          price: 599,
          rating: 4.8,
          subServiceId: firstSubService,
          image: "https://randomuser.me/api/portraits/women/2.jpg",
          phone: "+91 98765 43211",
          email: "priya@example.com",
          location: "South Extension, Delhi",
          experience: "6+ years",
          completedJobs: 980,
          verified: true,
          about: "Professional service provider",
        },
        {
          id: "3",
          name: "Amit Verma",
          price: 449,
          rating: 4.7,
          subServiceId: firstSubService,
          image: "https://randomuser.me/api/portraits/men/3.jpg",
          phone: "+91 98765 43212",
          email: "amit@example.com",
          location: "Lajpat Nagar, Delhi",
          experience: "5+ years",
          completedJobs: 750,
          verified: true,
          about: "Quality service guaranteed",
        },
        {
          id: "4",
          name: "Suresh Yadav",
          price: 399,
          rating: 4.6,
          subServiceId: firstSubService,
          image: "https://randomuser.me/api/portraits/men/4.jpg",
          phone: "+91 98765 43213",
          email: "suresh@example.com",
          location: "Hauz Khas, Delhi",
          experience: "4+ years",
          completedJobs: 520,
          verified: false,
          about: "Affordable and reliable",
        },
        {
          id: "5",
          name: "Neha Gupta",
          price: 699,
          rating: 4.9,
          subServiceId: firstSubService,
          image: "https://randomuser.me/api/portraits/women/1.jpg",
          phone: "+91 98765 43214",
          email: "neha@example.com",
          location: "Greater Kailash, Delhi",
          experience: "7+ years",
          completedJobs: 1500,
          verified: true,
          about: "Premium service provider",
        },
        {
          id: "6",
          name: "Vikram Singh",
          price: 349,
          rating: 4.5,
          subServiceId: firstSubService,
          image: "https://randomuser.me/api/portraits/men/5.jpg",
          phone: "+91 98765 43215",
          email: "vikram@example.com",
          location: "Malviya Nagar, Delhi",
          experience: "3+ years",
          completedJobs: 380,
          verified: false,
          about: "Best price guaranteed",
        },
      ];
    }

    setVendors(finalVendors);
    setFilteredVendors(finalVendors);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  useEffect(() => {
    let filtered = [...vendors];

    if (searchTerm) {
      filtered = filtered.filter(
        (v) =>
          v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          v.phone?.includes(searchTerm),
      );
    }

    if (selectedSubService !== "all") {
      filtered = filtered.filter((v) => v.subServiceId === selectedSubService);
    }

    setFilteredVendors(filtered);
    setCurrentPage(1);
  }, [searchTerm, selectedSubService, vendors]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Please enter vendor name");
      return;
    }
    if (!price) {
      toast.error("Please enter price");
      return;
    }
    if (!rating) {
      toast.error("Please enter rating");
      return;
    }
    if (!subServiceId) {
      toast.error("Please select a sub-service");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = preview;

      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      const vendorData = {
        name,
        price: Number(price),
        rating: Number(rating),
        subServiceId,
        phone,
        email,
        location,
        experience,
        completedJobs: completedJobs ? Number(completedJobs) : 0,
        verified,
        about,
        image: imageUrl || "",
      };

      if (editId) {
        await updateDoc(doc(db, "vendors", editId), {
          ...vendorData,
          updatedAt: new Date(),
        });
        toast.success("Vendor updated successfully");
      } else {
        await addDoc(collection(db, "vendors"), {
          ...vendorData,
          createdAt: new Date(),
        });
        toast.success("Vendor added successfully");
      }

      resetForm();
      setOpen(false);
      fetchAll();
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (
      !confirm(
        "Are you sure you want to delete this vendor? This action cannot be undone.",
      )
    )
      return;
    try {
      await deleteDoc(doc(db, "vendors", id));
      toast.success("Vendor deleted successfully");
      fetchAll();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleEdit = (vendor: Vendor) => {
    setEditId(vendor.id);
    setName(vendor.name);
    setPrice(String(vendor.price));
    setRating(String(vendor.rating));
    setSubServiceId(vendor.subServiceId);
    setPhone(vendor.phone || "");
    setEmail(vendor.email || "");
    setLocation(vendor.location || "");
    setExperience(vendor.experience || "");
    setCompletedJobs(String(vendor.completedJobs || ""));
    setVerified(vendor.verified || false);
    setAbout(vendor.about || "");
    setPreview(vendor.image || "");
    setOpen(true);
  };

  const resetForm = () => {
    setName("");
    setPrice("");
    setRating("");
    setSubServiceId("");
    setPhone("");
    setEmail("");
    setLocation("");
    setExperience("");
    setCompletedJobs("");
    setVerified(false);
    setAbout("");
    setImageFile(null);
    setPreview("");
    setEditId(null);
  };

  const getSubServiceName = (id: string) =>
    subServices.find((s) => s.id === id)?.name || "Unknown";

  // Pagination
  const totalPages = Math.ceil(filteredVendors.length / itemsPerPage);
  const paginatedVendors = filteredVendors.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // Stats
  const totalVendors = vendors.length;
  const avgRating = (
    vendors.reduce((acc, v) => acc + v.rating, 0) / totalVendors || 0
  ).toFixed(1);
  const verifiedVendors = vendors.filter((v) => v.verified).length;
  const totalRevenue = vendors.reduce((acc, v) => acc + v.price, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Manage Vendors
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Add, edit, or remove service providers
              </p>
            </div>
            <Dialog
              open={open}
              onOpenChange={(isOpen) => {
                setOpen(isOpen);
                if (!isOpen) resetForm();
              }}
            >
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-xl shadow-md hover:shadow-lg transition-all">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Vendor
                </Button>
              </DialogTrigger>

              <DialogContent className="rounded-2xl max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold">
                    {editId ? "Edit Vendor" : "Add New Vendor"}
                  </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5 mt-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Sub-Service */}
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">
                        Sub-Service *
                      </Label>
                      <Select
                        value={subServiceId}
                        onValueChange={setSubServiceId}
                      >
                        <SelectTrigger className="rounded-xl h-11">
                          <SelectValue placeholder="Select sub-service" />
                        </SelectTrigger>
                        <SelectContent>
                          {subServices.map((s) => (
                            <SelectItem key={s.id} value={s.id}>
                              {s.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Name */}
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">
                        Vendor Name *
                      </Label>
                      <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="rounded-xl h-11"
                      />
                    </div>

                    {/* Price */}
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">
                        Price (₹) *
                      </Label>
                      <Input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="e.g., 499"
                        className="rounded-xl h-11"
                      />
                    </div>

                    {/* Rating */}
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Rating *</Label>
                      <Input
                        type="number"
                        step="0.1"
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                        placeholder="e.g., 4.8"
                        className="rounded-xl h-11"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">
                        Phone Number
                      </Label>
                      <Input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="rounded-xl h-11"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Email</Label>
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="vendor@example.com"
                        className="rounded-xl h-11"
                      />
                    </div>

                    {/* Location */}
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Location</Label>
                      <Input
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="City, Area"
                        className="rounded-xl h-11"
                      />
                    </div>

                    {/* Experience */}
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">
                        Experience
                      </Label>
                      <Input
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        placeholder="e.g., 5+ years"
                        className="rounded-xl h-11"
                      />
                    </div>

                    {/* Completed Jobs */}
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">
                        Completed Jobs
                      </Label>
                      <Input
                        type="number"
                        value={completedJobs}
                        onChange={(e) => setCompletedJobs(e.target.value)}
                        placeholder="e.g., 500"
                        className="rounded-xl h-11"
                      />
                    </div>

                    {/* Verified */}
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">
                        Verification Status
                      </Label>
                      <div className="flex items-center gap-3 h-11">
                        <button
                          type="button"
                          onClick={() => setVerified(true)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            verified
                              ? "bg-green-600 text-white"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          Verified
                        </button>
                        <button
                          type="button"
                          onClick={() => setVerified(false)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            !verified
                              ? "bg-gray-100 text-gray-600"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          Not Verified
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* About */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">About / Bio</Label>
                    <textarea
                      value={about}
                      onChange={(e) => setAbout(e.target.value)}
                      placeholder="Brief description about the vendor..."
                      rows={3}
                      className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 resize-none"
                    />
                  </div>

                  {/* Image Upload */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">
                      Profile Image
                    </Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-green-500 transition-colors cursor-pointer">
                      <input
                        type="file"
                        id="imageUpload"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files) {
                            const file = e.target.files[0];
                            setImageFile(file);
                            setPreview(URL.createObjectURL(file));
                          }
                        }}
                        className="hidden"
                      />
                      <label
                        htmlFor="imageUpload"
                        className="cursor-pointer block"
                      >
                        {preview ? (
                          <div className="relative">
                            <img
                              src={preview}
                              className="h-40 w-full object-cover rounded-lg mx-auto"
                              alt="Preview"
                            />
                            <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                              <Upload className="h-8 w-8 text-white" />
                            </div>
                          </div>
                        ) : (
                          <div className="py-8">
                            <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-500">
                              Click to upload image
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              PNG, JPG, JPEG up to 5MB
                            </p>
                          </div>
                        )}
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setOpen(false)}
                      className="flex-1 rounded-xl"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="flex-1 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600"
                    >
                      {loading ? "Saving..." : editId ? "Update" : "Create"}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Vendors</p>
                <p className="text-2xl font-bold text-gray-800">
                  {totalVendors}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                <Users className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Average Rating</p>
                <p className="text-2xl font-bold text-gray-800">
                  {avgRating} ★
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-yellow-100 to-amber-100 flex items-center justify-center">
                <Star className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Verified Vendors</p>
                <p className="text-2xl font-bold text-gray-800">
                  {verifiedVendors}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Revenue Potential</p>
                <p className="text-2xl font-bold text-gray-800">
                  ₹{totalRevenue.toLocaleString()}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by name or phone..."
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

          <div className="flex gap-2">
            <Select
              value={selectedSubService}
              onValueChange={setSelectedSubService}
            >
              <SelectTrigger className="w-48 rounded-xl">
                <SelectValue placeholder="Filter by service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                {subServices.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="rounded-xl"
            >
              <Grid3x3 className="h-4 w-4 mr-1" />
              Grid
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="rounded-xl"
            >
              <List className="h-4 w-4 mr-1" />
              List
            </Button>
          </div>
        </div>

        {/* Content */}
        {paginatedVendors.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">
              <AlertCircle className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No vendors found</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm || selectedSubService !== "all"
                ? "Try adjusting your search or filters"
                : "Get started by adding your first vendor"}
            </p>
            {!searchTerm && selectedSubService === "all" && (
              <Button
                onClick={() => setOpen(true)}
                className="bg-gradient-to-r from-green-600 to-emerald-600"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Vendor
              </Button>
            )}
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedVendors.map((vendor) => (
              <Card
                key={vendor.id}
                className="group rounded-2xl border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="relative">
                  <div className="h-32 bg-gradient-to-r from-green-600 to-emerald-600" />
                  <div className="absolute -bottom-4 left-4">
                    <img
                      src={
                        vendor.image ||
                        "https://dummyimage.com/100x100/cccccc/ffffff&text=No+Image"
                      }
                      alt={vendor.name}
                      className="h-24 w-24 rounded-2xl object-cover border-4 border-white shadow-lg"
                    />
                  </div>
                  {vendor.verified && (
                    <div className="absolute top-3 right-3 bg-green-600 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Verified
                    </div>
                  )}
                </div>
                <CardContent className="pt-20 p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">
                        {vendor.name}
                      </h3>
                      <p className="text-base text-gray-700">
                        {getSubServiceName(vendor.subServiceId)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">
                        ₹{vendor.price}
                      </p>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{vendor.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-base text-gray-900 font-semibold mb-4">
                    {vendor.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {vendor.location}
                      </span>
                    )}
                    {vendor.experience && (
                      <span className="flex items-center gap-1">
                        <Award className="h-3 w-3" />
                        {vendor.experience}
                      </span>
                    )}
                  </div>

                  {vendor.about && (
                    <p className="text-xs text-gray-500 mb-4 line-clamp-2">
                      {vendor.about}
                    </p>
                  )}

                  <div className="flex gap-2 pt-3 border-t border-gray-100">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(vendor)}
                      className="flex-1 rounded-lg"
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(vendor.id)}
                      className="flex-1 rounded-lg"
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Image
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Name
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Service
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Price
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Rating
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Location
                  </th>
                  <th className="text-right py-4 px-6 text-xs font-semibold text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedVendors.map((vendor) => (
                  <tr
                    key={vendor.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-6">
                      <img
                        src={
                          vendor.image ||
                          "https://dummyimage.com/100x100/cccccc/ffffff&text=No+Image"
                        }
                        alt={vendor.name}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                    </td>
                    <td className="py-3 px-6">
                      <div>
                        <p className="font-medium text-gray-800">
                          {vendor.name}
                        </p>
                        {vendor.phone && (
                          <p className="text-xs text-gray-400">
                            {vendor.phone}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-6">
                      <span className="text-sm text-gray-600">
                        {getSubServiceName(vendor.subServiceId)}
                      </span>
                    </td>
                    <td className="py-3 px-6">
                      <span className="font-semibold text-green-600">
                        ₹{vendor.price}
                      </span>
                    </td>
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{vendor.rating}</span>
                      </div>
                    </td>
                    <td className="py-3 px-6">
                      <span className="text-sm text-gray-600">
                        {vendor.location || "—"}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(vendor)}
                          className="h-8 w-8 p-0"
                        >
                          <Edit className="h-4 w-4 text-blue-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(vendor.id)}
                          className="h-8 w-8 p-0"
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-4">
            <p className="text-sm text-gray-500">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, filteredVendors.length)} of{" "}
              {filteredVendors.length} vendors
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
    </div>
  );
};

export default ManageVendors;
