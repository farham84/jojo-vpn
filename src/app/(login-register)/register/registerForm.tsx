"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import * as Yup from "yup";
import 'react-toastify/dist/ReactToastify.css';

export default function RegisterForm() {
    const router = useRouter();
  // اعتبارسنجی فرم با Yup
  const RegisterFormInput = Yup.object({
    name: Yup.string().required("نام الزامی است"),
    phone: Yup.string()
      .matches(/^[0-9]+$/, "فقط عدد وارد کنید")
      .min(10, "حداقل 10 رقم")
      .required("شماره تلفن الزامی است"),
  });

  // هندل ارسال فرم
  const submitHandler = async (values: { name: string; phone: string }) => {
  try {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.error);
      return;
    }
    
    router.push("/login"); // ریدایرکت بعد از موفقیت
    toast.success("اکانت شما باموفقیت ساخته شد")
  } catch (err) {
    toast.error("مشکلی پیش آمد");
  }
};


  // کامپوننت ورودی سفارشی
  const MyTextInput = ({ label, ...props }: any) => (
    <div className="flex flex-col">
      <label className="text-white mb-1">{label}</label>
      <Field
        {...props}
        className="p-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
      />
      <ErrorMessage
        name={props.name}
        component="div"
        className="text-red-500 text-sm mt-1"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4 py-12">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-700">
        <h1 className="text-white text-3xl font-extrabold mb-8 text-center">
          ثبت‌نام
        </h1>
        <Formik
          initialValues={{
            name: "",
            phone: "",
          }}
          validationSchema={RegisterFormInput}
          onSubmit={submitHandler}
        >
          <Form className="space-y-6">
            <MyTextInput
              label="نام کامل"
              name="name"
              placeholder="مثلاً علی کریمی"
              type="text"
            />
            <MyTextInput
              label="شماره تلفن"
              name="phone"
              placeholder="مثلاً 09123456789"
              type="text"
            />

            <button
              type="submit"
              className="w-full bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-medium py-3 rounded-lg transition duration-300"
            >
              ثبت‌نام
            </button>
          </Form>
        </Formik>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </div>
  );
}
