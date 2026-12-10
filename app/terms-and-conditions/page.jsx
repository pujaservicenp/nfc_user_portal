"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useGetWebsiteTermsAndConditions } from "@/src/api/profile";

export default function TermsAndConditionsPage() {
  const { termsAndConditions, isLoading, isError } = useGetWebsiteTermsAndConditions();

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-500 mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
          {termsAndConditions?.title || "Terms and Conditions"}
        </h1>

        {isLoading && (
          <p className="text-slate-500 text-sm">Loading terms and conditions...</p>
        )}

        {isError && (
          <p className="text-red-600 text-sm">Unable to load terms and conditions right now.</p>
        )}

        {!isLoading && !isError && (
          <div className="mt-4 prose prose-slate max-w-none text-slate-700 leading-7">
            {termsAndConditions?.description ? (
              <div
                dangerouslySetInnerHTML={{ __html: termsAndConditions.description }}
              />
            ) : (
              <p>Terms and conditions content is not available.</p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
