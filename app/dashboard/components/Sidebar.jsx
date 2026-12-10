"use client";
import { useState } from "react";
import {
  LayoutDashboard,
  User,
  CreditCard,
  Sparkles,
  Palette,
  Link2 as LinkIcon,
  ShieldCheck,
  Calendar,
  MoreHorizontal,
  X,
  BookMarked,
} from "lucide-react";
import Image from "next/image";
import {
  useGetWebsiteSiteSettings,
  useGetUserSettings,
} from "@/src/api/profile";
import brandLogo from "@/assets/logo.png";

const API_BASE = "https://growsnapapi.walkershive.com.np/storage/";

const NAV_ITEMS = [
  {
    id: "overview",
    icon: <LayoutDashboard className="w-5 h-5" />,
    label: "Intelligence",
  },
  {
    id: "profile",
    icon: <User className="w-5 h-5" />,
    label: "Digital Identity",
  },
  {
    id: "profileDesign",
    icon: <Palette className="w-5 h-5" />,
    label: "Themes",
  },
  {
    id: "links",
    icon: <LinkIcon className="w-5 h-5" />,
    label: "Social Medias",
  },
  {
    id:"Appointments",
    icon: <Calendar className="w-5 h-5" />,
    label: "Appointments",
  },
  {
    id: "bookings",
    icon: <BookMarked className="w-5 h-5" />,
    label: "Bookings",
  }
];

const SYSTEM_ITEMS = [
  {
    id: "billing",
    icon: <CreditCard className="w-5 h-5" />,
    label: "Subscription",
  },
  {
    id: "settings",
    icon: <ShieldCheck className="w-5 h-5" />,
    label: "Security",
  },
];

// Primary tabs for mobile bottom navigation (most important)
const PRIMARY_MOBILE_ITEMS = [
  {
    id: "overview",
    icon: <LayoutDashboard className="w-5 h-5" />,
    label: "Intelligence",
  },
  {
    id: "profile",
    icon: <User className="w-5 h-5" />,
    label: "Profile",
  },
  {
    id: "links",
    icon: <LinkIcon className="w-5 h-5" />,
    label: "Links",
  },
  {
    id: "more",
    icon: <MoreHorizontal className="w-5 h-5" />,
    label: "More",
  },
];

// Secondary tabs for "More" menu
const SECONDARY_MOBILE_ITEMS = [
  {
    id: "profileDesign",
    icon: <Palette className="w-5 h-5" />,
    label: "Themes",
  },
  {
    id: "Appointments",
    icon: <Calendar className="w-5 h-5" />,
    label: "Appointments",
  },
  {
    id: "bookings",
    icon: <BookMarked className="w-5 h-5" />,
    label: "Bookings",
  },
  ...SYSTEM_ITEMS
];

const ALL_MOBILE_ITEMS = [...NAV_ITEMS, ...SYSTEM_ITEMS];

