import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ClipboardList, Hand, Bell, Shield } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: ClipboardList, label: "My Items", path: "/my-items" },
  { icon: Hand, label: "Claims", path: "/claims" },
  { icon: Bell, label: "Alerts", path: "/notifications" },
];

export default function MobileBottomNav() {
  const location = useLocation();
  const { currentUser, unreadCount } = useApp();

  const allItems =
    currentUser.role === "admin"
      ? [...navItems, { icon: Shield, label: "Admin", path: "/admin" }]
      : navItems;

  return (
    <motion.nav
      className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-[#F0E6D6] z-50 flex items-center justify-around px-2"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {allItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-3 rounded-lg transition-colors ${
              isActive ? "text-orange-primary" : "text-[#777777]"
            }`}
          >
            <div className="relative">
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
              {item.label === "Alerts" && unreadCount > 0 && (
                <span className="absolute -top-1 -right-1.5 w-3 h-3 bg-orange-primary rounded-full border-2 border-white" />
              )}
            </div>
            <span className="text-[10px] font-medium">{item.label}</span>
          </NavLink>
        );
      })}
    </motion.nav>
  );
}
