import Link from "next/link";
import React from "react";
import { FaDiscord, FaTelegramPlane, FaInstagram, FaShoppingCart } from "react-icons/fa";

export default function NavBar() {
  return (
    <>
    <nav className="w-full bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-2xl">
      
      {/* سمت چپ: لینک‌ها */}
      <div className="flex items-center space-x-6">
          <Link
            href="/login"
            className="px-5 py-2 border-2 border-yellow-500 text-yellow-500 rounded-full hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-600 hover:text-gray-900 transition-all duration-300 shadow-lg"
          >
            ورود
          </Link>

          <Link
            href="/register"
            className="px-5 py-2 border-2 border-yellow-500 text-yellow-500 rounded-full hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-600 hover:text-gray-900 transition-all duration-300 shadow-lg"
          >
            ثبت‌نام
          </Link>

          <Link
            href="/cart"
            className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 font-semibold rounded-full hover:from-yellow-600 hover:to-yellow-700 hover:scale-105 transition-all duration-300 shadow-xl"
          >
            <FaShoppingCart />
            سبد خرید
          </Link>
        </div>

        {/* سمت راست: لوگو و شبکه‌های اجتماعی */}
        <div className="flex items-center space-x-6">
          <a href="#" target="_blank" className="hover:text-yellow-500 hover:scale-125 transition-all duration-300">
            <FaDiscord size={24} />
          </a>
          <a href="#" target="_blank" className="hover:text-yellow-500 hover:scale-125 transition-all duration-300">
            <FaTelegramPlane size={24} />
          </a>
          <a href="#" target="_blank" className="hover:text-yellow-500 hover:scale-125 transition-all duration-300">
            <FaInstagram size={24} />
          </a>
          
          <div className="flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform duration-300">
            <img
              src="/images/logo.png"
              alt="JoJo VPN"
              className="h-13"
            />
            <span className="text-2xl font-bold text-yellow-500 hover:text-yellow-400 transition-colors duration-300">
              JoJo VPN
            </span>
          </div>
        </div>
    </nav>
   <nav className="w-full flex justify-center mt-4">
  <div className="flex gap-2 font-extrabold text-gray-800 bg-gray-100 rounded-full p-1 shadow-inner">
    <Link
      href="/services"
      className="px-6 py-2 rounded-full hover:bg-yellow-400 hover:text-gray-900 transition duration-300"
    >
      سرویس ها
    </Link>
    <Link
      href="/tuturial"
      className="px-6 py-2 rounded-full hover:bg-yellow-400 hover:text-gray-900 transition duration-300"
    >
      آموزشات
    </Link>
    <Link
      href="/"
      className="px-6 py-2 rounded-full hover:bg-yellow-400 hover:text-gray-900 transition duration-300"
    >
      VPN دانلود
    </Link>
  </div>
</nav>

    </>
  );
}
