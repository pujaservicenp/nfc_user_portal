"use client";
import { useEffect, useRef } from "react";
import { Bell, Search, ShieldCheck, ChevronDown, LogOut } from "lucide-react";
import { axiosInstance } from "@/src/api/axios";
import { endpoints } from "@/src/api/endpoints";

const IMAGE_BASE = "https://growsnapapi.walkershive.com.np/";

const resolveImage = (profileData) => {
  const raw = profileData?.profile_image || profileData?.featured_image || null;
  if (!raw) return "/placeholder.svg";
  if (raw.startsWith("http")) return raw;
  return `${IMAGE_BASE}${raw}`;
};

export default function DashboardHeader({ activeTab, profileData, showDropdown, setShowDropdown }) {
  const { name, designation, executive_title } = profileData || {};
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!showDropdown) return;
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [showDropdown, setShowDropdown]);

  const handleLogout = async () => {
    try { await axiosInstance.post(endpoints.logout); } catch {}
    finally {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");
      localStorage.removeItem("activeTheme");
      document.cookie = "access_token=; path=/; max-age=0; SameSite=Lax";
      setTimeout(() => window.location.replace("/signin"), 100);
    }
  };

  return (
    <header
      className="h-16 md:h-20 border-b px-4 md:px-8 flex items-center justify-between sticky top-0 z-30"
      style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-base)" }}
    >
      <div className="flex items-center gap-3 md:gap-4">
        <h2
          className="text-xl md:text-2xl font-black tracking-tight"
          style={{ color: "var(--text-primary)" }}
        >
          NFC by Smart Enrolls
        </h2>
    
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        {/* <div className="relative hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input
            type="text"
            placeholder="Search Intelligence..."
            className="py-2.5 pl-12 pr-6 rounded-full w-64 text-xs font-bold focus:outline-none transition-all"
            style={{
              backgroundColor: "var(--bg-active)",
              border: "1px solid var(--border-base)",
              color: "var(--text-primary)",
            }}
            onFocus={e => { e.target.style.borderColor = "var(--theme-primary-30)"; e.target.style.boxShadow = "0 0 0 3px var(--theme-primary-10)"; }}
            onBlur={e  => { e.target.style.borderColor = "var(--border-base)";      e.target.style.boxShadow = "none"; }}
          />
        </div> */}

        {/* Bell */}
        {/* <button
          className="relative p-2.5 rounded-xl border transition-all hidden sm:block"
          style={{ backgroundColor: "var(--bg-active)", borderColor: "var(--border-base)", color: "var(--text-muted)" }}
          onMouseEnter={e => e.currentTarget.style.color = "var(--text-primary)"}
          onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-[#0A0A0B]" />
        </button> */}

        {/* Profile */}
        <div ref={profileMenuRef} className="relative">
          <div
            className="flex items-center gap-2 md:gap-3 pl-2 md:pl-4 pr-2 py-2 border-l cursor-pointer rounded-lg hover:bg-opacity-50 transition-all"
            style={{ borderColor: "var(--border-base)", minHeight: "44px" }}
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="text-right hidden sm:block">
              <p className="text-xs font-black" style={{ color: "var(--text-primary)" }}>{name || "Loading..."}</p>
              <p className="text-[10px] font-bold" style={{ color: "var(--text-muted)" }}>
                {executive_title || designation || "Elite Member"}
              </p>
            </div>
            <div
              className="w-10 h-10 md:w-10 md:h-10 rounded-xl border-2 overflow-hidden"
              style={{ borderColor: "var(--border-base)" }}
            >
              <img
                src={resolveImage(profileData)}
                alt="Avatar"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = "/placeholder.svg"; }}
              />
            </div>
            <ChevronDown className="w-3 h-3 md:w-4 md:h-4" style={{ color: "var(--text-secondary)" }} />
          </div>

          {showDropdown && (
            <div
              className="absolute right-0 mt-2 md:mt-3 w-48 border rounded-xl shadow-lg z-50 overflow-hidden"
              style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-base)" }}
            >
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 md:px-5 py-3 text-sm font-medium transition-colors"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = "var(--bg-active)"; e.currentTarget.style.color = "var(--text-primary)"; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "var(--text-secondary)"; }}
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}