import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Calendar, User, Hash } from "lucide-react";
import StatusBadge from "./StatusBadge";
import CategoryTag from "./CategoryTag";

export default function ItemDetailModal({ item, isOpen, onClose, onClaim }) {
  if (!item) return null;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const isClaimed = item.status === "Claimed";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-white rounded-[20px] w-full max-w-[520px] max-h-[90vh] overflow-y-auto z-10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Image */}
            <div className="relative h-[240px]">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover rounded-t-[20px]"
              />
              <div className="absolute top-4 right-4">
                <StatusBadge status={item.status} />
              </div>
              <button
                onClick={onClose}
                className="absolute top-4 left-4 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-[#777777] hover:text-orange-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <CategoryTag category={item.category} />
              </div>

              <h2 className="text-xl font-bold text-[#222222]">{item.name}</h2>

              <p className="mt-3 text-sm text-[#555555] leading-relaxed">
                {item.description}
              </p>

              {/* Details Grid */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-cream-bg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-orange-primary" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[#999999] uppercase">Location</p>
                    <p className="text-sm font-medium text-[#222222]">{item.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-cream-bg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-4 h-4 text-orange-primary" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[#999999] uppercase">Date</p>
                    <p className="text-sm font-medium text-[#222222]">{formatDate(item.date)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-cream-bg flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-orange-primary" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[#999999] uppercase">Reported By</p>
                    <p className="text-sm font-medium text-[#222222]">{item.reportedBy}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-cream-bg flex items-center justify-center flex-shrink-0">
                    <Hash className="w-4 h-4 text-orange-primary" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[#999999] uppercase">Ref #</p>
                    <p className="text-sm font-medium text-[#222222]">{item.refNumber}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
                    onClose();
                    if (!isClaimed) onClaim(item);
                  }}
                  disabled={isClaimed}
                  className={`flex-1 py-3 rounded-xl text-sm font-semibold uppercase tracking-wide transition-all ${
                    isClaimed
                      ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                      : "bg-orange-primary text-white hover:bg-orange-hover hover:shadow-lg hover:shadow-orange-primary/30"
                  }`}
                >
                  {isClaimed ? "Pending Approval" : "Claim This Item"}
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold uppercase tracking-wide border-2 border-[#E0D5C7] text-[#777777] hover:border-orange-primary hover:text-orange-primary transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
