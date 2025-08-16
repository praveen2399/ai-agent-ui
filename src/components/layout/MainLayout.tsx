import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../Header';
import { SideNav } from '../SideNav';
import { SidebarProvider, useSidebar } from '../../contexts/SidebarContext';

function MainLayoutContent() {
  const { isCollapsed } = useSidebar();
  
  return <div className="min-h-screen bg-gray-50">
      <SideNav />
      <div className={`flex flex-col min-h-screen transition-all duration-300 ml-0 ${
        isCollapsed 
          ? 'lg:ml-[92px]' // Collapsed: 72px sidebar + 20px buffer
          : 'lg:ml-[260px]' // Expanded: 240px sidebar + 20px buffer
      }`}>
        <Header />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>;
}

export function MainLayout() {
  return (
    <SidebarProvider>
      <MainLayoutContent />
    </SidebarProvider>
  );
}