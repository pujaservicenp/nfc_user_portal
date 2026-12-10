"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, LogOut } from "lucide-react";
import { toast } from "sonner";
import { logout } from "@/src/api/auth";
import { API_BASE as API_URL } from "@/src/config/api";

const API_BASE = "https://growsnapapi.walkershive.com.np/";

export default function AccountSelectorPage() {
  const router = useRouter();
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAccountId, setSelectedAccountId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const token = localStorage.getItem("access_token");

        if (!token) {
          toast.error("Authentication required. Redirecting to login...");
          router.push("/signin");
          return;
        }

        const response = await fetch(`${API_URL}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          if (response.status === 401) {
            localStorage.removeItem("access_token");
            router.push("/signin");
            return;
          }
          throw new Error("Failed to fetch accounts");
        }

        const data = await response.json();
        const profileData = data.data || data;

        // For now, we'll treat the current profile as the only account
        // You can extend this to support multiple accounts per user
        const account = {
          id: profileData.id,
          name: profileData.name || "My Account",
          email: profileData.email,
          executive_title: profileData.executive_title,
          organization: profileData.organization,
          profile_image: profileData.profile_image,
        };

        setAccounts([account]);
        setSelectedAccountId(account.id);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching accounts:", error);
        toast.error("Failed to load accounts");
        setLoading(false);
      }
    };

    fetchAccounts();
  }, [router]);

  const handleSelectAccount = async () => {
    if (!selectedAccountId) {
      toast.error("Please select an account");
      return;
    }

    setSubmitting(true);
    try {
      // The account is already selected, just redirect to dashboard
      router.push("/dashboard");
    } catch (error) {
      console.error("Error selecting account:", error);
      toast.error("Failed to select account");
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading your accounts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Welcome!
          </h1>
          <p className="text-lg text-slate-600">
            Select an account to continue
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-100 p-8"
        >
          {accounts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-600 mb-6">No accounts found</p>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="space-y-4 mb-8">
              {accounts.map((account) => (
                <motion.div
                  key={account.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedAccountId(account.id)}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                    selectedAccountId === account.id
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-slate-200 bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900">
                        {account.name}
                      </h3>
                      {account.executive_title && (
                        <p className="text-sm text-slate-600 mt-1">
                          {account.executive_title}
                        </p>
                      )}
                      {account.organization && (
                        <p className="text-sm text-slate-500">
                          at {account.organization}
                        </p>
                      )}
                      <p className="text-xs text-slate-500 mt-2">
                        {account.email}
                      </p>
                    </div>
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                        selectedAccountId === account.id
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-3">
            <button
              onClick={handleSelectAccount}
              disabled={submitting || !selectedAccountId}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 px-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group"
            >
              {submitting ? "Loading..." : "Continue"}
              {!submitting && (
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              )}
            </button>

            <button
              onClick={handleLogout}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-4 px-4 rounded-2xl font-semibold transition-all flex items-center justify-center gap-2"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </motion.div>

        <p className="text-center text-sm text-slate-500 mt-8">
          Don&apos;t have an account yet?{" "}
          <a href="/signup" className="text-indigo-600 font-semibold hover:underline">
            Create one
          </a>
        </p>
      </div>
    </div>
  );
}
