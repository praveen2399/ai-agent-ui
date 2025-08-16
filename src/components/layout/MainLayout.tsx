import React from "react";
import { Outlet } from "react-router-dom";
import { Header } from "../Header";
import { SideNav } from "../SideNav";
import { SidebarProvider, useSidebar } from "../../contexts/SidebarContext";

function MainLayoutContent() {
  const { isCollapsed } = useSidebar();

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={`transition-all duration-300 ${
          isCollapsed ? "w-[72px]" : "w-[240px]"
        } lg:block hidden`}
      >
        <SideNav />
      </div>

      {/* Mobile overlay sidebar */}
      <div className="lg:hidden">
        <SideNav />
      </div>

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-h-screen">
        <Header />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function MainLayout() {
  return (
    <SidebarProvider>
      <MainLayoutContent />
    </SidebarProvider>
  );
}