export default function Sidebar({ activeTab, setActiveTab }) {
  const { siteSettings } = useGetWebsiteSiteSettings();
  const { settings } = useGetUserSettings();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  
  const logoUrl = siteSettings?.site_logo
    ? `${API_BASE}${siteSettings.site_logo}`
    : null;
  const brandLogoSrc = logoUrl || brandLogo;

  const NavBtn = ({ item }) => {
    const isActive = activeTab === item.id;
    return (
      <button
        onClick={() => setActiveTab(item.id)}
        className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all"
        style={{
          backgroundColor: isActive ? "var(--theme-primary-10)" : "transparent",
          color: isActive ? "var(--theme-primary)" : "var(--text-secondary)",
          border: isActive
            ? "1px solid var(--theme-primary-30)"
            : "1px solid transparent",
        }}
        onMouseEnter={(e) => {
          if (!isActive)
            e.currentTarget.style.backgroundColor = "var(--bg-active)";
        }}
        onMouseLeave={(e) => {
          if (!isActive) e.currentTarget.style.backgroundColor = "transparent";
        }}
      >
        <span
          style={{
            color: isActive ? "var(--theme-primary)" : "var(--text-muted)",
          }}
        >
          {item.icon}
        </span>
        {item.label}
      </button>
    );
  };

  // Close mobile menu when activeTab changes
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setShowMobileMenu(false);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="w-64 shrink-0 border-r hidden lg:flex flex-col z-20 lg:h-full"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-base)",
        }}
      >
        {/* Logo Container */}
        <div className="flex items-center justify-center px-3 py-3">
          <Image
            src={brandLogoSrc}
            alt={siteSettings?.site_name || "GrowSnap"}
            width={200}
            height={56}
            className="h-11 w-auto object-contain"
            priority
          />
        </div>
        <nav className="min-h-0 flex-1 overflow-y-auto px-4 py-3 space-y-0.5">
          <p
            className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2 ml-2"
            style={{ color: "var(--text-muted)" }}
          >
            Management
          </p>
          {NAV_ITEMS.map((item) => (
            <NavBtn key={item.id} item={item} />
          ))}

          <div className="pt-4">
            <p
              className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2 ml-2"
              style={{ color: "var(--text-muted)" }}
            >
              System
            </p>
            {SYSTEM_ITEMS.map((item) => (
              <NavBtn key={item.id} item={item} />
            ))}
          </div>
        </nav>

        {/* Elite Status */}
        <div
          className="p-3 border-t"
          style={{ borderColor: "var(--border-base)" }}
        >
          <div
            className="rounded-2xl p-3 text-white relative overflow-hidden group"
            style={{
              background:
                "linear-gradient(145deg, var(--theme-primary), color-mix(in srgb, var(--theme-primary) 58%, #8b5cf6))",
            }}
          >
            <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-white/10 blur-2xl rounded-full group-hover:scale-150 transition-transform duration-700" />
            <div className="relative flex items-center gap-2.5 mb-2.5">
              <Sparkles className="w-5 h-5 shrink-0 text-white/80" />
              <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-wider text-white/75">Current Plan</p><p className="truncate text-sm font-bold">{settings?.pricing_plan?.title || "Starter Plan"}</p></div>
            </div>
            <button
              onClick={() => setActiveTab("billing")}
              className="relative w-full bg-white px-3 py-1.5 rounded-lg text-xs font-bold hover:opacity-90 transition-all"
              style={{ color: "var(--theme-primary)" }}
            >
              View Plan
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <>
        {/* Mobile Bottom Navbar */}
        <nav
          className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-base)",
          }}
        >
          <div className="flex items-center justify-around px-1 py-3">
            {PRIMARY_MOBILE_ITEMS.map((item) => {
              const isActive = item.id === "more" ? false : activeTab === item.id;
              const isMoreActive = SECONDARY_MOBILE_ITEMS.some(secItem => secItem.id === activeTab);
              const showActive = item.id === "more" ? isMoreActive : isActive;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === "more") {
                      setShowMobileMenu(true);
                    } else {
                      handleTabChange(item.id);
                    }
                  }}
                  className="flex flex-col items-center justify-center gap-1 px-4 py-3 rounded-2xl transition-all"
                  style={{
                    color: showActive
                      ? "var(--theme-primary)"
                      : "var(--text-muted)",
                  }}
                >
                  <div
                    className="p-2 rounded-xl"
                    style={{
                      backgroundColor: showActive
                        ? "var(--theme-primary-10)"
                        : "transparent",
                    }}
                  >
                    {item.icon}
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest leading-none">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Mobile "More" Menu Overlay */}
        {showMobileMenu && (
          <div
            className="lg:hidden fixed inset-0 z-[9999] bg-black/20 backdrop-blur-sm"
            onClick={() => setShowMobileMenu(false)}
          >
            <div
              className="absolute bottom-0 left-0 right-0 border-t rounded-t-3xl p-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-base)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black tracking-tight uppercase" style={{ color: "var(--text-primary)" }}>
                  More Options
                </h3>
                <button
                  onClick={() => setShowMobileMenu(false)}
                  className="p-2 rounded-xl transition-colors"
                  style={{ color: "var(--text-muted)" }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Current Plan Card */}
              <div
                className="rounded-2xl p-3 mb-4 text-white relative overflow-hidden"
                style={{
                  background: "linear-gradient(145deg, var(--theme-primary), color-mix(in srgb, var(--theme-primary) 58%, #8b5cf6))",
                }}
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-white/80" />
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider">Current Plan</p>
                    <p className="text-sm font-bold">
                      {settings?.pricing_plan?.title || "Starter Plan"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Menu Items Grid */}
              <div className="grid grid-cols-2 gap-2">
                {SECONDARY_MOBILE_ITEMS.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        handleTabChange(item.id);
                      }}
                      className="flex items-center gap-2 p-3 rounded-xl border transition-all text-left"
                      style={{
                        borderColor: isActive ? "var(--theme-primary)" : "var(--border-subtle)",
                        backgroundColor: isActive ? "var(--theme-primary-10)" : "var(--bg-hover)",
                        color: isActive ? "var(--theme-primary)" : "var(--text-secondary)",
                      }}
                    >
                      <div
                        className="p-2 rounded-xl"
                        style={{
                          backgroundColor: isActive ? "var(--theme-primary-20)" : "var(--bg-active)",
                          color: isActive ? "var(--theme-primary)" : "var(--text-muted)",
                        }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{item.label}</p>
                        <p className="text-xs opacity-70">
                          {item.id === "profileDesign" && "Customize themes"}
                          {item.id === "billing" && "Manage subscription"}
                          {item.id === "settings" && "Security settings"}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Safe area for home indicator */}
              <div className="h-6"></div>
            </div>
          </div>
        )}
      </>
    </>
  );
}
