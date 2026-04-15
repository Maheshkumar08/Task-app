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
// import { Plus, Trash2 } from "lucide-react";

// interface Service {
//   id: string;
//   name: string;
// }

// interface SubService {
//   id: string;
//   name: string;
//   serviceId: string;
//   image?: string;
// }

// // 🔥 CLOUDINARY UPLOAD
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

// const ManageSubServices = () => {
//   const [services, setServices] = useState<Service[]>([]);
//   const [subServices, setSubServices] = useState<SubService[]>([]);
//   const [name, setName] = useState("");
//   const [serviceId, setServiceId] = useState("");
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [preview, setPreview] = useState("");
//   const [open, setOpen] = useState(false);

//   const fetchAll = async () => {
//     const [s, ss] = await Promise.all([
//       getDocs(collection(db, "services")),
//       getDocs(collection(db, "subservices")),
//     ]);

//     setServices(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Service));

//     setSubServices(
//       ss.docs.map((d) => ({ id: d.id, ...d.data() }) as SubService),
//     );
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

//       await addDoc(collection(db, "subservices"), {
//         name,
//         serviceId,
//         image: imageUrl,
//       });

//       toast.success("Sub-service added");

//       setName("");
//       setServiceId("");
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
//     await deleteDoc(doc(db, "subservices", id));
//     toast.success("Deleted");
//     fetchAll();
//   };

//   const getServiceName = (id: string) =>
//     services.find((s) => s.id === id)?.name || "Unknown";

//   return (
//     <div className="p-6 md:p-8 space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold">Sub-services</h1>
//           <p className="text-sm text-muted-foreground mt-1">
//             Manage sub-service categories
//           </p>
//         </div>

//         <Dialog open={open} onOpenChange={setOpen}>
//           <DialogTrigger asChild>
//             <Button>
//               <Plus className="mr-2 h-4 w-4" /> Add Sub-service
//             </Button>
//           </DialogTrigger>

//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>Add Sub-service</DialogTitle>
//             </DialogHeader>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               {/* Parent */}
//               <div>
//                 <Label>Parent Service</Label>
//                 <Select value={serviceId} onValueChange={setServiceId}>
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select service" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {services.map((s) => (
//                       <SelectItem key={s.id} value={s.id}>
//                         {s.name}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               {/* Name */}
//               <div>
//                 <Label>Name</Label>
//                 <Input
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   required
//                   placeholder="e.g. Deep Cleaning"
//                 />
//               </div>

//               {/* Image Upload */}
//               <div>
//                 <Label>Image</Label>
//                 <Input
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => {
//                     if (e.target.files) {
//                       const file = e.target.files[0];
//                       setImageFile(file);
//                       setPreview(URL.createObjectURL(file));
//                     }
//                   }}
//                 />
//               </div>

//               {/* Preview */}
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
//       <div className="space-y-3">
//         {subServices.map((ss) => (
//           <Card key={ss.id}>
//             <CardContent className="flex items-center justify-between p-4">
//               <div className="flex items-center gap-4">
//                 <img
//                   src={ss.image || "https://dummyimage.com/100x100/000/fff"}
//                   className="h-14 w-14 rounded-lg object-cover"
//                 />

//                 <div>
//                   <p className="font-semibold">{ss.name}</p>
//                   <p className="text-sm text-muted-foreground">
//                     Under: {getServiceName(ss.serviceId)}
//                   </p>
//                 </div>
//               </div>

//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={() => handleDelete(ss.id)}
//               >
//                 <Trash2 className="text-red-500" />
//               </Button>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ManageSubServices;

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
  FolderOpen,
  Eye,
  AlertCircle,
} from "lucide-react";

interface Service {
  id: string;
  name: string;
}

