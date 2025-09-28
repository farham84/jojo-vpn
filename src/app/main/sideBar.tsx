'use client'

// app/sidebar/Sidebar.tsx
import React, { useState } from "react";
import { FaHome, FaServer, FaDownload, FaBars, FaTimes } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SidebarLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const items = [
    { id: "/", label: "صفحه اصلی", icon: <FaHome size={18} /> },
    { id: "/services", label: "سرویس‌ها", icon: <FaServer size={18} /> },
    { id: "/download", label: "دانلود VPN", icon: <FaDownload size={18} /> },
  ];

  return (
    <div className="flex flex-row-reverse min-h-screen">
      {/* سایدبار */}
      <div
        className={`
          bg-gray-900 p-6 shadow-2xl
          w-64
          transform transition-transform duration-300
          md:translate-x-0
          ${isOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"}
          z-40
        `}
      >
        {/* دکمه بستن موبایل */}
        <div className="md:hidden flex justify-end mb-4">
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 bg-yellow-500 rounded-full text-gray-900"
          >
            <FaTimes />
          </button>
        </div>

        {items.map((item) => (
          <Link
            key={item.id}
            href={item.id}
            onClick={() => setIsOpen(false)}
            className={`
              relative flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-base transition-all duration-300
              ${
                pathname === item.id
                  ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 shadow-xl scale-105"
                  : "text-white hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-500 hover:text-gray-900 hover:scale-105"
              }
            `}
          >
            {pathname === item.id && (
              <span className="absolute right-0 top-0 bottom-0 w-1 bg-yellow-500 rounded-l-lg"></span>
            )}
            {item.icon}
            {item.label}
          </Link>
        ))}
      </div>

      {/* کانتنت */}
      <main className="flex-1 p-6">{children}</main>

      {/* دکمه باز کردن موبایل */}
      {!isOpen && (
        <div className="fixed top-6 right-4 md:hidden z-50">
          <button
            onClick={() => setIsOpen(true)}
            className="p-3 bg-yellow-500 text-gray-900 rounded-full shadow-lg hover:bg-yellow-400 transition-all"
          >
            <FaBars size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
