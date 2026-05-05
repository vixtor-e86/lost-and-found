import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import ItemCard from "@/components/items/ItemCard";

export default function CardGrid({ items, onClaim, onViewDetail }) {
  return (
    <motion.div
      layout
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5"
    >
      <AnimatePresence mode="popLayout">
        {items.map((item, index) => (
          <ItemCard
            key={item.id}
            item={item}
            index={index}
            onClaim={onClaim}
            onViewDetail={onViewDetail}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
