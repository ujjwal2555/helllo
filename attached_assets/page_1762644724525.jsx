"use client";
import React, { useState } from "react";
import Button from "../components/Button.jsx";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";

export default function AuthLayout() {
  const router = useRouter();
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const toggle = (to) => setIsSignedUp(to);

  const {
    register: registerSignup,
    handleSubmit: handleSignupSubmit,
    formState: { errors: signupErrors },
    reset: resetSignup,
  } = useForm();

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
    reset: resetLogin,
  } = useForm();

  // ✅ Admin Signup
  const submitSignUp = async (data) => {
    try {
      if (data.password !== data.confirmPassword) {
        toast.error("Passwords do not match");
        return;
      }

      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(data.phone)) {
        toast.error("Invalid phone number");
        return;
      }

      const passwordRegex =
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
      if (!passwordRegex.test(data.password)) {
        toast.error(
          "Password must have uppercase, lowercase, number & special character"
        );
        return;
      }

      const formData = new FormData();
      formData.append("companyName", data.companyName);
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("password", data.password);
      formData.append("confirmPassword", data.confirmPassword);
      if (data.avatar?.[0]) formData.append("avatar", data.avatar[0]);

      const response = await axios.post("/api/admin/signup", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(response.data?.message || "Signup successful!");
      resetSignup();
      setIsSignedUp(false);
    } catch (error) {
      console.error("Signup error:", error);
      toast.error(
        error.response?.data?.message || "Signup failed. Try again later."
      );
    }
  };

  // ✅ Unified Login (Admin + Employee)
  const submitLogin = async (data) => {
    try {
      const response = await axios.post("/api/login", data);
      const { user, message } = response.data;

      toast.success(message || "Login successful!");

      // ✅ Redirect based on role
      if (user?.role === "ADMIN") {
        router.push("/admin/dashboard");
      } else if (user?.role === "EMPLOYEE") {
        router.push("/employee/dashboard");
      } else if (user?.role === "HR_OFFICER") {
        router.push("/hr/dashboard");
      } else if (user?.role === "PAYROLL_OFFICER") {
        router.push("/payroll/dashboard");
      } else {
        router.push("/dashboard");
      }

      resetLogin();
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-white">
      <div className="relative flex w-[60%] h-[70%] rounded-lg overflow-hidden justify-center items-center shadow-2xl shadow-gray-500">
        <Toaster position="top-center" reverseOrder={false} />

        {/* LEFT PURPLE BOX */}
        <div
          className={`relative z-10 w-1/2 h-full flex justify-center items-center bg-[#714b67] transition-transform duration-1000 ease-in-out ${
            isSignedUp ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* HELLO FRIEND */}
          <div
            className={`absolute flex flex-col justify-center items-center text-center text-white transition-all duration-700 ease-in-out ${
              isSignedUp
                ? "opacity-100 translate-x-0 pointer-events-auto"
                : "opacity-0 translate-x-10 pointer-events-none"
            }`}
          >
            <h1 className="font-extrabold lg:text-3xl md:text-2xl sm:text-xl text-xs mb-2">
              HELLO, FRIEND!
            </h1>
            <p className="md:mb-4 md:w-3/4 text-[14px]">
              Enter your personal details and start your journey with us
            </p>
            <p className="mt-2 text-[14px]">Already have an account?</p>
            <Button
              name={"LOGIN"}
              clickEvent={() => toggle(false)}
              classname={"mt-2"}
            />
          </div>

          {/* WELCOME BACK */}
          <div
            className={`absolute flex flex-col justify-center items-center text-center text-white transition-all duration-700 ease-in-out ${
              isSignedUp
                ? "opacity-0 -translate-x-10 pointer-events-none"
                : "opacity-100 translate-x-0 pointer-events-auto"
            }`}
          >
            <h1 className="font-extrabold lg:text-3xl md:text-2xl sm:text-xl text-xs mb-2">
              WELCOME BACK!
            </h1>
            <p className="md:mb-4 md:w-3/4 text-[14px]">
              To stay connected, please login with your personal info
            </p>
            <p className="mt-2 text-[14px]">Don’t have an account?</p>
            <Button
              name={"SIGNUP"}
              clickEvent={() => toggle(true)}
              classname={"mt-2"}
            />
          </div>
        </div>

        {/* RIGHT WHITE BOX */}
        <div
          className={`w-1/2 h-full flex flex-col justify-center items-center bg-white transition-transform duration-1000 ease-in-out ${
            isSignedUp ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* SIGNUP FORM */}
          <form
            onSubmit={handleSignupSubmit(submitSignUp)}
            className={`w-[80%] absolute text-black flex flex-col justify-center items-center gap-3 transition-all duration-700 ease-in-out ${
              isSignedUp
                ? "opacity-100 translate-x-0 pointer-events-auto"
                : "opacity-0 translate-x-10 pointer-events-none"
            }`}
          >
            <h1 className="text-center mb-5 text-2xl font-bold text-[#714b67]">
              Create Admin Account
            </h1>

            {/* Company Name + Upload Button */}
            <div className="flex items-center w-full gap-2 relative">
              <input
                className="rounded-sm bg-zinc-200 py-1 px-2 w-full focus:outline-2 focus:outline-black"
                type="text"
                placeholder="Company Name"
                {...registerSignup("companyName", {
                  required: "Please enter Company Name",
                })}
              />
              <input
                id="avatarUpload"
                type="file"
                accept="image/*"
                className="hidden"
                {...registerSignup("avatar")}
              />
              <label
                htmlFor="avatarUpload"
                className="cursor-pointer w-9 h-9 flex items-center justify-center rounded-full bg-[#714b67] hover:opacity-90 transition"
                title="Upload Avatar"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="white"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v4h16v-4M12 12V4m0 0l-4 4m4-4l4 4"
                  />
                </svg>
              </label>
            </div>
            {signupErrors.companyName && (
              <p className="text-xs text-red-600 self-start -my-2">
                {signupErrors.companyName?.message}
              </p>
            )}

            <input
              className="rounded-sm bg-zinc-200 py-1 px-2 w-full"
              type="text"
              placeholder="Name"
              {...registerSignup("name", { required: "Please enter your Name" })}
            />
            {signupErrors.name && (
              <p className="text-xs text-red-600 self-start -my-2">
                {signupErrors.name?.message}
              </p>
            )}

            <input
              className="rounded-sm bg-zinc-200 py-1 px-2 w-full"
              type="email"
              placeholder="Email"
              {...registerSignup("email", {
                required: "Please enter your email",
                pattern: {
                  value:
                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid Email",
                },
              })}
            />
            {signupErrors.email && (
              <p className="text-xs text-red-600 self-start -my-2">
                {signupErrors.email.message}
              </p>
            )}

            <input
              className="rounded-sm bg-zinc-200 py-1 px-2 w-full"
              type="tel"
              placeholder="Phone"
              {...registerSignup("phone", {
                required: "Phone number is required",
              })}
            />
            {signupErrors.phone && (
              <p className="text-xs text-red-600 self-start -my-2">
                {signupErrors.phone?.message}
              </p>
            )}

            {/* Password with Eye Toggle */}
            <div className="relative w-full">
              <input
                className="rounded-sm bg-zinc-200 py-1 px-2 w-full pr-8"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                {...registerSignup("password", {
                  required: "Password is required",
                })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative w-full">
              <input
                className="rounded-sm bg-zinc-200 py-1 px-2 w-full pr-8"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                {...registerSignup("confirmPassword", {
                  required: "Confirm Password is required",
                })}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600"
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            <Button
              type={"submit"}
              name={"SignUp"}
              classname={"mt-4 bg-[#714b67] text-white py-1"}
            />
          </form>

          {/* LOGIN FORM */}
          <form
            onSubmit={handleLoginSubmit(submitLogin)}
            className={`w-[80%] absolute text-black flex flex-col justify-center items-center gap-3 transition-all duration-700 ease-in-out ${
              isSignedUp
                ? "opacity-0 -translate-x-10 pointer-events-none"
                : "opacity-100 translate-x-0 pointer-events-auto"
            }`}
          >
            <h1 className="text-center mb-6 text-2xl font-bold text-[#714b67]">
              Login (Admin / Employee)
            </h1>

            <input
              className="rounded-sm bg-zinc-200 py-1 px-2 w-full"
              type="email"
              placeholder="Email"
              {...registerLogin("email", {
                required: "Email is required",
                pattern: {
                  value:
                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid Email",
                },
              })}
            />
            {loginErrors.email && (
              <p className="text-xs text-red-600 self-start -my-2">
                {loginErrors.email?.message}
              </p>
            )}

            <div className="relative w-full">
              <input
                className="rounded-sm bg-zinc-200 py-1 px-2 w-full pr-8"
                type={showLoginPassword ? "text" : "password"}
                placeholder="Password"
                {...registerLogin("password", {
                  required: "Password is required",
                })}
              />
              <button
                type="button"
                onClick={() => setShowLoginPassword(!showLoginPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600"
              >
                {showLoginPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <Button
              type={"submit"}
              name={"Login"}
              classname={"mt-4 bg-[#714b67] text-white py-1"}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
