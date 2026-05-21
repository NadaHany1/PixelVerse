"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData } from "@/lib/validation/auth";
import { loginAction } from "@/app/login/actions";

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    reset,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    const formData = new FormData();

    formData.append("email", data.email);
    formData.append("password", data.password);

    const result = await loginAction(formData);

    if (!result.success) {
      setError("root", {
        type: "server",
        message: result.message,
      });
    }
    reset();
  };

  return (
    <div
      className="relative min-h-screen flex justify-center items-center"
      style={{ backgroundImage: "url('/images/bg.jfif')" }}
    >
      {/* <!-- blurred background overlay --> */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/bg.jfif')",
          filter: "blur(3px)",
        }}
      ></div>
      {/* <!-- overlay --> */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className=" w-4/5 lg:w-1/2 flex flex-row h-fit bg-black/60 backdrop-blur-md z-10">
        <div className="flex-1 rounded-2xl px-6 lg:px-10 py-8 m-auto flex flex-col gap-5 text-white text-sm z-5 ">
          <h1 className="text-2xl lg:text-4xl mb-10 font-bold text-center w-full gradient-text">
            PixelVerse
          </h1>
          <p className="text-xl lg:text-3xl font-bold">Login</p>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
            {/* Email */}
            <div className="flex flex-col">
              <label className="text-[#bbb] font-semibold text-md lg:text-lg">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="Email"
                {...register("email")}
                className="w-full px-4 py-1 text-md lg:text-lg bg-transparent border-b border-b-[#888] focus:outline-none focus:border-b-[#7D00FF] transparent-input"
              />
              <p className="text-red-500 text-sm">{errors.email?.message}</p>
            </div>

            {/* password */}
            <div className="flex flex-col">
              <label className="text-[#bbb] font-semibold text-md lg:text-lg">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="Password"
                {...register("password")}
                className="w-full px-4 py-1 text-md lg:text-lg bg-transparent border-b border-b-[#888] focus:outline-none focus:border-b-[#7D00FF] transparent-input"
              />
              <p className="text-red-500 text-sm">{errors.password?.message}</p>
            </div>
            <p className="text-red-500 text-sm">{errors.root?.message}</p>
            {/* <!-- Button --> */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="disabled:opacity-50 w-[40%] m-auto px-4 py-3 mt-2 text-md lg:text-lg rounded-md gradient-border cursor-pointer"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>

            <p className="text-center text-md lg:text-lg">
              Don&apos;t have an account?{" "}
              <a href="/signup" className="gradient-text">
                Register Now
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
