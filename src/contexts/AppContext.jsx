import React, { createContext, useContext, useState, useEffect } from "react";
import { useBreakpoints } from "@/hooks/useMediaQuery";
import { initialNotifications } from "@/data/mockNotifications";

const AppContext = createContext(null);
const API_URL = "http://localhost:3001/api";

export function AppProvider({ children }) {
  const { isMobile, isTablet, isDesktop } = useBreakpoints();
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [notifications, setNotifications] = useState(initialNotifications);

  const login = async (username, password) => {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      
      if (!response.ok) throw new Error("Invalid credentials");
      
      const user = await response.json();
      setCurrentUser(user);
      localStorage.setItem("user", JSON.stringify(user));
      return user;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("user");
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const value = {
    isMobile,
    isTablet,
    isDesktop,
    sidebarExpanded,
    setSidebarExpanded,
    currentUser,
    notifications,
    unreadCount,
    markNotificationRead,
    login,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
