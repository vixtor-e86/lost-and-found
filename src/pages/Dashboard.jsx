import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Toaster } from "@/components/ui/sonner";
import { useItems } from "@/contexts/ItemsContext";
import CategoryTabs from "@/components/dashboard/CategoryTabs";
import FilterDropdown from "@/components/dashboard/FilterDropdown";
import CardGrid from "@/components/dashboard/CardGrid";
import EmptyState from "@/components/dashboard/EmptyState";
import FloatingActionButton from "@/components/dashboard/FloatingActionButton";
import ItemDetailModal from "@/components/items/ItemDetailModal";
import ClaimFlow from "@/components/claims/ClaimFlow";
import ReportItemModal from "@/components/report/ReportItemModal";
import { toast } from "sonner";

export default function Dashboard() {
  const { filteredItems } = useItems();
  const [selectedItem, setSelectedItem] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [claimItem, setClaimItem] = useState(null);
  const [claimOpen, setClaimOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Page load animation trigger
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleViewDetail = (item) => {
    setSelectedItem(item);
    setDetailOpen(true);
  };

  const handleClaim = (item) => {
    setClaimItem(item);
    setClaimOpen(true);
  };

  const handleClaimSuccess = () => {
    toast.success("Claim submitted! An admin will review your request.");
    setDetailOpen(false);
  };

  return (
    <div className="relative">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "white",
            border: "none",
            borderRadius: "12px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
          },
        }}
      />

      {/* Category Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.2, delay: 0.1 }}
      >
        <CategoryTabs />
      </motion.div>

      {/* Filter Controls */}
      <motion.div
        className="flex items-center gap-3 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.2, delay: 0.15 }}
      >
        <FilterDropdown />
        <span className="text-sm text-[#999999]">
          {filteredItems.length} item{filteredItems.length !== 1 ? "s" : ""}
        </span>
      </motion.div>

      {/* Card Grid or Empty State */}
      {filteredItems.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.2, delay: 0.2 }}
        >
          <CardGrid
            items={filteredItems}
            onClaim={handleClaim}
            onViewDetail={handleViewDetail}
          />
        </motion.div>
      ) : (
        <EmptyState />
      )}

      {/* Floating Action Button */}
      <FloatingActionButton onClick={() => setReportOpen(true)} />

      {/* Item Detail Modal */}
      <ItemDetailModal
        item={selectedItem}
        isOpen={detailOpen}
        onClose={() => {
          setDetailOpen(false);
          setSelectedItem(null);
        }}
        onClaim={handleClaim}
      />

      {/* Claim Flow Modal */}
      <ClaimFlow
        item={claimItem}
        isOpen={claimOpen}
        onClose={() => {
          setClaimOpen(false);
          setClaimItem(null);
        }}
      />

      {/* Report Item Modal */}
      <ReportItemModal
        isOpen={reportOpen}
        onClose={() => setReportOpen(false)}
      />
    </div>
  );
}
