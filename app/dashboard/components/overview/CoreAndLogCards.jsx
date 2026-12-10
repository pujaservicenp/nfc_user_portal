"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { QRCodeSVG } from "qrcode.react";
import { generateCompactVCFQR } from "@/lib/utils";
import {
  ExternalLink,
  Sparkles,
  Share2,
  Mail,
  Eye,
  MousePointer2,
  Star,
  Smartphone,
  Tablet,
  Monitor,
  Download,
} from "lucide-react";
import { useTrackInteraction } from "@/src/api/interactions";

const getLogIcon = (action) => {
  switch (action) {
    case "profile.view":
      return <Eye className="w-4 h-4" style={{ color: "var(--color-info)" }} />;
    case "profile.contact":
      return <MousePointer2 className="w-4 h-4 theme-text" />;
    case "profile.share":
      return (
        <Share2 className="w-4 h-4" style={{ color: "var(--color-success)" }} />
      );
    default:
      return (
        <Star className="w-4 h-4" style={{ color: "var(--color-warning)" }} />
      );
  }
};

const getLogBg = (action) => {
  switch (action) {
    case "profile.view":
      return "rgba(96,165,250,0.12)";
    case "profile.contact":
      return "var(--theme-primary-10)";
    case "profile.share":
      return "rgba(16,185,129,0.12)";
    default:
      return "rgba(251,191,36,0.12)";
  }
};

