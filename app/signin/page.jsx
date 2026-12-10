"use client";

import { z as zod } from "zod";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Chrome, Eye, EyeOff, AlertCircle } from "lucide-react";
import { loginWithCredentials, startGoogleLogin } from "@/src/api/auth";
import { toast } from "sonner";
import { useGetWebsiteSiteSettings } from "@/src/api/profile";
import brandLogo from "@/assets/logo.png";
import { API_BASE as API_URL } from "@/src/config/api";

const API_BASE = "https://growsnapapi.walkershive.com.np/storage/";

// ============================================================
// VALIDATION SCHEMA
// ============================================================

export const SignInSchema = zod.object({
  email: zod
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email format" }),

  password: zod
    .string()
    .min(1, { message: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters" }),
});

// ============================================================
// HELPER FUNCTIONS
// ============================================================

function getCookieValue(name) {
  const prefix = `${name}=`;
  const cookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith(prefix));

  if (!cookie) return null;
  return decodeURIComponent(cookie.slice(prefix.length));
}

// ============================================================
// COMPONENT
// ============================================================

export default function SigninPage() {
  const router = useRouter();
  const { siteSettings } = useGetWebsiteSiteSettings();

  // State
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const logoUrl = siteSettings?.site_logo
    ? `${API_BASE}${siteSettings.site_logo}`
    : null;
  const brandLogoSrc = logoUrl || brandLogo;

  // Form Setup
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  // Check existing session
  useEffect(() => {
    const checkExistingSession = async () => {
      const token =
        localStorage.getItem("access_token") || getCookieValue("access_token");
      if (!token) {
        setCheckingAuth(false);
        return;
      }

      localStorage.setItem("access_token", token);

      try {
        const response = await fetch(`${API_URL}/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.ok) {
          router.replace("/dashboard");
        } else {
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
          localStorage.removeItem("user");
          setCheckingAuth(false);
        }
      } catch {
        setCheckingAuth(false);
      }
    };

    checkExistingSession();

    const handleMessage = (event) => {
      if (event.data?.type === "AUTH_SUCCESS") {
        const { accessToken, user } = event.data;
        if (accessToken) {
          localStorage.setItem("access_token", accessToken);
          if (user) localStorage.setItem("user", JSON.stringify(user));
          toast.success("Welcome back!");
          router.push("/dashboard");
        }
      } else if (event.data?.type === "AUTH_ERROR") {
        toast.error(`Authentication failed: ${event.data.error}`);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [router]);

  // Handlers
  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    try {
      await startGoogleLogin();
    } catch (error) {
      toast.error(error?.message || "Failed to start Google login");
      setGoogleLoading(false);
    }
  };

  const onSubmit = handleSubmit(async (data) => {
    try {
      setErrorMessage("");
      const result = await loginWithCredentials(data.email, data.password);

      if (result.success) {
        toast.success("Welcome back!");
        router.push("/dashboard");
      } else {
        const errorMsg = result.error || "Login failed";
        setErrorMessage(errorMsg);
        toast.error(errorMsg);
      }
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message ||
        error?.message ||
        "An error occurred during login";
      setErrorMessage(errorMsg);
      toast.error(errorMsg);
    }
  });

  // Render field error
  const renderFieldError = (fieldErrors) => {
    if (!fieldErrors) return null;
    return (
      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
        <AlertCircle className="w-3 h-3" /> {fieldErrors.message}
      </p>
    );
  };

  // Render input field
  const renderInput = (
    name,
    label,
    type = "text",
    placeholder = "",
    icon,
    onIconClick,
  ) => {
    const hasError = errors[name];
    return (
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-1">
          {label}
          <span className="text-red-500 ml-1">*</span>
        </label>
        <div className="relative">
          <input
            {...register(name)}
            type={type}
            placeholder={placeholder}
            className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all ${
              hasError
                ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                : "border-slate-200 focus:ring-indigo-500/20 focus:border-indigo-500"
            }`}
          />
          {icon && (
            <button
              type="button"
              onClick={onIconClick}
              className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-slate-700"
            >
              {icon}
            </button>
          )}
        </div>
        {renderFieldError(hasError)}
      </div>
    );
  };

  // Loading state
  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/" className="flex justify-center items-center gap-1">
          <Image
            src={brandLogoSrc}
            alt={siteSettings?.site_name || "GrowSnap"}
            width={220}
            height={62}
            className="h-14 sm:h-16 w-auto object-contain"
            priority
          />
        </Link>

        <h2 className="text-center text-3xl font-extrabold text-slate-900 mt-6">
          Sign in to your account
        </h2>

        {/* <p className="mt-2 text-center text-sm text-slate-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            Create one
          </Link>
        </p> */}
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-[32px] sm:px-10 border border-slate-100"
        >
          {/* Error Alert */}
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 bg-red-50 border border-red-200 rounded-2xl p-4"
            >
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-red-600 mb-1">
                    Login Error
                  </p>
                  <p className="text-sm text-red-600/80 break-words">
                    {errorMessage}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          <div className="space-y-6">
            {/* Google Login */}
            {/* <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="w-full flex justify-center items-center gap-3 py-4 px-4 border border-slate-200 rounded-2xl shadow-sm bg-white text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              <Chrome className="w-5 h-5 text-indigo-600" />
              {googleLoading ? "Connecting..." : "Continue with Google"}
            </button> */}

            {/* <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-500">
                   Continue with email
                </span>
              </div>
            </div> */}

            {/* Form */}
            <form className="space-y-4" onSubmit={onSubmit}>
              {renderInput(
                "email",
                "Email address",
                "email",
                "you@example.com",
              )}

              {renderInput(
                "password",
                "Password",
                showPassword ? "text" : "password",
                "••••••••",
                showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                ),
                () => setShowPassword(!showPassword),
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-900 text-white py-4 px-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
                {!isSubmitting && (
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </form>

            {/* Terms */}
            <p className="text-xs text-center text-slate-500 mt-6">
              By signing in, you agree to our{" "}
              <Link
                href="/terms-and-conditions"
                className="text-indigo-600 hover:underline"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy-policy"
                className="text-indigo-600 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
