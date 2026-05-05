import React from "react";
import { categoryBadgeColors } from "@/data/mockItems";

export default function CategoryTag({ category }) {
  const colors = categoryBadgeColors[category] || categoryBadgeColors.Others;

  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
      }}
    >
      {category}
    </span>
  );
}
