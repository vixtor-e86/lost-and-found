import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, Menu, X } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { useItems } from "@/contexts/ItemsContext";
import NotificationsPanel from "@/components/notifications/NotificationsPanel";

export default function TopHeader() {
  const { isMobile, unreadCount, setSidebarExpanded, sidebarExpanded } = useApp();
  const { searchQuery, setSearchQuery } = useItems();
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header
      className="fixed top-0 right-0 h-14 bg-white border-b border-[#F0E6D6] z-50 flex items-center justify-between px-4 lg:px-6 transition-all duration-200"
      style={{
        left: isMobile ? 0 : undefined,
      }}
    >
      {/* Left Side */}
      <div className="flex items-center gap-3">
        {isMobile && (
          <button
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className="p-1 text-[#777777] hover:text-orange-primary transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        )}
        <div className="relative">
          <h1 className="text-[22px] font-bold text-[#222222]">Lost & Found</h1>
          {/* Wave decoration */}
          <svg
            className="absolute -bottom-1 left-0"
            width="40"
            height="8"
            viewBox="0 0 40 8"
            fill="none"
          >
            <path
              d="M1 4C1 4 5 1 9 4C13 7 17 1 21 4C25 7 29 1 33 4C37 7 39 4 39 4"
              stroke="#FF9432"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative flex items-center">
          <AnimatePresence>
            {(showSearch || !isMobile) && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: isMobile ? (showSearch ? 200 : 0) : 240, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="overflow-hidden"
              >
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999999]" />
                  <input
                    type="text"
                    placeholder="Search items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-9 pl-9 pr-4 bg-cream-bg border border-[#E0D5C7] rounded-[10px] text-sm text-[#222222] placeholder:text-[#999999] focus:outline-none focus:border-orange-primary focus:ring-[3px] focus:ring-orange-primary/15 transition-all"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {isMobile && !showSearch && (
            <button
              onClick={() => setShowSearch(true)}
              className="w-9 h-9 rounded-full bg-cream-bg flex items-center justify-center text-[#777777] hover:bg-orange-primary hover:text-white transition-all"
            >
              <Search className="w-5 h-5" />
            </button>
          )}
          {isMobile && showSearch && (
            <button
              onClick={() => {
                setShowSearch(false);
                setSearchQuery("");
              }}
              className="ml-2 p-1 text-[#777777] hover:text-orange-primary"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-1 text-[#777777] hover:text-orange-primary transition-colors"
          >
            <Bell className="w-6 h-6" />
            {unreadCount > 0 && (
              <motion.span
                className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-orange-primary rounded-full text-white text-[10px] font-bold flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
              >
                {unreadCount}
              </motion.span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <NotificationsPanel onClose={() => setShowNotifications(false)} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
