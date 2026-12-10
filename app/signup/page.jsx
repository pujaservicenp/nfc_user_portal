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
import { registerUser, startGoogleLogin } from "@/src/api/auth";
import { toast } from "sonner";
import { useGetWebsiteSiteSettings } from "@/src/api/profile";
import brandLogo from "@/assets/logo.png";

const API_BASE = "https://growsnapapi.walkershive.com.np/storage/";

// ============================================================
// VALIDATION SCHEMA
// ============================================================

export const SignUpSchema = zod.object({
  name: zod
    .string()
    .min(1, { message: "Name is required" })
    .min(2, { message: "Name must be at least 2 characters" }),

  email: zod
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email format" }),

  executive_title: zod
    .string()
    .min(1, { message: "Executive title is required" })
    .min(2, { message: "Executive title must be at least 2 characters" }),

  organization: zod
    .string()
    .min(1, { message: "Organization is required" })
    .min(2, { message: "Organization must be at least 2 characters" }),

  address: zod
    .string()
    .min(1, { message: "Address is required" })
    .min(5, { message: "Address must be at least 5 characters" }),

  password: zod
    .string()
    .min(1, { message: "Password is required" })
    .min(8, { message: "Password must be at least 8 characters" })
    .refine((pwd) => /[A-Z]/.test(pwd), {
      message: "Password must contain an uppercase letter",
    })
    .refine((pwd) => /[a-z]/.test(pwd), {
      message: "Password must contain a lowercase letter",
    })
    .refine((pwd) => /\d/.test(pwd), {
      message: "Password must contain a number",
    })
    .refine((pwd) => /[@$!%*?&]/.test(pwd), {
      message: "Password must contain a special character (@$!%*?&)",
    }),

  phone_number: zod
    .string()
    .min(1, { message: "Phone number is required" })
    .refine(
      (phone) => {
        const cleanPhone = phone.replace(/\D/g, "").slice(-10);
        return cleanPhone.length === 10;
      },
      { message: "Phone number must be 10 digits" },
    ),

  profile_image: zod
    .instanceof(File)
    .refine((file) => file.type.startsWith("image/"), {
      message: "Please select a valid image file",
    })
    .refine((file) => file.size <= 5 * 1024 * 1024, {
      message: "Image size should be less than 5MB",
    })
    .optional()
    .nullable(),

  organization_logo: zod
    .instanceof(File)
    .refine((file) => file.type.startsWith("image/"), {
      message: "Please select a valid image file",
    })
    .refine((file) => file.size <= 5 * 1024 * 1024, {
      message: "Image size should be less than 5MB",
    })
    .optional()
    .nullable(),
});

// ============================================================
// COMPONENT
// ============================================================

