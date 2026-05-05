import React from "react";
import { useApp } from "@/contexts/AppContext";
import Sidebar from "./Sidebar";
import TopHeader from "./TopHeader";
import MobileBottomNav from "./MobileBottomNav";

export default function AppLayout({ children }) {
  const { isMobile, isTablet, sidebarExpanded } = useApp();

  const sidebarWidth = isMobile ? 0 : isTablet ? 72 : sidebarExpanded ? 200 : 72;

  return (
    <div className="min-h-screen bg-cream-bg">
      {/* Sidebar - hidden on mobile */}
      {!isMobile && <Sidebar />}

      {/* Top Header */}
      <TopHeader />

      {/* Main Content */}
      <main
        className="transition-all duration-200 ease-out pt-[56px] pb-20"
        style={{
          marginLeft: isMobile ? 0 : sidebarWidth,
        }}
      >
        <div className="p-5 lg:p-8 max-w-[1440px] mx-auto">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      {isMobile && <MobileBottomNav />}
    </div>
  );
}
