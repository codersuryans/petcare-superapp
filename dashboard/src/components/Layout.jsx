import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout() {
  return (
    <div className="flex h-screen bg-[#f8fafc] font-sans overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 relative">
        {/* Subtle background gradient blob for aesthetics */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200/30 rounded-full blur-[100px] -z-10 animate-pulse pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-200/20 rounded-full blur-[100px] -z-10 animate-pulse pointer-events-none"></div>
        
        <Header />
        <main className="flex-1 overflow-y-auto p-8 relative z-0">
          <div className="animate-fade-in max-w-7xl mx-auto h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
