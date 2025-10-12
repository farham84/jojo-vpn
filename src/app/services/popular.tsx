'use client'

import React from "react";
import BackgroundParticles from "../component/Background";

const services = [
  {
    title: "پلن پایه",
    price: "50,000",
    duration: "تومان / ماه",
    features: [
      "✔ دسترسی به امکانات اصلی",
      "✔ پشتیبانی ایمیلی",
      "✔ 5GB فضای ذخیره‌سازی"
    ],
    gradient: "from-gray-800/70 to-gray-900/90",
    btnGradient: "from-yellow-500 to-yellow-500",
    textColor: "text-yellow-400"
  },
  {
    title: "پلن ویژه",
    price: "100,000",
    duration: "تومان / ماه",
    features: [
      "✔ همه امکانات پلن پایه",
      "✔ پشتیبانی 24/7",
      "✔ 50GB فضای ذخیره‌سازی"
    ],
    gradient: "from-yellow-400 to-yellow-400",
    btnGradient: "from-gray-900 to-gray-800",
    textColor: "text-gray-900",
    highlight: true
  },
  {
    title: "پلن حرفه‌ای",
    price: "200,000",
    duration: "تومان / ماه",
    features: [
      "✔ همه امکانات پلن ویژه",
      "✔ پشتیبانی اختصاصی",
      "✔ 100GB فضای ذخیره‌سازی"
    ],
    gradient: "from-gray-800/70 to-gray-900/90",
    btnGradient: "from-yellow-400 to-yellow-500",
    textColor: "text-yellow-400"
  }
];

export default function ServicesSection() {


  const addToCart = async (service) => {
  try {
    const res = await fetch("https://68c8c24eceef5a150f623f87.mockapi.io/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(service),
    });
    const data = await res.json();
    console.log("سبد خرید آپدیت شد:", data.cart);
  } catch (err) {
    console.error("خطا در افزودن به سبد خرید:", err);
  }
};


  return (
    <>
    
    <section className="py-20 px-6   ">
      <div className="absolute inset-0 -z-10">
      <BackgroundParticles />
    </div>
      {/* هدر بخش */}
      <div className="text-center mb-20 relative transform ">
        <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 animate-pulse inline-block ">
          سرویس‌ها
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 mx-auto mt-3 rounded-full animate-pulse" />
        <p className="text-gray-300 font-medium mt-5 text-lg ">پر فروش‌ترین پلن‌های ما</p>
      </div>

      {/* کارت‌ها */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto z-10 relative ">
        {services.map((service, idx) => (
          <div
            key={idx}
            className={`rounded-2xl p-8 flex flex-col max-w-sm w-full mx-auto 
              bg-gradient-to-br ${service.gradient} 
              backdrop-blur-lg shadow-xl border border-gray-700/50 
              transform hover:scale-105 hover:-rotate-1 hover:shadow-2xl transition-all duration-500`}
          >
            {/* هدلاین */}
            <h3 className={`text-3xl font-extrabold mb-5 drop-shadow ${service.textColor}`}>
              {service.title}
            </h3>

            {/* قیمت */}
            <p className={`text-4xl font-extrabold mb-6 ${service.textColor}`}>
              {service.price}
              <span className="text-base text-gray-400"> {service.duration}</span>
            </p>

            {/* ویژگی‌ها */}
            <ul className={`space-y-3 flex-1 text-lg ${service.highlight ? "text-black" : "text-gray-300"}`}>
              {service.features.map((feature, fIdx) => (
                <li key={fIdx} className="flex items-center gap-2">
                  <span className="text-yellow-400">✦</span> {feature}
                </li>
              ))}
            </ul>

            {/* دکمه خرید */}
            <button
              onClick={() => addToCart(service)}
              className={`mt-8 py-3 px-6 rounded-xl font-bold text-lg relative overflow-hidden 
              text-white bg-gradient-to-r ${service.btnGradient} 
              shadow-md hover:shadow-yellow-400/50 transition-all`}
            >
              <span className="relative z-10">خرید</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shine_2s_infinite]" />
            </button>
          </div>
        ))}
      </div>

    </section>
    </>
  );
}
