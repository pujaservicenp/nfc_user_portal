"use client";

import { useState } from "react";

export default function ReachAndTopCards({
  cardStyle,
  graphWidth,
  graphHeight,
  areaPath,
  linePath,
  chartPoints,
  performanceItems,
  analyticsData,
  analyticsLoading,
  analyticsError,
}) {
  // State for time period selection
  const [selectedPeriod, setSelectedPeriod] = useState("30D");
  
  // Check if we have analytics data at all
  const hasAnalyticsResponse = analyticsData && typeof analyticsData === 'object';
  
  // Extract daily metrics for chart generation - handle both possible structures  
  let dailyMetrics = [];
  if (hasAnalyticsResponse) {
    dailyMetrics = analyticsData?.daily_metrics || analyticsData?.data?.daily_metrics || [];
  }
  
  // Extract reach over time data from analytics based on selected period
  const getAllTimeData = () => {
    if (!hasAnalyticsResponse) return { "7D": null, "30D": null, "90D": null };
    
    // If we have daily_metrics, use that for chart data
    if (dailyMetrics.length > 0) {
      const chartData = dailyMetrics.slice(-30).map(metric => ({
        date: metric.date,
        value: parseInt(metric.views) || 0,
        label: new Date(metric.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      }));
      
      return {
        "7D": chartData.slice(-7),
        "30D": chartData.slice(-30),
        "90D": chartData // Use all available data for 90D
      };
    }
    
    // Fallback to other analytics fields if no daily_metrics
    return {
      "7D": analyticsData?.reach_over_time_7d || analyticsData?.reachOverTime7d || null,
      "30D": analyticsData?.reach_over_time_30d || analyticsData?.reachOverTime30d || analyticsData?.reach_over_time || analyticsData?.reachOverTime || null,
      "90D": analyticsData?.reach_over_time_90d || analyticsData?.reachOverTime90d || null,
    };
  };
  
  const allTimeData = getAllTimeData();
  const reachOverTimeData = allTimeData[selectedPeriod];
  const topPerformingElements = hasAnalyticsResponse ? (analyticsData?.top_performing_elements || analyticsData?.topPerformingElements || []) : null;
  
  // Calculate reach growth from daily metrics if available
  const calculateReachGrowth = () => {
    if (!dailyMetrics || dailyMetrics.length < 2) return "0";
    
    const currentPeriodDays = selectedPeriod === "7D" ? 7 : selectedPeriod === "30D" ? 30 : 90;
    const recentData = dailyMetrics.slice(-currentPeriodDays);
    const previousData = dailyMetrics.slice(-currentPeriodDays * 2, -currentPeriodDays);
    
    if (previousData.length === 0) return "0";
    
    const currentTotal = recentData.reduce((sum, metric) => sum + (parseInt(metric.views) || 0), 0);
    const previousTotal = previousData.reduce((sum, metric) => sum + (parseInt(metric.views) || 0), 0);
    
    if (previousTotal === 0) return currentTotal > 0 ? "100" : "0";
    
    const growth = ((currentTotal - previousTotal) / previousTotal) * 100;
    return growth >= 0 ? `+${Math.round(growth)}` : `${Math.round(growth)}`;
  };
  
  const reachGrowth = hasAnalyticsResponse ? calculateReachGrowth() : "0";

  // Time period options
  const timePeriods = [
    { key: "7D", label: "7D" },
    { key: "30D", label: "30D" },
    { key: "90D", label: "90D" }
  ];

  // Determine data availability
  const hasReachData = hasAnalyticsResponse && reachOverTimeData !== null && Array.isArray(reachOverTimeData);
  const hasPerformanceData = hasAnalyticsResponse && topPerformingElements !== null && Array.isArray(topPerformingElements);
  
  // Generate chart data from analytics if available
  let dynamicChartPoints = chartPoints;
  let dynamicAreaPath = areaPath;
  let dynamicLinePath = linePath;
  
  if (hasReachData && graphWidth && graphHeight) {
    // Use real analytics data (even if values are 0)
    const reachValues = reachOverTimeData.map(item => item.value || item.reach || 0);
    const maxValue = Math.max(...reachValues, 1); // Ensure minimum value of 1 to avoid division by 0
    
    dynamicChartPoints = reachValues.map((val, idx) => {
      const x = (idx / Math.max(reachValues.length - 1, 1)) * graphWidth;
      const y = graphHeight - (val / maxValue) * graphHeight;
      return { x, y, val };
    });
    
    dynamicLinePath = dynamicChartPoints
      .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`)
      .join(" ");
    
    dynamicAreaPath = `${dynamicLinePath} L ${graphWidth} ${graphHeight} L 0 ${graphHeight} Z`;
  } else if (hasAnalyticsResponse && reachOverTimeData !== null) {
    // Analytics responded but no data - show empty/zero chart
    const zeroValues = [0, 0, 0, 0, 0];
    dynamicChartPoints = zeroValues.map((val, idx) => {
      const x = (idx / (zeroValues.length - 1)) * graphWidth;
      const y = graphHeight; // Bottom of chart for zero values
      return { x, y, val };
    });
    
    dynamicLinePath = dynamicChartPoints
      .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`)
      .join(" ");
    
    dynamicAreaPath = `${dynamicLinePath} L ${graphWidth} ${graphHeight} L 0 ${graphHeight} Z`;
  }

  // Format performance items from analytics data
  const displayPerformanceItems = hasPerformanceData 
    ? topPerformingElements.slice(0, 4).map(item => ({
        label: item.name || item.label || item.element || 'Unknown',
        value: item.percentage || item.value || item.clicks || 0,
        color: item.color || getDefaultColor(item.name || item.label),
        icon: getElementIcon(item.name || item.label || item.element),
      }))
    : hasAnalyticsResponse 
    ? [] // Analytics responded but no performance data - show empty
    : performanceItems; // No analytics response - show mock data

  // Helper functions for mapping analytics data
  function getDefaultColor(elementName) {
    const colorMap = {
      'phone': '#22c55e',
      'email': '#f97316', 
      'website': '#3b82f6',
      'instagram': '#d946ef',
      'linkedin': '#0077b5',
      'twitter': '#1da1f2',
      'facebook': '#1877f2',
    };
    return colorMap[elementName?.toLowerCase()] || '#6b7280';
  }

  function getElementIcon(elementName) {
    const iconMap = {
      'phone': '📞',
      'email': '✉️',
      'website': '🌐',
      'instagram': '📷',
      'linkedin': '💼', 
      'twitter': '🐦',
      'facebook': '👤',
    };
    return iconMap[elementName?.toLowerCase()] || '🔗';
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
      <div className="rounded-[20px] p-5 lg:p-6" style={cardStyle}>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h4 className="text-lg font-black t-primary">Reach Over Time</h4>
            <p className="text-xs t-muted mt-1">Track how your reach is growing.</p>
          </div>
          <div className="flex items-center gap-1">
            {timePeriods.map((period) => (
              <button
                key={period.key}
                onClick={() => setSelectedPeriod(period.key)}
                className="px-2 py-1 text-[10px] font-bold rounded-md transition-all hover:opacity-80"
                style={{
                  backgroundColor: selectedPeriod === period.key ? "var(--theme-primary-10)" : "var(--bg-hover)",
                  color: selectedPeriod === period.key ? "var(--theme-primary)" : "var(--text-muted)",
                }}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl p-3" style={{ backgroundColor: "var(--bg-hover)" }}>
          {analyticsLoading ? (
            <div className="w-full h-32 flex items-center justify-center">
              <div className="text-center">
                <div className="spinner mx-auto mb-2" />
                <p className="text-xs t-muted">Loading chart data...</p>
              </div>
            </div>
          ) : analyticsError ? (
            <div className="w-full h-32 flex items-center justify-center">
              <p className="text-xs text-red-600">Failed to load chart data</p>
            </div>
          ) : (
            <svg viewBox={`0 0 ${graphWidth} ${graphHeight}`} className="w-full h-32" preserveAspectRatio="none" role="img" aria-label="Reach over time line chart">
              <path d={dynamicAreaPath} fill="rgba(99,102,241,0.12)" />
              <path d={dynamicLinePath} fill="none" stroke="#7c6bff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              {dynamicChartPoints.map((p, idx) => (
                <circle key={`p-${idx}`} cx={p.x} cy={p.y} r="3.5" fill="#7c6bff" opacity={idx === dynamicChartPoints.length - 1 ? 1 : 0.35} />
              ))}
            </svg>
          )}
          <div className="mt-2 flex justify-between text-[10px] font-semibold t-muted">
            {hasReachData && reachOverTimeData.length > 0 ? (
              reachOverTimeData.slice(0, 5).map((item, idx) => (
                <span key={idx}>{item.label || item.date || `Day ${idx + 1}`}</span>
              ))
            ) : hasAnalyticsResponse ? (
              // Analytics responded but no/empty data - show appropriate labels
              selectedPeriod === "7D" ? (
                ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"].map((label, idx) => (
                  <span key={idx}>{label}</span>
                ))
              ) : selectedPeriod === "90D" ? (
                ["3 months ago", "2 months ago", "1 month ago", "2 weeks ago", "Now"].map((label, idx) => (
                  <span key={idx}>{label}</span>
                ))
              ) : (
                // Default 30D labels
                <>
                  <span>May 1</span>
                  <span>May 8</span>
                  <span>May 15</span>
                  <span>May 22</span>
                  <span>May 29</span>
                </>
              )
            ) : (
              // No analytics response - show fallback labels
              selectedPeriod === "7D" ? (
                ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"].map((label, idx) => (
                  <span key={idx}>{label}</span>
                ))
              ) : selectedPeriod === "90D" ? (
                ["3 months ago", "2 months ago", "1 month ago", "2 weeks ago", "Now"].map((label, idx) => (
                  <span key={idx}>{label}</span>
                ))
              ) : (
                // Default 30D labels
                <>
                  <span>May 1</span>
                  <span>May 8</span>
                  <span>May 15</span>
                  <span>May 22</span>
                  <span>May 29</span>
                </>
              )
            )}
          </div>
        </div>

        <p className="mt-3 text-xs" style={{ color: reachGrowth?.startsWith('-') ? "#ef4444" : "#16a34a" }}>
          {hasAnalyticsResponse ? 
            `Your reach ${reachGrowth?.startsWith('-') ? 'decreased' : 'increased'} ${Math.abs(parseFloat(reachGrowth || "0"))}% compared to the previous ${selectedPeriod.toLowerCase()}.` :
            `Your reach increased 24.6% compared to the previous ${selectedPeriod.toLowerCase()}.`
          }
        </p>
      </div>

      <div className="rounded-[20px] p-5 lg:p-6" style={cardStyle}>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h4 className="text-lg font-black t-primary">Top Performing Elements</h4>
            <p className="text-xs t-muted mt-1">See which parts of your profile get the most clicks.</p>
          </div>
        
        </div>

        <div className="space-y-3">
          {analyticsLoading ? (
            <div className="text-center py-4">
              <div className="spinner mx-auto mb-2" />
              <p className="text-xs t-muted">Loading performance data...</p>
            </div>
          ) : analyticsError ? (
            <div className="text-center py-4">
              <p className="text-xs text-red-600">Failed to load performance data</p>
            </div>
          ) : displayPerformanceItems.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-xs t-muted">No performance data available</p>
            </div>
          ) : (
            displayPerformanceItems.map((item) => (
              <div key={item.label} className="grid grid-cols-[96px_1fr_36px] items-center gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold t-primary">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs" style={{ backgroundColor: "var(--bg-hover)" }}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                <div className="h-2.5 rounded-full" style={{ backgroundColor: "var(--bg-hover)" }}>
                  <div className="h-2.5 rounded-full" style={{ width: `${Math.min(100, Math.max(0, item.value))}%`, backgroundColor: item.color }} />
                </div>
                <span className="text-xs font-bold t-secondary text-right">{Math.round(item.value)}%</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
