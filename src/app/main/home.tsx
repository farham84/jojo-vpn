import { FaCheck } from "react-icons/fa";
import BackgroundParticles from "../component/Background";

export default function Main() {
  return (
    <>
      <div className="absolute inset-0 -z-10">
          <BackgroundParticles />
      </div>
      <div id="home" className="">
        {/* هدر با تایپوگرافی */}
        <div dir="rtl" className=" mt-10 xl:mt-40 xl:mr-100 font-extrabold text-5xl tracking-wide text-center xl:text-right">
          <h1 className="text-4xl sm:text-5xl bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent drop-shadow-lg">
            با jojo vpn
          </h1>
          <h1 className="mt-3 text-4xl sm:text-5xl text-yellow-200 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.7)]">
            همیشه وصل میمونی
          </h1>
        </div>

        {/* لیست قابلیت‌ها */}
        <ul className="xl:mr-100 space-y-3 text-center xl:text-right text-gray-200 mt-7">
          {[
            "اتصال امن و رمزگذاری شده",
            "دسترسی به سایت‌های مسدود شده",
            "حفظ حریم خصوصی و ناشناس ماندن",
            "سرعت بالا و بدون قطعی",
          ].map((item, index) => (
            <li
              key={index}
              className="flex items-center justify-center xl:justify-end text-lg sm:text-xl hover:text-yellow-300 transition-colors duration-300"
            >
              <span className="mr-2 animate-bounce">✅</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
