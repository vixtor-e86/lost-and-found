import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  ClipboardList,
  Hand,
  Bell,
  Shield,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useApp } from "@/contexts/AppContext";

const navItems = [
  { icon: Home, label: "Dashboard", path: "/" },
  { icon: ClipboardList, label: "My Items", path: "/my-items" },
  { icon: Hand, label: "Claims", path: "/claims" },
  { icon: Bell, label: "Notifications", path: "/notifications" },
];

const adminItem = { icon: Shield, label: "Admin Panel", path: "/admin" };

export default function Sidebar() {
  const { isTablet, sidebarExpanded, setSidebarExpanded, currentUser, unreadCount, logout } = useApp();
  const location = useLocation();
  const isCollapsed = isTablet || !sidebarExpanded;

  const width = isCollapsed ? 72 : 200;

  return (
    <motion.aside
      className="fixed left-0 top-0 h-screen bg-white border-r border-[#F0E6D6] z-40 flex flex-col"
      animate={{ width }}
      transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Logo Area */}
      <div className={`flex items-center ${isCollapsed ? "justify-center px-2" : "px-5"} py-5 pb-4`}>
        {isCollapsed ? (
          <div className="w-10 h-10 rounded-full bg-orange-primary flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-orange-primary flex items-center justify-center">
              <Home className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold text-orange-primary leading-tight">CAPUMS</div>
              <div className="text-[11px] font-medium text-[#777777] tracking-wide">Lost & Found</div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-3 rounded-r-[30px] transition-all duration-150 relative ${
                isActive
                  ? "bg-orange-primary text-white"
                  : "text-[#777777] hover:bg-[#FFF8EE] hover:text-orange-primary"
              }`}
            >
              <div className="relative flex-shrink-0">
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                {item.label === "Notifications" && unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </div>
              {!isCollapsed && (
                <motion.span
                  className="text-sm font-medium whitespace-nowrap"
                  initial={false}
                  animate={{ opacity: isCollapsed ? 0 : 1 }}
                  transition={{ duration: 0.1 }}
                >
                  {item.label}
                </motion.span>
              )}
            </NavLink>
          );
        })}

        {/* Admin Panel - only if admin */}
        {currentUser?.role === "admin" && (
          <NavLink
            to={adminItem.path}
            className={`flex items-center gap-3 px-3 py-3 rounded-r-[30px] transition-all duration-150 ${
              location.pathname === adminItem.path
                ? "bg-orange-primary text-white"
                : "text-[#777777] hover:bg-[#FFF8EE] hover:text-orange-primary"
            }`}
          >
            <Shield className="w-5 h-5 flex-shrink-0" strokeWidth={location.pathname === adminItem.path ? 2.5 : 2} />
            {!isCollapsed && (
              <motion.span
                className="text-sm font-medium whitespace-nowrap"
                initial={false}
                animate={{ opacity: isCollapsed ? 0 : 1 }}
                transition={{ duration: 0.1 }}
              >
                {adminItem.label}
              </motion.span>
            )}
          </NavLink>
        )}
      </nav>

      {/* User Profile Section */}
      <div className={`border-t border-[#F0E6D6] py-4 ${isCollapsed ? "px-2" : "px-5"}`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-full bg-orange-primary flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-semibold">{currentUser?.initials}</span>
            </div>
            {!isCollapsed && (
              <motion.div
                initial={false}
                animate={{ opacity: isCollapsed ? 0 : 1 }}
                transition={{ duration: 0.1 }}
                className="overflow-hidden"
              >
                <div className="text-[13px] font-semibold text-[#222222] truncate">{currentUser?.name}</div>
                <div className="text-[11px] font-medium text-[#777777] capitalize">{currentUser?.role}</div>
              </motion.div>
            )}
          </div>
          {!isCollapsed && (
            <button
              onClick={logout}
              className="p-1.5 rounded-lg text-[#999999] hover:text-red-500 hover:bg-red-50 transition-all"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
        {isCollapsed && (
          <button
            onClick={logout}
            className="mt-3 w-9 h-9 flex items-center justify-center rounded-lg text-[#999999] hover:text-red-500 hover:bg-red-50 transition-all mx-auto"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Toggle button (desktop only) */}
      {!isTablet && (
        <button
          onClick={() => setSidebarExpanded(!sidebarExpanded)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white border border-[#F0E6D6] rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow text-[#777777] hover:text-orange-primary"
        >
          {sidebarExpanded ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
        </button>
      )}
    </motion.aside>
  );
}
