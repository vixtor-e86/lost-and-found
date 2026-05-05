import React from "react";
import { statusColors } from "@/data/mockItems";

export default function StatusBadge({ status }) {
  const colors = statusColors[status] || statusColors.Resolved;

  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
      }}
    >
      {status}
    </span>
  );
}
