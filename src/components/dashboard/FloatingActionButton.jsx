import React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

export default function FloatingActionButton({ onClick }) {
  const { isMobile } = useApp();

  return (
    <motion.button
      onClick={onClick}
      className="fixed right-6 z-40 w-14 h-14 bg-orange-primary rounded-full flex items-center justify-center shadow-fab text-white hover:shadow-lg"
      style={{
        bottom: isMobile ? 88 : 24,
      }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{
        delay: 0.6,
        type: "spring",
        stiffness: 260,
        damping: 20,
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      title="Report Item"
    >
      <Plus className="w-6 h-6" strokeWidth={3} />
    </motion.button>
  );
}