const formatTime = (ts) => {
  if (!ts) return "-";
  const date = new Date(ts);
  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const getDeviceIcon = (deviceType) => {
  switch (deviceType?.toLowerCase()) {
    case "mobile":
      return <Smartphone className="w-3 h-3 t-muted" />;
    case "tablet":
      return <Tablet className="w-3 h-3 t-muted" />;
    case "desktop":
    default:
      return <Monitor className="w-3 h-3 t-muted" />;
  }
};

export default function CoreAndLogCards({
  profileId,
  cardStyle,
  profileUrl,
  profilePath,
  profileData,
  showDistributeMenu,
  setShowDistributeMenu,
  distributeMenuRef,
  logs,
  logsLoading,
  logsError,
  userEmail,
}) {
  const { trackInteraction } = useTrackInteraction();


  // Generate VCF QR value with contact info
  const qrValue = useMemo(() => {
    if (!profileData) return profileUrl;

    // Extract phone numbers from phone_numbers array where channel is 'phone'
    const phoneNumbers = (profileData.phone_numbers || [])
      .filter((p) => p.channel === "phone")
      .map((p) => p.phone_number);

    return generateCompactVCFQR({
      name: profileData.name,
      phone_numbers: phoneNumbers,
      email: profileData.email,
      organization: profileData.organization,
    });
  }, [profileData, profileUrl]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        distributeMenuRef.current &&
        !distributeMenuRef.current.contains(event.target)
      ) {
        setShowDistributeMenu(false);
      }
    };

    if (showDistributeMenu) {
      document.addEventListener("click", handleClickOutside);
      return () => {
        document.removeEventListener("click", handleClickOutside);
      };
    }
  }, [showDistributeMenu, setShowDistributeMenu, distributeMenuRef]);

  // Track share and close menu
  const handleShare = async (shareType) => {
    try {
      await trackInteraction(profileId, "share");
    } catch (error) {
      console.error("Failed to track share:", error);
    }
    setShowDistributeMenu(false);
  };

  // Build email share link
  const emailSubject = encodeURIComponent("Check out my profile");
  const emailBody = encodeURIComponent(
    `Hi,\n\nI wanted to share my digital profile with you. Check it out here:\n\n${profileUrl}\n\nBest regards`,
  );
  const emailLink = `mailto:?subject=${emailSubject}&body=${emailBody}`;

  // Download QR code as PNG
  const downloadQRCode = () => {
    const svg = document.querySelector('.qr-code-svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    canvas.width = 1000;
    canvas.height = 1000;

    img.onload = () => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${profileData?.name || 'contact'}-qr-code.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      });
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-6">
      <div
        className="lg:col-span-2 p-6 lg:p-7 rounded-[24px] relative overflow-hidden"
        style={cardStyle}
      >
        <div className="absolute top-0 right-0 p-6 lg:p-8">
          <Sparkles className="w-5 h-5 lg:w-6 lg:h-6 theme-text opacity-40" />
        </div>
        <h3 className="text-[34px] lg:text-[38px] font-black tracking-tight leading-none mb-1 t-primary">
          Digital Core
        </h3>
        <p className="text-sm mb-4 t-muted">Your identity. One scan away.</p>
        <div
          className="flex flex-col items-center justify-center p-6 lg:p-8 rounded-[18px] border mb-5 group transition-all"
          style={{
            backgroundColor: "var(--bg-hover)",
            border: "1px dashed var(--border-base)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--theme-primary-30)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--border-base)";
          }}
        >
          <QRCodeSVG
            className="qr-code-svg"
            value={qrValue}
            size={180}
            level="M"
            includeMargin
            bgColor="#ffffff"
            fgColor="#0f172a"
          />
          <div className="mt-4 lg:mt-6 flex items-center gap-3">
            <p className="text-[10px] t-muted font-bold uppercase tracking-widest">
              Scan to save contact
            </p>
            <button
              onClick={downloadQRCode}
              className="p-2 rounded-lg transition-all hover:opacity-70"
              style={{ backgroundColor: "var(--theme-primary-10)" }}
              title="Download QR Code"
            >
              <Download className="w-4 h-4" style={{ color: "var(--theme-primary)" }} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
          <Link
            href={profilePath}
            target="_blank"
            className="w-full py-3 lg:py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:opacity-88"
            style={{
              backgroundColor: "var(--theme-primary)",
              color: "#ffffff",
              boxShadow: "0 6px 18px var(--theme-primary-30)",
            }}
          >
            <ExternalLink className="w-3 h-3 lg:w-4 lg:h-4" /> Live View
          </Link>

          <div className="relative" ref={distributeMenuRef}>
            <button
              onClick={() => setShowDistributeMenu((prev) => !prev)}
              className="w-full py-3 lg:py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, #1e293b, #0f172a)",
                color: "#ffffff",
                boxShadow: "0 4px 14px rgba(15,23,42,0.15)",
              }}
              aria-haspopup="menu"
              aria-expanded={showDistributeMenu}
            >
              <Share2 className="w-3 h-3 lg:w-4 lg:h-4" /> Share
            </button>

            {showDistributeMenu && (
              <div
                className="absolute right-0 bottom-full mb-2 min-w-[180px] rounded-2xl p-2 z-20"
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border-base)",
                  boxShadow: "0 10px 25px rgba(15,23,42,0.12)",
                }}
                role="menu"
              >
                <a
                  href={emailLink}
                  className="w-full px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:opacity-80 transition-opacity"
                  style={{ color: "var(--text-primary)" }}
                  role="menuitem"
                  onClick={() => handleShare("email")}
                >
                  <Mail className="w-4 h-4" /> Email
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(profileUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:opacity-80 transition-opacity"
                  style={{ color: "var(--text-primary)" }}
                  role="menuitem"
                  onClick={() => handleShare("whatsapp")}
                >
                  <i
                    className="fa-brands fa-whatsapp text-sm"
                    aria-hidden="true"
                  />{" "}
                  WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <div
        className="lg:col-span-3 p-6 lg:p-7 rounded-[24px]"
        style={cardStyle}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-[34px] lg:text-[38px] font-black tracking-tight leading-none t-primary">
              Interaction Log
            </h3>
            <p className="text-sm mt-1 t-muted">Your recent NFC activity</p>
          </div>
        </div>
        <div className="space-y-4 max-h-80 overflow-y-auto px-1 pt-1 pb-1">
          {logsLoading ? (
            <div className="text-center py-8">
              <div className="spinner mx-auto mb-4" />
              <p className="text-sm t-muted">Loading logs...</p>
            </div>
          ) : logsError ? (
            <div className="text-center py-8">
              <p className="text-sm" style={{ color: "var(--color-error)" }}>
                Failed to load logs
              </p>
            </div>
          ) : logs && logs.length > 0 ? (
            logs.map((log, i) => (
              <div
                key={log.id || i}
                className="group border-b last:border-b-0 pb-3"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center border group-hover:scale-105 transition-transform flex-shrink-0"
                    style={{
                      backgroundColor: getLogBg(log.action),
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {getLogIcon(log.action)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-black t-primary mb-1">
                          {[log.city, log.country].filter(Boolean).join(", ") ||
                            "Unknown Location"}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 text-xs t-muted">
                          {log.device_type && (
                            <div className="flex items-center gap-1">
                              {getDeviceIcon(log.device_type)}
                              <span className="font-medium capitalize">
                                {log.device_type}
                              </span>
                            </div>
                          )}
                          {log.browser && (
                            <span
                              className="font-medium text-[10px] px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: "var(--bg-hover)" }}
                            >
                              {log.browser.split(" ")[0]}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="text-[10px] font-bold t-faint uppercase tracking-tighter flex-shrink-0">
                        {log.created_at ? formatTime(log.created_at) : "-"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-sm t-muted">No interaction logs available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
