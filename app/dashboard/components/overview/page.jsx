"use client";
import { useState, useEffect, useRef } from "react";
import { Eye, QrCode, Download } from "lucide-react";
import MetricsCards from "@/app/dashboard/components/overview/MetricsCards";
import DailyMetricsCard from "@/app/dashboard/components/overview/DailyMetricsCard";
import CoreAndLogCards from "@/app/dashboard/components/overview/CoreAndLogCards";
import ReachAndTopCards from "@/app/dashboard/components/overview/ReachAndTopCards";
import FunnelAndHeatmapCards from "@/app/dashboard/components/overview/FunnelAndHeatmapCards";

const METRICS_STORAGE_KEY = "growsnap_previous_metrics";

export default function OverviewTab({
  profileData,
  metrics,
  metricsLoading,
  metricsError,
  logs,
  logsLoading,
  logsError,
  analyticsData,
  analyticsLoading,
  analyticsError,
}) {
  const { slug, id, name, username } = profileData || {};
  const normalizedMetrics =
    metrics?.aggregated || metrics?.data?.aggregated || metrics || null;

  const nameSlug = (username || "")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  const hasNonNumericSlug = Boolean(slug) && !/^\d+$/.test(String(slug));
  const publicProfileKey = hasNonNumericSlug ? slug : nameSlug || id || "";
  const profilePath = `/${publicProfileKey}`;

  const [profileUrl, setProfileUrl] = useState(
    `https://grow-snap.app${profilePath}`,
  );
  const [showDistributeMenu, setShowDistributeMenu] = useState(false);
  const [percentages, setPercentages] = useState({
    views: "+0%",
    contacts: "+0%",
    shares: "+0%",
  });
  const distributeMenuRef = useRef(null);
  useEffect(() => {
    setProfileUrl(`${window.location.origin}${profilePath}`);
  }, [profilePath]);

  // Calculate percentages based on previous metrics
  useEffect(() => {
    if (!metrics || metricsLoading) return;

    const currentViews = parseInt(
      normalizedMetrics?.total_views ?? normalizedMetrics?.totalViews ?? 0,
    );
    const currentContacts = parseInt(
      normalizedMetrics?.total_contacts ??
        normalizedMetrics?.totalContacts ??
        0,
    );
    const currentShares = parseInt(
      normalizedMetrics?.total_shares ?? normalizedMetrics?.totalShares ?? 0,
    );

    // Try to get previous metrics from localStorage
    let previousMetrics = null;
    try {
      const stored = localStorage.getItem(METRICS_STORAGE_KEY);
      if (stored) {
        previousMetrics = JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed to parse previous metrics:", e);
    }

    // Calculate percentage changes
    const calculatePercentage = (current, previous) => {
      if (!previous || previous === 0) {
        return current > 0 ? "+100%" : "0%";
      }
      const change = ((current - previous) / previous) * 100;
      if (change > 0) {
        return `+${Math.round(change)}%`;
      } else if (change < 0) {
        return `${Math.round(change)}%`;
      }
      return "0%";
    };

    const newPercentages = {
      views: calculatePercentage(currentViews, previousMetrics?.views),
      contacts: calculatePercentage(currentContacts, previousMetrics?.contacts),
      shares: calculatePercentage(currentShares, previousMetrics?.shares),
    };

    setPercentages(newPercentages);

    // Store current metrics for next comparison (update periodically)
    const now = Date.now();
    const lastUpdate = previousMetrics?.timestamp || 0;
    const hoursSinceUpdate = (now - lastUpdate) / (1000 * 60 * 60);

    // Update stored metrics if it's been more than 24 hours
    if (hoursSinceUpdate >= 24 || !previousMetrics) {
      try {
        localStorage.setItem(
          METRICS_STORAGE_KEY,
          JSON.stringify({
            views: currentViews,
            contacts: currentContacts,
            shares: currentShares,
            timestamp: now,
          }),
        );
      } catch (e) {
        console.error("Failed to store metrics:", e);
      }
    }
  }, [normalizedMetrics, metricsLoading]);

  // Use analytics aggregated data if available, otherwise fall back to metrics
  const hasAnalyticsData = analyticsData && typeof analyticsData === "object";

  // Handle both possible data structures
  const aggregatedData = hasAnalyticsData
    ? analyticsData.aggregated || analyticsData?.data?.aggregated
    : null;
  let dailyMetrics = [];
  if (hasAnalyticsData) {
    dailyMetrics =
      analyticsData?.daily_metrics || analyticsData?.data?.daily_metrics || [];
  }
  const latestDaily = dailyMetrics.length
    ? dailyMetrics[dailyMetrics.length - 1]
    : null;
  const previousDaily =
    dailyMetrics.length > 1 ? dailyMetrics[dailyMetrics.length - 2] : null;

  const latestViews = Number(latestDaily?.views ?? 0);
  const prevViews = Number(previousDaily?.views || 0);
  const viewsDelta =
    prevViews > 0
      ? Math.round(((latestViews - prevViews) / prevViews) * 100)
      : 0;
  const aggregatedViews = Number(aggregatedData?.total_views ?? 0);
  const resolvedApiViews = latestDaily ? latestViews : aggregatedViews;
  const apiStat = {
    label: "Daily Views",
    value: analyticsLoading ? "..." : resolvedApiViews,
    icon: <Eye className="w-5 h-5" style={{ color: "var(--color-info)" }} />,
    trend: analyticsLoading
      ? "SYNC"
      : analyticsError
        ? "0%"
        : latestDaily
          ? viewsDelta > 0
            ? `+${viewsDelta}%`
            : viewsDelta < 0
              ? `${viewsDelta}%`
              : "0%"
          : percentages.views,
  };

  const stats = [
    {
      label: "Total Reach",
      value:
        aggregatedData?.total_views ??
        normalizedMetrics?.total_views ??
        normalizedMetrics?.totalViews ??
        "0",
      icon: <Eye className="w-5 h-5" style={{ color: "var(--color-info)" }} />,
      trend: percentages.views,
    },
    {
      label: "Saved Contacts",
      value:
        aggregatedData?.total_contacts ??
        normalizedMetrics?.total_contacts ??
        normalizedMetrics?.totalContacts ??
        "0",
      icon: (
        <Download
          className="w-5 h-5"
          style={{ color: "var(--color-success)" }}
        />
      ),
      trend: percentages.contacts,
    },
    {
      label: "Profile Shares",
      value:
        aggregatedData?.total_shares ??
        normalizedMetrics?.total_shares ??
        normalizedMetrics?.totalShares ??
        "0",
      icon: <QrCode className="w-5 h-5 theme-text" />,
      trend: percentages.shares,
    },
  ];

  const statCardBackgrounds = [
    "linear-gradient(135deg, #7367f0 0%, #57a2ff 100%)",
    "linear-gradient(135deg, #66a5ff 0%, #6ecdf7 100%)",
    "linear-gradient(135deg, #4caf77 0%, #74d38f 100%)",
  ];

  const wavePattern =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 70' fill='none'%3E%3Cpath d='M4 50 C 24 36, 42 36, 62 50 C 82 64, 100 64, 120 50 C 140 36, 158 36, 178 50 C 198 64, 214 64, 218 50' stroke='white' stroke-width='3' stroke-linecap='round' opacity='0.32'/%3E%3Cpath d='M4 58 C 24 44, 42 44, 62 58 C 82 72, 100 72, 120 58 C 140 44, 158 44, 178 58 C 198 72, 214 72, 218 58' stroke='white' stroke-width='2.2' stroke-linecap='round' opacity='0.22'/%3E%3C/svg%3E\")";

  const cardStyle = {
    backgroundColor: "var(--bg-card)",
    border: "1px solid var(--border-base)",
  };

  const viewsValue = Number(
    aggregatedData?.total_views ??
      normalizedMetrics?.total_views ??
      normalizedMetrics?.totalViews ??
      0,
  );
  const reachPoints = [18, 22, 35, 31, 46, 57, 49, 66].map((factor) =>
    Math.max(8, Math.round((viewsValue || 1000) * (factor / 100))),
  );

  const maxReach = Math.max(...reachPoints, 1);
  const graphWidth = 420;
  const graphHeight = 130;
  const chartPoints = reachPoints.map((val, idx) => {
    const x = (idx / (reachPoints.length - 1)) * graphWidth;
    const y = graphHeight - (val / maxReach) * graphHeight;
    return { x, y, val };
  });

  const linePath = chartPoints
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath = `${linePath} L ${graphWidth} ${graphHeight} L 0 ${graphHeight} Z`;

  const performanceItems = [
    { label: "Instagram", value: 40, color: "#d946ef", icon: "📷" },
    { label: "Phone", value: 26, color: "#22c55e", icon: "📞" },
    { label: "Website", value: 22, color: "#3b82f6", icon: "🌐" },
    { label: "Email", value: 11, color: "#f97316", icon: "✉️" },
  ];

  const funnelSteps = [
    {
      label: "NFC Taps",
      subtitle: "Total interactions via NFC or QR",
      value: 1240,
      percent: "",
      color: "#635bff",
    },
    {
      label: "Profile Views",
      subtitle: "Users who viewed your profile",
      value: 820,
      percent: "40%",
      color: "#5a8dff",
    },
    {
      label: "Actions Taken",
      subtitle: "Contacts saved / links clicked",
      value: 180,
      percent: "22%",
      color: "#67c48f",
    },
  ];

  const heatmapDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const heatmapSlots = ["12 AM", "4 AM", "8 AM", "12 PM", "4 PM", "8 PM"];
  const heatmapValues = [
    [1, 1, 2, 2, 3, 2],
    [1, 1, 2, 2, 3, 3],
    [1, 2, 2, 3, 4, 3],
    [1, 2, 2, 3, 4, 4],
    [2, 2, 3, 4, 5, 4],
    [1, 2, 2, 3, 4, 3],
    [1, 1, 2, 2, 3, 2],
  ];

  const heatmapColor = (level) => {
    const palette = [
      "#eff2ff",
      "#dbe4ff",
      "#c1ceff",
      "#99abff",
      "#6f84ff",
      "#5063f3",
    ];
    return palette[Math.max(0, Math.min(level, palette.length - 1))];
  };

  return (
    <div className="space-y-6 lg:space-y-7">
      <MetricsCards
        metricsLoading={metricsLoading}
        metricsError={metricsError}
        stats={stats}
        statCardBackgrounds={statCardBackgrounds}
        wavePattern={wavePattern}
        apiStat={apiStat}
        analyticsData={analyticsData}
        analyticsLoading={analyticsLoading}
        analyticsError={analyticsError}
      />

      {/* <DailyMetricsCard
        analyticsData={analyticsData}
        analyticsLoading={analyticsLoading}
        analyticsError={analyticsError}
        cardStyle={cardStyle}
      /> */}

      <CoreAndLogCards
        profileId={id}
        cardStyle={cardStyle}
        profileUrl={profileUrl}
        profilePath={profilePath}
        profileData={profileData}
        showDistributeMenu={showDistributeMenu}
        setShowDistributeMenu={setShowDistributeMenu}
        distributeMenuRef={distributeMenuRef}
        logs={logs}
        logsLoading={logsLoading}
        logsError={logsError}
        userEmail={profileData?.email}
      />
      {/* 
      <ReachAndTopCards
        cardStyle={cardStyle}
        graphWidth={graphWidth}
        graphHeight={graphHeight}
        areaPath={areaPath}
        linePath={linePath}
        chartPoints={chartPoints}
        performanceItems={performanceItems}
        analyticsData={analyticsData}
        analyticsLoading={analyticsLoading}
        analyticsError={analyticsError}
      /> */}

      {/* <FunnelAndHeatmapCards
        cardStyle={cardStyle}
        funnelSteps={funnelSteps}
        heatmapDays={heatmapDays}
        heatmapSlots={heatmapSlots}
        heatmapValues={heatmapValues}
        heatmapColor={heatmapColor}
        analyticsData={analyticsData}
        analyticsLoading={analyticsLoading}
        analyticsError={analyticsError}
      /> */}
    </div>
  );
}
