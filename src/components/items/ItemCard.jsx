import React from "react";
import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";
import StatusBadge from "./StatusBadge";
import CategoryTag from "./CategoryTag";

export default function ItemCard({ item, index, onClaim, onViewDetail }) {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const isClaimed = item.status === "Claimed";
  const isLost = item.status === "Lost";
  const buttonText = isClaimed ? "Pending Approval" : isLost ? "I Found This" : "Claim";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{
        duration: 0.2,
        delay: index * 0.05,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ y: -2 }}
      className="bg-white rounded-2xl shadow-card overflow-hidden cursor-pointer group hover:shadow-card-hover transition-shadow duration-200"
      onClick={() => onViewDetail(item)}
    >
      {/* Image */}
      <div className="relative h-[180px] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <StatusBadge status={item.status} />
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <CategoryTag category={item.category} />

        <h3 className="mt-2 text-[15px] font-semibold text-[#222222] truncate">
          {item.name}
        </h3>

        <div className="mt-2 space-y-1">
          <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#777777]">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{item.location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#777777]">
            <Clock className="w-3 h-3 flex-shrink-0" />
            <span>{formatDate(item.date)}</span>
          </div>
        </div>

        {/* Claim Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (!isClaimed) onClaim(item);
          }}
          disabled={isClaimed}
          className={`mt-3 w-full py-2 rounded-[10px] text-sm font-semibold uppercase tracking-wide transition-all duration-150 ${
            isClaimed
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-orange-primary text-white hover:bg-orange-hover hover:shadow-lg hover:shadow-orange-primary/30"
          }`}
        >
          {buttonText}
        </button>
      </div>
    </motion.div>
  );
}
