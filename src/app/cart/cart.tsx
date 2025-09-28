"use client";

import React, { useEffect, useState } from "react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);

  // گرفتن آیتم‌ها از API
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await fetch("https://68c8c24eceef5a150f623f87.mockapi.io/cart");
        const data = await res.json();
        setCartItems(data);
      } catch (err) {
        console.error("خطا در دریافت سبد خرید:", err);
      }
    };
    fetchCart();
  }, []);

  // حذف محصول
  const removeItem = async (id: string) => {
    try {
      await fetch(`https://68c8c24eceef5a150f623f87.mockapi.io/cart/${id}`, {
        method: "DELETE",
      });
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("خطا در حذف محصول:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-700 text-white py-12 px-6">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-yellow-400">
        🛒 سبد خرید شما
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-400">سبد خرید شما خالی است</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {cartItems.map((item: any) => (
            <div
              key={item.id}
              className="bg-gray-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between"
            >
              {/* اسم سرویس */}
              <h2 className="text-2xl font-bold text-yellow-300 mb-4">{item.title}</h2>

              {/* قیمت */}
              <p className="text-xl font-semibold mb-4">
                {item.price} <span className="text-sm text-gray-400">{item.duration}</span>
              </p>

              {/* حذف */}
              <button
                onClick={() => removeItem(item.id)}
                className="mt-auto bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-xl transition-all"
              >
                حذف ❌
              </button>
            </div>
          ))}
        </div>
      )}

      {/* خلاصه سفارش */}
      {cartItems.length > 0 && (
        <div className="max-w-4xl mx-auto mt-12 bg-gray-800 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-yellow-400">خلاصه سفارش</h2>
          <p className="text-lg">
  جمع کل:{" "}
        <span className="font-extrabold text-yellow-300">
            {cartItems.reduce(
            (sum, item: any) => sum + Number(item.price.replace(/,/g, "")),
            0
            ).toLocaleString()}{" "}
            تومان
        </span>
        </p>
          <button className="mt-6 w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-gray-900 font-bold py-3 rounded-xl hover:scale-105 transition">
            ادامه به پرداخت 💳
          </button>
        </div>
      )}
    </div>
  );
}
