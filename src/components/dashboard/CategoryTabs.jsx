import React from "react";
import { motion } from "framer-motion";
import { Smartphone, FileText, Watch, Shirt, KeyRound, Package } from "lucide-react";
import { useItems } from "@/contexts/ItemsContext";
import { categories } from "@/data/mockItems";

const categoryIcons = {
  Electronics: Smartphone,
  Documents: FileText,
  Accessories: Watch,
  Clothing: Shirt,
  Keys: KeyRound,
  Others: Package,
};

export default function CategoryTabs() {
  const { activeCategory, setActiveCategory } = useItems();

  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-4">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        const Icon = categoryIcons[category];

        return (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all duration-150 flex-shrink-0 ${
              isActive
                ? "bg-orange-primary text-white"
                : "bg-cream-bg text-[#777777] hover:bg-peach-badge hover:text-orange-primary"
            }`}
          >
            {Icon && <Icon className="w-3 h-3" />}
            {category}
          </button>
        );
      })}
    </div>
  );
}
