import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, ChevronDown } from "lucide-react";
import { useItems } from "@/contexts/ItemsContext";

export default function FilterDropdown() {
  const { statusFilter, setStatusFilter, sortOrder, setSortOrder } = useItems();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeLabel = statusFilter
    ? `${statusFilter} · ${sortOrder === "newest" ? "Newest" : "Oldest"}`
    : sortOrder === "newest"
    ? "Filter"
    : "Oldest First";

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3.5 py-2 rounded-[10px] border text-[13px] font-medium transition-all duration-150 ${
          isOpen || statusFilter
            ? "border-orange-primary text-orange-primary"
            : "border-[#E0D5C7] text-[#777777] hover:border-orange-primary hover:text-orange-primary"
        }`}
      >
        <Filter className="w-4 h-4" />
        <span className="hidden sm:inline">{activeLabel}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute left-0 top-full mt-2 w-52 bg-white rounded-xl shadow-dropdown overflow-hidden z-30"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Status Group */}
            <div className="px-3 pt-3 pb-1">
              <p className="text-[11px] font-semibold uppercase text-[#999999] tracking-wide">Status</p>
            </div>
            {["", "Found", "Lost", "Claimed"].map((status) => (
              <button
                key={status || "all"}
                onClick={() => {
                  setStatusFilter(status);
                }}
                className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${
                  statusFilter === status
                    ? "bg-[#FFF8EE] text-orange-primary"
                    : "text-[#555555] hover:bg-[#FFF8EE] hover:text-orange-primary"
                }`}
              >
                {status || "All Status"}
              </button>
            ))}

            {/* Divider */}
            <div className="border-t border-[#F0E6D6] my-1" />

            {/* Sort Group */}
            <div className="px-3 pt-2 pb-1">
              <p className="text-[11px] font-semibold uppercase text-[#999999] tracking-wide">Sort By</p>
            </div>
            {[
              { value: "newest", label: "Newest First" },
              { value: "oldest", label: "Oldest First" },
            ].map((sort) => (
              <button
                key={sort.value}
                onClick={() => setSortOrder(sort.value)}
                className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${
                  sortOrder === sort.value
                    ? "bg-[#FFF8EE] text-orange-primary"
                    : "text-[#555555] hover:bg-[#FFF8EE] hover:text-orange-primary"
                }`}
              >
                {sort.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
