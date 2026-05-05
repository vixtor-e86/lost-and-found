import React from "react";
import { motion } from "framer-motion";
import { useItems } from "@/contexts/ItemsContext";

export default function EmptyState() {
  const { resetFilters } = useItems();

  return (
    <motion.div
      className="flex flex-col items-center justify-center py-20 px-6 min-h-[400px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Decorative Illustration */}
      <div className="relative w-[200px] h-[160px]">
        {/* Large hollow circle */}
        <motion.div
          className="absolute left-4 top-8 w-20 h-20 rounded-full border-[3px] border-navy"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Orange dot */}
        <motion.div
          className="absolute right-8 top-4 w-3 h-3 rounded-full bg-orange-primary"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        {/* Pink dot */}
        <motion.div
          className="absolute left-2 bottom-8 w-2 h-2 rounded-full bg-pink-badge"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        {/* Zigzag line */}
        <motion.svg
          className="absolute right-4 bottom-6"
          width="24"
          height="8"
          viewBox="0 0 24 8"
          fill="none"
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          <path
            d="M1 4C1 4 4 1 7 4C10 7 13 1 16 4C19 7 23 4 23 4"
            stroke="#FF9432"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </motion.svg>
        {/* Navy plus */}
        <motion.div
          className="absolute right-12 top-12 text-navy text-lg font-bold"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        >
          +
        </motion.div>
        {/* Yellow dot */}
        <motion.div
          className="absolute left-12 top-2 w-2.5 h-2.5 rounded-full bg-yellow-badge"
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        />
      </div>

      {/* Message */}
      <h2 className="mt-6 text-xl font-bold text-[#222222]">No Items Found</h2>
      <p className="mt-2 text-sm text-[#777777] text-center">
        Try adjusting your filters or search for something else.
      </p>

      {/* Reset Button */}
      <button
        onClick={resetFilters}
        className="mt-4 px-6 py-2.5 border-2 border-orange-primary text-orange-primary rounded-[10px] text-sm font-semibold hover:bg-orange-primary hover:text-white transition-all duration-150"
      >
        Clear Filters
      </button>
    </motion.div>
  );
}
