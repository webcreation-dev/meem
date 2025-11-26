import React from "react";
import SidebarComponent from "./components/sidebar";
import Navbar from "./components/navbar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen flex-row relative bg-slate-100 ">
      <SidebarComponent />
      <div className=" w-full flex flex-1 flex-col">
        <Navbar />
        <div className=" flex flex-1 overflow-scroll flex-col mb-4 ">
          {children}
        </div>
      </div>
    </div>
  );
}
