import React from "react";
import { motion } from "framer-motion";
import { Check, Clock, Info, X } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

const iconMap = {
  success: { icon: Check, bg: "#52B46B" },
  warning: { icon: Clock, bg: "#FF9432" },
  info: { icon: Info, bg: "#4A9CC7" },
};

export default function NotificationsPanel({ onClose }) {
  const { notifications, markNotificationRead } = useApp();

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40" onClick={onClose} />

      <motion.div
        className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-dropdown z-50 overflow-hidden"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#F0E6D6]">
          <h3 className="text-base font-bold text-[#222222]">Notifications</h3>
          <button onClick={onClose} className="p-1 text-[#777777] hover:text-orange-primary">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List */}
        <div className="max-h-80 overflow-y-auto">
          {notifications.map((notification) => {
            const { icon: Icon, bg } = iconMap[notification.type];
            return (
              <button
                key={notification.id}
                onClick={() => markNotificationRead(notification.id)}
                className={`w-full flex items-start gap-3 px-4 py-3 hover:bg-[#FFF8EE] transition-colors text-left ${
                  !notification.read ? "bg-orange-50/30" : ""
                }`}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: bg }}
                >
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-[#222222]">{notification.title}</p>
                    {!notification.read && (
                      <span className="w-2 h-2 bg-orange-primary rounded-full flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-[13px] text-[#777777] mt-0.5 line-clamp-2">{notification.message}</p>
                  <p className="text-[11px] font-medium text-[#999999] mt-1">{notification.time}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-[#F0E6D6] text-center">
          <button className="text-[13px] font-semibold text-orange-primary hover:text-orange-hover transition-colors">
            View all notifications
          </button>
        </div>
      </motion.div>
    </>
  );
}
