import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Camera, Upload, Loader2 } from "lucide-react";
import { useItems } from "@/contexts/ItemsContext";
import { useApp } from "@/contexts/AppContext";
import { categories } from "@/data/mockItems";
import { toast } from "sonner";

export default function ReportItemModal({ isOpen, onClose }) {
  const { addItem } = useItems();
  const { currentUser } = useApp();
  const [status, setStatus] = useState("Lost");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Item name is required";
    if (!location.trim()) newErrors.location = "Location is required";
    if (!date) newErrors.date = "Date is required";
    if (!description.trim() || description.length < 10)
      newErrors.description = "Description must be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setIsSubmitting(true);

    const newItem = {
      name: name.trim(),
      category,
      location: location.trim(),
      date,
      description: description.trim(),
      status,
      image: photo || "/images/wallet.jpg", // fallback
      reportedBy: currentUser?.name || "Anonymous",
    };

    await addItem(newItem);

    toast.success("Item reported successfully!");
    onClose();
    resetForm();
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setStatus("Lost");
    setName("");
    setCategory("Electronics");
    setLocation("");
    setDate(new Date().toISOString().split("T")[0]);
    setDescription("");
    setPhoto(null);
    setErrors({});
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleClose = () => {
    onClose();
    resetForm();
  };

  const filterCategories = categories.filter((c) => c !== "All");

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-white rounded-[20px] w-full max-w-[560px] max-h-[90vh] overflow-y-auto z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Header */}
            <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#F0E6D6]">
              <h2 className="text-xl font-bold text-[#222222]">Report an Item</h2>
              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#777777] hover:text-orange-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <div className="p-6 space-y-5">
              {/* Status Toggle */}
              <div>
                <label className="text-sm font-semibold text-[#222222]">Status</label>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => setStatus("Lost")}
                    className={`flex-1 py-2.5 rounded-[10px] text-sm font-semibold transition-all ${
                      status === "Lost"
                        ? "bg-blue-status text-white shadow-md"
                        : "bg-gray-100 text-[#777777] hover:bg-gray-200"
                    }`}
                  >
                    I Lost This
                  </button>
                  <button
                    onClick={() => setStatus("Found")}
                    className={`flex-1 py-2.5 rounded-[10px] text-sm font-semibold transition-all ${
                      status === "Found"
                        ? "bg-status-found text-white shadow-md"
                        : "bg-gray-100 text-[#777777] hover:bg-gray-200"
                    }`}
                  >
                    I Found This
                  </button>
                </div>
              </div>

              {/* Item Name */}
              <div>
                <label className="text-sm font-semibold text-[#222222]">
                  Item Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Brown Leather Wallet"
                  className={`mt-1.5 w-full px-4 py-3 border rounded-[10px] text-sm text-[#222222] placeholder:text-[#999999] focus:outline-none focus:border-orange-primary focus:ring-[3px] focus:ring-orange-primary/15 transition-all ${
                    errors.name ? "border-red-400" : "border-[#E0D5C7]"
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>

              {/* Category */}
              <div>
                <label className="text-sm font-semibold text-[#222222]">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full px-4 py-3 border border-[#E0D5C7] rounded-[10px] text-sm text-[#222222] bg-white focus:outline-none focus:border-orange-primary focus:ring-[3px] focus:ring-orange-primary/15 transition-all appearance-none"
                >
                  {filterCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Location & Date Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-[#222222]">
                    Location <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Where was it lost/found?"
                    className={`mt-1.5 w-full px-4 py-3 border rounded-[10px] text-sm text-[#222222] placeholder:text-[#999999] focus:outline-none focus:border-orange-primary focus:ring-[3px] focus:ring-orange-primary/15 transition-all ${
                      errors.location ? "border-red-400" : "border-[#E0D5C7]"
                    }`}
                  />
                  {errors.location && <p className="mt-1 text-xs text-red-500">{errors.location}</p>}
                </div>

                <div>
                  <label className="text-sm font-semibold text-[#222222]">
                    Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={`mt-1.5 w-full px-4 py-3 border rounded-[10px] text-sm text-[#222222] focus:outline-none focus:border-orange-primary focus:ring-[3px] focus:ring-orange-primary/15 transition-all ${
                      errors.date ? "border-red-400" : "border-[#E0D5C7]"
                    }`}
                  />
                  {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-sm font-semibold text-[#222222]">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add details to help identify the item..."
                  rows={4}
                  className={`mt-1.5 w-full px-4 py-3 border rounded-[10px] text-sm text-[#222222] placeholder:text-[#999999] focus:outline-none focus:border-orange-primary focus:ring-[3px] focus:ring-orange-primary/15 resize-none transition-all ${
                    errors.description ? "border-red-400" : "border-[#E0D5C7]"
                  }`}
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-red-500">{errors.description}</p>
                )}
              </div>

              {/* Photo Upload */}
              <div>
                <label className="text-sm font-semibold text-[#222222]">Photo</label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={`mt-1.5 border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all hover:border-orange-primary hover:bg-[#FFF8EE] ${
                    photo ? "border-orange-primary bg-[#FFF8EE]" : "border-[#E0D5C7]"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  {photo ? (
                    <div className="flex flex-col items-center gap-2">
                      <img
                        src={photo}
                        alt="Preview"
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <p className="text-xs text-[#777777]">Click to change photo</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Camera className="w-9 h-9 text-[#CCCCCC]" />
                      <p className="text-[13px] text-[#999999]">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-[11px] text-[#BBBBBB]">JPG, PNG up to 5MB</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold uppercase bg-orange-primary text-white hover:bg-orange-hover transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Report"
                  )}
                </button>
                <button
                  onClick={handleClose}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold uppercase border-2 border-[#E0D5C7] text-[#777777] hover:border-orange-primary hover:text-orange-primary transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