interface SubService {
  id: string;
  name: string;
  serviceId: string;
  image?: string;
  description?: string;
  price?: string;
  duration?: string;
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

const ManageSubServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [subServices, setSubServices] = useState<SubService[]>([]);
  const [filteredSubServices, setFilteredSubServices] = useState<SubService[]>(
    [],
  );
  const [name, setName] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedService, setSelectedService] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const fetchAll = async () => {
    const [s, ss] = await Promise.all([
      getDocs(collection(db, "services")),
      getDocs(collection(db, "subservices")),
    ]);

    setServices(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Service));
    const subServicesData = ss.docs.map(
      (d) => ({ id: d.id, ...d.data() }) as SubService,
    );
    setSubServices(subServicesData);
    setFilteredSubServices(subServicesData);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  useEffect(() => {
    let filtered = [...subServices];

    if (searchTerm) {
      filtered = filtered.filter((ss) =>
        ss.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (selectedService !== "all") {
      filtered = filtered.filter((ss) => ss.serviceId === selectedService);
    }

    setFilteredSubServices(filtered);
    setCurrentPage(1);
  }, [searchTerm, selectedService, subServices]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Please enter sub-service name");
      return;
    }
    if (!serviceId) {
      toast.error("Please select a parent service");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = preview;

      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      if (editId) {
        await updateDoc(doc(db, "subservices", editId), {
          name,
          serviceId,
          description,
          price,
          duration,
          image: imageUrl || "",
          updatedAt: new Date(),
        });
        toast.success("Sub-service updated successfully");
      } else {
        await addDoc(collection(db, "subservices"), {
          name,
          serviceId,
          description,
          price,
          duration,
          image: imageUrl || "",
          createdAt: new Date(),
        });
        toast.success("Sub-service added successfully");
      }

      // Reset form
      setName("");
      setServiceId("");
      setDescription("");
      setPrice("");
      setDuration("");
      setImageFile(null);
      setPreview("");
      setEditId(null);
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
        "Are you sure you want to delete this sub-service? This action cannot be undone.",
      )
    )
      return;
    try {
      await deleteDoc(doc(db, "subservices", id));
      toast.success("Sub-service deleted successfully");
      fetchAll();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleEdit = (subService: SubService) => {
    setEditId(subService.id);
    setName(subService.name);
    setServiceId(subService.serviceId);
    setDescription(subService.description || "");
    setPrice(subService.price || "");
    setDuration(subService.duration || "");
    setPreview(subService.image || "");
    setOpen(true);
  };

  const resetForm = () => {
    setName("");
    setServiceId("");
    setDescription("");
    setPrice("");
    setDuration("");
    setImageFile(null);
    setPreview("");
    setEditId(null);
  };

  const getServiceName = (id: string) =>
    services.find((s) => s.id === id)?.name || "Unknown";

  // Pagination
  const totalPages = Math.ceil(filteredSubServices.length / itemsPerPage);
  const paginatedSubServices = filteredSubServices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // Stats
  const totalSubServices = subServices.length;
  const uniqueServices = new Set(subServices.map((ss) => ss.serviceId)).size;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Manage Sub-Services
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Add, edit, or remove sub-service categories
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
                  Add Sub-Service
                </Button>
              </DialogTrigger>

              <DialogContent className="rounded-2xl max-w-md max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold">
                    {editId ? "Edit Sub-Service" : "Add New Sub-Service"}
                  </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5 mt-4">
                  {/* Parent Service */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">
                      Parent Service *
                    </Label>
                    <Select value={serviceId} onValueChange={setServiceId}>
                      <SelectTrigger className="rounded-xl h-11">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((s) => (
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
                      Sub-Service Name *
                    </Label>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="e.g., Deep Cleaning, AC Repair"
                      className="rounded-xl h-11"
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">
                      Description (Optional)
                    </Label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Brief description of this service"
                      rows={3}
                      className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 resize-none"
                    />
                  </div>

                  {/* Price and Duration */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Price (₹)</Label>
                      <Input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="e.g., 499"
                        className="rounded-xl h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Duration</Label>
                      <Input
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        placeholder="e.g., 2-3 hours"
                        className="rounded-xl h-11"
                      />
                    </div>
                  </div>

                  {/* Image Upload */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">
                      Service Image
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Sub-Services</p>
                <p className="text-2xl font-bold text-gray-800">
                  {totalSubServices}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                <FolderOpen className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Services</p>
                <p className="text-2xl font-bold text-gray-800">
                  {uniqueServices}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Showing</p>
                <p className="text-2xl font-bold text-gray-800">
                  {filteredSubServices.length}
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                <Eye className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search sub-services..."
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
            <Select value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger className="w-48 rounded-xl">
                <SelectValue placeholder="Filter by service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                {services.map((s) => (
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
        {paginatedSubServices.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">
              <AlertCircle className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              No sub-services found
            </h3>
            <p className="text-gray-500 mb-6">
              {searchTerm || selectedService !== "all"
                ? "Try adjusting your search or filters"
                : "Get started by adding your first sub-service"}
            </p>
            {!searchTerm && selectedService === "all" && (
              <Button
                onClick={() => setOpen(true)}
                className="bg-gradient-to-r from-green-600 to-emerald-600"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Sub-Service
              </Button>
            )}
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {paginatedSubServices.map((subService) => (
              <Card
                key={subService.id}
                className="group rounded-2xl border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={
                      subService.image ||
                      "https://dummyimage.com/400x300/cccccc/ffffff&text=No+Image"
                    }
                    alt={subService.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-green-600 text-white text-xs">
                      {getServiceName(subService.serviceId)}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-800">
                    {subService.name}
                  </h3>
                  {subService.price && (
                    <p className="text-green-600 font-bold text-sm mt-1">
                      ₹{subService.price}
                    </p>
                  )}
                  {subService.duration && (
                    <p className="text-xs text-gray-500 mt-1">
                      {subService.duration}
                    </p>
                  )}
                  <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(subService)}
                      className="flex-1 rounded-lg"
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(subService.id)}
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
                    Parent Service
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Price
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Duration
                  </th>
                  <th className="text-right py-4 px-6 text-xs font-semibold text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedSubServices.map((subService) => (
                  <tr
                    key={subService.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-6">
                      <img
                        src={
                          subService.image ||
                          "https://dummyimage.com/100x100/cccccc/ffffff&text=No+Image"
                        }
                        alt={subService.name}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                    </td>
                    <td className="py-3 px-6">
                      <p className="font-medium text-gray-800">
                        {subService.name}
                      </p>
                    </td>
                    <td className="py-3 px-6">
                      <span className="text-sm text-gray-600">
                        {getServiceName(subService.serviceId)}
                      </span>
                    </td>
                    <td className="py-3 px-6">
                      {subService.price ? (
                        <span className="font-semibold text-green-600">
                          ₹{subService.price}
                        </span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="py-3 px-6">
                      <span className="text-sm text-gray-600">
                        {subService.duration || "—"}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(subService)}
                          className="h-8 w-8 p-0"
                        >
                          <Edit className="h-4 w-4 text-blue-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(subService.id)}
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
              {Math.min(currentPage * itemsPerPage, filteredSubServices.length)}{" "}
              of {filteredSubServices.length} sub-services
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

// Badge component
const Badge = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span
    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${className}`}
  >
    {children}
  </span>
);

export default ManageSubServices;
