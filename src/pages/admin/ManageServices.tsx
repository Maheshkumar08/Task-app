// "use client";

// import { useEffect, useState } from "react";
// import {
//   collection,
//   getDocs,
//   addDoc,
//   deleteDoc,
//   doc,
//   updateDoc,
// } from "firebase/firestore";
// import { db } from "@/lib/firebase";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { toast } from "sonner";
// import { Plus, Pencil, Trash2 } from "lucide-react";

// interface Service {
//   id: string;
//   name: string;
//   image: string;
// }

// // 🔥 CLOUDINARY UPLOAD FUNCTION
// const uploadImage = async (file: File) => {
//   const formData = new FormData();
//   formData.append("file", file);
//   formData.append("upload_preset", "urban_clone"); // 👈 apna preset

//   const res = await fetch(
//     "https://api.cloudinary.com/v1_1/dbudrbqgb/image/upload", // 👈 tera cloud name
//     {
//       method: "POST",
//       body: formData,
//     },
//   );

//   const data = await res.json();
//   return data.secure_url;
// };

// const ManageServices = () => {
//   const [services, setServices] = useState<Service[]>([]);
//   const [name, setName] = useState("");
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [preview, setPreview] = useState("");
//   const [editId, setEditId] = useState<string | null>(null);
//   const [open, setOpen] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const fetchServices = async () => {
//     const snap = await getDocs(collection(db, "services"));
//     setServices(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Service));
//   };

//   useEffect(() => {
//     fetchServices();
//   }, []);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       let imageUrl = "";

//       if (imageFile) {
//         imageUrl = await uploadImage(imageFile); // 🔥 Cloudinary use
//       }

//       if (editId) {
//         await updateDoc(doc(db, "services", editId), {
//           name,
//           image: imageUrl || preview,
//         });
//         toast.success("Service updated");
//       } else {
//         await addDoc(collection(db, "services"), {
//           name,
//           image: imageUrl,
//         });
//         toast.success("Service added");
//       }

//       setName("");
//       setImageFile(null);
//       setPreview("");
//       setEditId(null);
//       setOpen(false);
//       fetchServices();
//     } catch (err: any) {
//       toast.error(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (!confirm("Delete this service?")) return;
//     await deleteDoc(doc(db, "services", id));
//     toast.success("Service deleted");
//     fetchServices();
//   };

//   const startEdit = (s: Service) => {
//     setEditId(s.id);
//     setName(s.name);
//     setPreview(s.image);
//     setOpen(true);
//   };

//   return (
//     <div className="p-6 md:p-8 space-y-6">
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-bold">Services</h1>

//         <Dialog open={open} onOpenChange={setOpen}>
//           <DialogTrigger asChild>
//             <Button>
//               <Plus className="mr-2 h-4 w-4" /> Add Service
//             </Button>
//           </DialogTrigger>

//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>{editId ? "Edit" : "Add"} Service</DialogTitle>
//             </DialogHeader>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               <Input
//                 placeholder="Service name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//               />

//               <Input
//                 type="file"
//                 onChange={(e) => {
//                   if (e.target.files) {
//                     const file = e.target.files[0];
//                     setImageFile(file);
//                     setPreview(URL.createObjectURL(file));
//                   }
//                 }}
//               />

//               {preview && <img src={preview} className="h-32 object-cover" />}

//               <Button type="submit">{loading ? "Saving..." : "Save"}</Button>
//             </form>
//           </DialogContent>
//         </Dialog>
//       </div>

//       <div className="grid grid-cols-3 gap-4">
//         {services.map((s) => (
//           <Card key={s.id}>
//             <img src={s.image} className="h-40 w-full object-cover" />
//             <CardContent>
//               <p>{s.name}</p>
//               <Button onClick={() => startEdit(s)}>Edit</Button>
//               <Button onClick={() => handleDelete(s.id)}>Delete</Button>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ManageServices;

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
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  Image as ImageIcon,
  Upload,
  Sparkles,
  Grid3x3,
  List,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface Service {
  id: string;
  name: string;
  image: string;
  createdAt?: any;
  category?: string;
}

// Cloudinary Upload Function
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

const ManageServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const fetchServices = async () => {
    const snap = await getDocs(collection(db, "services"));
    const servicesData = snap.docs.map(
      (d) => ({ id: d.id, ...d.data() }) as Service,
    );
    setServices(servicesData);
    setFilteredServices(servicesData);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    let filtered = [...services];
    if (searchTerm) {
      filtered = filtered.filter((s) =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }
    setFilteredServices(filtered);
    setCurrentPage(1);
  }, [searchTerm, services]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter service name");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = preview;

      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      if (editId) {
        await updateDoc(doc(db, "services", editId), {
          name,
          image: imageUrl || "",
          category,
          updatedAt: new Date(),
        });
        toast.success("Service updated successfully");
      } else {
        await addDoc(collection(db, "services"), {
          name,
          image: imageUrl || "",
          category,
          createdAt: new Date(),
        });
        toast.success("Service added successfully");
      }

      setName("");
      setCategory("");
      setImageFile(null);
      setPreview("");
      setEditId(null);
      setOpen(false);
      fetchServices();
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    try {
      await deleteDoc(doc(db, "services", id));
      toast.success("Service deleted successfully");
      fetchServices();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const startEdit = (s: Service) => {
    setEditId(s.id);
    setName(s.name);
    setCategory(s.category || "");
    setPreview(s.image);
    setOpen(true);
  };

  const resetForm = () => {
    setName("");
    setCategory("");
    setImageFile(null);
    setPreview("");
    setEditId(null);
  };

  // Pagination
  const totalPages = Math.ceil(filteredServices.length / itemsPerPage);
  const paginatedServices = filteredServices.slice(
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
                Manage Services
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Add, edit, or remove services from your platform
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
                  Add New Service
                </Button>
              </DialogTrigger>

              <DialogContent className="rounded-2xl max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold">
                    {editId ? "Edit Service" : "Add New Service"}
                  </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5 mt-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">
                      Service Name
                    </Label>
                    <Input
                      placeholder="e.g., Home Cleaning, Plumbing, etc."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="rounded-xl h-11"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">
                      Category (Optional)
                    </Label>
                    <Input
                      placeholder="e.g., Cleaning, Repair, Beauty"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="rounded-xl h-11"
                    />
                  </div>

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
                      {loading ? (
                        "Saving..."
                      ) : (
                        <>{editId ? "Update" : "Create"} Service</>
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Search and View Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search services..."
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

        {/* Stats */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Total Services</p>
              <p className="text-2xl font-bold text-gray-800">
                {services.length}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Showing</p>
              <p className="text-2xl font-bold text-gray-800">
                {filteredServices.length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        {/* Services Grid/List */}
        {paginatedServices.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">
              <ImageIcon className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No services found</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm
                ? "Try a different search term"
                : "Get started by adding your first service"}
            </p>
            {!searchTerm && (
              <Button
                onClick={() => setOpen(true)}
                className="bg-gradient-to-r from-green-600 to-emerald-600"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Service
              </Button>
            )}
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedServices.map((service) => (
              <Card
                key={service.id}
                className="group rounded-2xl border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => startEdit(service)}
                        className="flex-1 bg-white/90 text-gray-800 hover:bg-white rounded-lg"
                      >
                        <Pencil className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(service.id)}
                        className="flex-1 bg-red-500/90 hover:bg-red-600 rounded-lg"
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-800 text-lg">
                    {service.name}
                  </h3>
                  {service.category && (
                    <p className="text-xs text-gray-500 mt-1">
                      {service.category}
                    </p>
                  )}
                  <p className="text-xs text-gray-400 mt-2">
                    ID: {service.id.slice(0, 8)}...
                  </p>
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
                    Service Name
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Category
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500">
                    Service ID
                  </th>
                  <th className="text-right py-4 px-6 text-xs font-semibold text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedServices.map((service) => (
                  <tr
                    key={service.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-6">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                    </td>
                    <td className="py-3 px-6">
                      <p className="font-medium text-gray-800">
                        {service.name}
                      </p>
                    </td>
                    <td className="py-3 px-6">
                      <span className="text-sm text-gray-600">
                        {service.category || "—"}
                      </span>
                    </td>
                    <td className="py-3 px-6">
                      <code className="text-xs text-gray-400">
                        {service.id.slice(0, 12)}...
                      </code>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => startEdit(service)}
                          className="h-8 w-8 p-0"
                        >
                          <Pencil className="h-4 w-4 text-blue-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(service.id)}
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
              {Math.min(currentPage * itemsPerPage, filteredServices.length)} of{" "}
              {filteredServices.length} services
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

export default ManageServices;
