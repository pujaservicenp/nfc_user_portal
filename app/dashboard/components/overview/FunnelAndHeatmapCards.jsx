"use client";

export default function FunnelAndHeatmapCards({
  cardStyle,
  funnelSteps,
  heatmapDays,
  heatmapSlots,
  heatmapValues,
  heatmapColor,
  analyticsData,
  analyticsLoading,
  analyticsError,
}) {
  // Check if we have analytics data at all
  const hasAnalyticsResponse = analyticsData && typeof analyticsData === 'object';
  
  // Extract funnel and heatmap data from analytics
  const funnelData = hasAnalyticsResponse ? (analyticsData?.conversion_funnel || analyticsData?.conversionFunnel || []) : null;
  const heatmapData = hasAnalyticsResponse ? (analyticsData?.activity_heatmap || analyticsData?.activityHeatmap || []) : null;
  const dropOffRate = hasAnalyticsResponse ? (analyticsData?.drop_off_rate || analyticsData?.dropOffRate || "0") : "32";
  const peakActivity = hasAnalyticsResponse ? (analyticsData?.peak_activity || analyticsData?.peakActivity || null) : "Fridays at 4 PM";

  // Use aggregated data for funnel if no specific funnel data
  const aggregatedData = hasAnalyticsResponse ? (analyticsData.aggregated || analyticsData?.data?.aggregated) : null;
  const createFunnelFromAggregated = () => {
    if (!aggregatedData) return [];
    
    const totalViews = parseInt(aggregatedData.total_views) || 0;
    const totalContacts = parseInt(aggregatedData.total_contacts) || 0;
    const totalShares = parseInt(aggregatedData.total_shares) || 0;
    
    return [
      {
        stage: "Profile Views",
        description: "Total profile visits",
        count: totalViews,
        conversion_rate: "",
        color: "#635bff"
      },
      {
        stage: "Interactions",
        description: "Users who interacted",
        count: totalContacts,
        conversion_rate: totalViews > 0 ? `${Math.round((totalContacts / totalViews) * 100)}%` : "0%",
        color: "#7c6bff"
      },
      {
        stage: "Shares",
        description: "Profile shares or saves",
        count: totalShares,
        conversion_rate: totalViews > 0 ? `${Math.round((totalShares / totalViews) * 100)}%` : "0%",
        color: "#a855f7"
      }
    ];
  };

  // Determine data availability
  const hasFunnelData = hasAnalyticsResponse && funnelData !== null && Array.isArray(funnelData) && funnelData.length > 0;
  const hasHeatmapData = hasAnalyticsResponse && heatmapData !== null;

  // Format funnel steps from analytics data
  const displayFunnelSteps = hasFunnelData 
    ? funnelData.map((step, idx) => ({
        label: step.stage || step.label || step.name || 'Stage',
        subtitle: step.description || step.subtitle || 'Interaction step',
        value: step.count || step.value || 0,
        percent: step.conversion_rate || step.percent || (idx > 0 ? "+0%" : ""),
        color: step.color || getFunnelColor(idx),
      }))
    : hasAnalyticsResponse 
    ? createFunnelFromAggregated() // Use aggregated data to create funnel
    : funnelSteps; // No analytics response - show mock data

  // Format heatmap data from analytics
  let displayHeatmapValues = heatmapValues;
  let displayHeatmapDays = heatmapDays;
  let displayHeatmapSlots = heatmapSlots;
  
  if (hasHeatmapData) {
    // Analytics heatmap data might be in different format
    if (heatmapData.grid) {
      displayHeatmapValues = heatmapData.grid;
    } else if (Array.isArray(heatmapData)) {
      displayHeatmapValues = heatmapData;
    }
    
    if (heatmapData.days) {
      displayHeatmapDays = heatmapData.days;
    }
    
    if (heatmapData.time_slots || heatmapData.timeSlots) {
      displayHeatmapSlots = heatmapData.time_slots || heatmapData.timeSlots;
    }
  } else if (hasAnalyticsResponse && heatmapData !== null) {
    // Analytics responded but no heatmap data - show zero/empty heatmap
    displayHeatmapValues = Array(7).fill(null).map(() => Array(6).fill(0));
  }

  // Helper function for funnel colors
  function getFunnelColor(index) {
    const colors = ["#635bff", "#7c6bff", "#a855f7"];
    return colors[index % colors.length];
  }

  // Helper function for heatmap colors
  function getHeatmapColor(value) {
    if (typeof heatmapColor === 'function') {
      return heatmapColor(value);
    }
    
    // Default color scale if no function provided
    const intensity = Math.min(1, Math.max(0, value / 100));
    const r = Math.round(99 + (139 - 99) * intensity);
    const g = Math.round(102 + (69 - 102) * intensity); 
    const b = Math.round(241 + (95 - 241) * intensity);
    return `rgb(${r}, ${g}, ${b})`;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
      <div className="rounded-[20px] p-5 lg:p-6" style={cardStyle}>
        <div className="mb-4">
          <h4 className="text-lg font-black t-primary">Conversion Funnel</h4>
          <p className="text-xs t-muted mt-1">See how users engage with your profile.</p>
        </div>

        <div className="grid grid-cols-[156px_1fr_88px] gap-4 items-start">
          {analyticsLoading ? (
            <div className="col-span-3 text-center py-8">
              <div className="spinner mx-auto mb-2" />
              <p className="text-xs t-muted">Loading funnel data...</p>
            </div>
          ) : analyticsError ? (
            <div className="col-span-3 text-center py-8">
              <p className="text-xs text-red-600">Failed to load funnel data</p>
            </div>
          ) : displayFunnelSteps.length === 0 ? (
            <div className="col-span-3 text-center py-8">
              <p className="text-xs t-muted">No funnel data available</p>
            </div>
          ) : (
            <>
              <div className="pt-1">
                <div className="flex flex-col items-center gap-1.5">
                  {displayFunnelSteps.map((step, idx) => {
                    const widths = [140, 116, 92];
                    return (
                      <div
                        key={`funnel-${step.label}`}
                        className="h-16 flex items-center justify-center text-white text-lg font-black"
                        style={{
                          width: `${widths[idx] || 92}px`,
                          backgroundColor: step.color,
                          clipPath: "polygon(8% 0, 92% 0, 100% 100%, 0 100%)",
                          borderRadius: idx === 0 ? "10px 10px 8px 8px" : "8px",
                        }}
                      >
                        {step.value}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4 pt-1">
                {displayFunnelSteps.map((step) => (
                  <div key={`detail-${step.label}`} className="min-w-0">
                    <p className="text-xl font-black leading-tight t-primary">{step.label}</p>
                    <p className="text-xs t-muted leading-tight mt-1">{step.subtitle}</p>
                  </div>
                ))}
              </div>

              <div>
                <div className="space-y-4 pt-1">
                  {displayFunnelSteps.map((step) => (
                    <div key={`value-${step.label}`} className="flex items-center gap-2 justify-end">
                      <span className="text-xl font-black t-primary">{step.value}</span>
                      {step.percent ? (
                        <span className="text-sm font-black" style={{ color: step.percent.startsWith('-') ? "#ef4444" : "#22c55e" }}>
                          {step.percent}
                        </span>
                      ) : (
                        <span className="w-8" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="rounded-xl p-3 text-center mt-5" style={{ backgroundColor: "#fff4f3", border: "1px solid #ffd7d3" }}>
                  <p className="text-xs" style={{ color: "#ef4444" }}>↘</p>
                  <p className="text-[11px] font-bold mt-1" style={{ color: "#ef4444" }}>Drop-off</p>
                  <p className="text-3xl font-black mt-1" style={{ color: "#dc2626" }}>{dropOffRate}%</p>
                  <p className="text-[10px] mt-1 leading-tight" style={{ color: "#b45309" }}>user drop off viewing your profile.</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="rounded-[20px] p-5 lg:p-6" style={cardStyle}>
        <div className="mb-4">
          <h4 className="text-lg font-black t-primary">Activity Heatmap</h4>
          <p className="text-xs t-muted mt-1">See when you get the most interactions.</p>
        </div>

        <div className="grid grid-cols-[46px_1fr] gap-2 items-start">
          {analyticsLoading ? (
            <div className="col-span-2 text-center py-8">
              <div className="spinner mx-auto mb-2" />
              <p className="text-xs t-muted">Loading heatmap data...</p>
            </div>
          ) : analyticsError ? (
            <div className="col-span-2 text-center py-8">
              <p className="text-xs text-red-600">Failed to load heatmap data</p>
            </div>
          ) : (
            <>
              <div className="pt-6 space-y-1.5">
                {displayHeatmapDays.map((day) => (
                  <p key={day} className="text-[10px] font-semibold t-muted h-4 leading-4">{day}</p>
                ))}
              </div>

              <div>
                <div className="grid grid-cols-6 gap-1 mb-2">
                  {displayHeatmapSlots.map((slot) => (
                    <p key={slot} className="text-[9px] font-semibold t-muted text-center">{slot}</p>
                  ))}
                </div>
                <div className="space-y-1.5">
                  {displayHeatmapValues.map((row, rowIdx) => (
                    <div key={`row-${rowIdx}`} className="grid grid-cols-6 gap-1">
                      {row.map((val, colIdx) => (
                        <div 
                          key={`cell-${rowIdx}-${colIdx}`} 
                          className="h-4 rounded-[4px]" 
                          style={{ backgroundColor: getHeatmapColor(val) }} 
                          title={`${displayHeatmapDays[rowIdx]} ${displayHeatmapSlots[colIdx]}: ${val} interactions`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <p className="mt-3 text-xs font-semibold" style={{ color: "#ca8a04" }}>
          💡 {hasAnalyticsResponse && peakActivity ? `Peak activity occurs on ${peakActivity}.` : 
               hasAnalyticsResponse ? 'No peak activity data available.' :
               'Peak activity occurs on Fridays at 4 PM.'}
        </p>
      </div>
    </div>
  );
}