export default function SignupPage() {
  const router = useRouter();
  const { siteSettings } = useGetWebsiteSiteSettings();

  // State
  const [googleLoading, setGoogleLoading] = useState(false);
  const [profileImagePreview, setProfileImagePreview] = useState(null);
  const [organizationLogoPreview, setOrganizationLogoPreview] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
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
    watch,
    setValue,
  } = useForm({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      name: "",
      email: "",
      executive_title: "",
      organization: "",
      address: "",
      password: "",
      phone_number: "",
      profile_image: null,
      organization_logo: null,
    },
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const password = watch("password");

  // Handle Password Requirements
  const getPasswordRequirements = (pwd) => ({
    length: pwd.length >= 8,
    uppercase: /[A-Z]/.test(pwd),
    lowercase: /[a-z]/.test(pwd),
    number: /\d/.test(pwd),
    special: /[@$!%*?&]/.test(pwd),
  });

  const passwordReqs = getPasswordRequirements(password);
  const missingReqs = [
    !passwordReqs.length && "At least 8 characters",
    !passwordReqs.uppercase && "Uppercase letter (A-Z)",
    !passwordReqs.lowercase && "Lowercase letter (a-z)",
    !passwordReqs.number && "Number (0-9)",
    !passwordReqs.special && "Special character (@$!%*?&)",
  ].filter(Boolean);

  // Cleanup previews
  useEffect(() => {
    return () => {
      if (profileImagePreview) URL.revokeObjectURL(profileImagePreview);
      if (organizationLogoPreview) URL.revokeObjectURL(organizationLogoPreview);
    };
  }, [profileImagePreview, organizationLogoPreview]);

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

  const handleProfileImageChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      setValue("profile_image", file);
      setProfileImagePreview(URL.createObjectURL(file));
    }
  };

  const handleOrganizationLogoChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      setValue("organization_logo", file);
      setOrganizationLogoPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = handleSubmit(async (data) => {
    try {
      setErrorMessage("");
      const result = await registerUser(data);

      if (result.success) {
        toast.success("Account created successfully!");
        router.push("/dashboard");
      } else {
        const errorMsg = result.error || "Registration failed";
        setErrorMessage(errorMsg);
        toast.error(errorMsg);
      }
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message ||
        error?.message ||
        "An error occurred during registration";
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
    required = true,
    icon,
    onIconClick,
  ) => {
    const hasError = errors[name];
    return (
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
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

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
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
          Create your account
        </h2>

        <p className="mt-2 text-center text-sm text-slate-600">
          Already have an account{" "}
          <Link
            href="/signin"
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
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
                    Registration Error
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
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="w-full flex justify-center items-center gap-3 py-4 px-4 border border-slate-200 rounded-2xl shadow-sm bg-white text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              <Chrome className="w-5 h-5 text-indigo-600" />
              {googleLoading ? "Connecting..." : "Continue with Google"}
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-500">
                  Or continue with email
                </span>
              </div>
            </div>

            {/* Form */}
            <form
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
              onSubmit={onSubmit}
            >
              {/* Organization Section */}
              <div className="md:col-span-2 flex gap-2 items-center mb-2">
                <div className="h-0.5 flex-1 bg-slate-200" />
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Organization Info
                </span>
                <div className="h-0.5 flex-1 bg-slate-200" />
              </div>

              {renderInput("name", "Company Name", "text", "Acme Corp")}
              {renderInput(
                "email",
                "Company Email",
                "email",
                "company@example.com",
              )}

              <div className="md:col-span-2 flex gap-2 items-center mb-2 mt-4">
                <div className="h-0.5 flex-1 bg-slate-200" />
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Personal Info
                </span>
                <div className="h-0.5 flex-1 bg-slate-200" />
              </div>

              {renderInput("executive_title", "Executive Title", "text", "CEO")}
              {renderInput(
                "organization",
                "Organization",
                "text",
                "Acme Corporation",
              )}
              {renderInput(
                "address",
                "Address",
                "text",
                "123 Main Street",
                true,
              )}

              {renderInput(
                "phone_number",
                "Phone Number",
                "tel",
                "98xxxxxxxx",
                true,
              )}

              {/* Images */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  Profile Image{" "}
                  <span className="text-slate-500 font-normal">(optional)</span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProfileImageChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-slate-700"
                />
                {profileImagePreview && (
                  <img
                    src={profileImagePreview}
                    alt="Profile preview"
                    className="h-20 w-20 rounded-xl object-cover border border-slate-200 mt-3"
                  />
                )}
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  Company Logo{" "}
                  <span className="text-slate-500 font-normal">(optional)</span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleOrganizationLogoChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-slate-700"
                />
                {organizationLogoPreview && (
                  <img
                    src={organizationLogoPreview}
                    alt="Logo preview"
                    className="h-20 w-20 rounded-xl object-cover border border-slate-200 mt-3"
                  />
                )}
              </div>

              {/* Password Section */}
              <div className="md:col-span-2 flex gap-2 items-center mb-2 mt-4">
                <div className="h-0.5 flex-1 bg-slate-200" />
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Security
                </span>
                <div className="h-0.5 flex-1 bg-slate-200" />
              </div>

              <div className="md:col-span-2">
                {renderInput(
                  "password",
                  "Password",
                  showPassword ? "text" : "password",
                  "••••••••",
                  true,
                  showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  ),
                  () => setShowPassword(!showPassword),
                )}

                {password && missingReqs.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-50 rounded-2xl p-3 space-y-2 text-xs border border-slate-200 mt-3"
                  >
                    <p className="text-slate-700 font-semibold">
                      Missing Requirements
                    </p>
                    <div className="space-y-1">
                      {missingReqs.map((req) => (
                        <div
                          key={req}
                          className="flex items-center gap-2 text-slate-500"
                        >
                          <AlertCircle className="w-3 h-3" /> {req}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="md:col-span-2 w-full bg-slate-900 text-white py-4 px-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Creating Account..." : "Create Account"}
                {!isSubmitting && (
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </form>

            {/* Terms */}
            <p className="text-xs text-center text-slate-500 mt-6">
              By signing up, you agree to our{" "}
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
