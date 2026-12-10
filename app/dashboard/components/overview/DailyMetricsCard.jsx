"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

export default function DailyMetricsCard({ analyticsData, analyticsLoading, analyticsError, cardStyle }) {
  // Check if we have analytics data
  const hasAnalyticsResponse = analyticsData && typeof analyticsData === 'object';
  
  // Access daily_metrics - handle both possible structures
  let dailyMetrics = [];
  if (hasAnalyticsResponse) {
    // Try analyticsData.daily_metrics first, then analyticsData.data?.daily_metrics as fallback
    dailyMetrics = analyticsData?.daily_metrics || analyticsData?.data?.daily_metrics || [];
  }
  
  // Get the last few days of metrics for trend analysis
  const getRecentMetrics = () => {
    if (!dailyMetrics || dailyMetrics.length === 0) return [];
    return dailyMetrics.slice(-7); // Last 7 days
  };

  const recentMetrics = getRecentMetrics();

  // Calculate trend for each metric
  const calculateTrend = (metricName) => {
    if (recentMetrics.length < 2) return { direction: 'neutral', percentage: 0 };
    
    const latest = parseInt(recentMetrics[recentMetrics.length - 1]?.[metricName] || 0);
    const previous = parseInt(recentMetrics[recentMetrics.length - 2]?.[metricName] || 0);
    
    if (previous === 0) {
      return latest > 0 ? { direction: 'up', percentage: 100 } : { direction: 'neutral', percentage: 0 };
    }
    
    const change = ((latest - previous) / previous) * 100;
    return {
      direction: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral',
      percentage: Math.abs(Math.round(change))
    };
  };

  const viewsTrend = calculateTrend('views');
  const contactsTrend = calculateTrend('contacts');
  const sharesTrend = calculateTrend('shares');

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Get trend icon
  const getTrendIcon = (trend) => {
    switch (trend.direction) {
      case 'up': return <TrendingUp className="w-3 h-3" />;
      case 'down': return <TrendingDown className="w-3 h-3" />;
      default: return <Minus className="w-3 h-3" />;
    }
  };

  // Get trend color
  const getTrendColor = (trend) => {
    switch (trend.direction) {
      case 'up': return '#16a34a';
      case 'down': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const metricItems = [
    { 
      label: 'Views', 
      value: recentMetrics[recentMetrics.length - 1]?.views || 0,
      trend: viewsTrend,
      icon: '👁️',
      color: '#3b82f6'
    },
    { 
      label: 'Contacts', 
      value: recentMetrics[recentMetrics.length - 1]?.contacts || 0,
      trend: contactsTrend,
      icon: '📞',
      color: '#22c55e'
    },
    { 
      label: 'Shares', 
      value: recentMetrics[recentMetrics.length - 1]?.shares || 0,
      trend: sharesTrend,
      icon: '📤',
      color: '#f59e0b'
    }
  ];

  return (
    <div className="rounded-[20px] p-5 lg:p-6" style={cardStyle}>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h4 className="text-lg font-black t-primary">Today&apos;s Activity</h4>
          <p className="text-xs t-muted mt-1">
            Latest daily metrics from {recentMetrics[recentMetrics.length - 1] ? formatDate(recentMetrics[recentMetrics.length - 1].date) : 'today'}
          </p>
        </div>
      </div>

      {analyticsLoading ? (
        <div className="text-center py-8">
          <div className="spinner mx-auto mb-4" />
          <p className="text-sm t-muted">Loading daily metrics...</p>
        </div>
      ) : analyticsError ? (
        <div className="text-center py-8">
          <p className="text-sm text-red-600">Failed to load daily metrics</p>
        </div>
      ) : !hasAnalyticsResponse ? (
        <div className="text-center py-8">
          <p className="text-sm t-muted">No analytics data available</p>
        </div>
      ) : dailyMetrics.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-sm t-muted">No daily metrics available yet</p>
          <p className="text-xs t-muted mt-1">Analytics data is loading or no data recorded</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {metricItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl p-4 border"
              style={{ 
                backgroundColor: "var(--bg-hover)",
                borderColor: "var(--border-base)"
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm font-semibold t-secondary">{item.label}</span>
                </div>
                <div 
                  className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold"
                  style={{ 
                    color: getTrendColor(item.trend),
                    backgroundColor: `${getTrendColor(item.trend)}10`
                  }}
                >
                  {getTrendIcon(item.trend)}
                  {item.trend.percentage > 0 && <span>{item.trend.percentage}%</span>}
                </div>
              </div>
              
              <div className="flex items-end justify-between">
                <span className="text-2xl font-black t-primary">{item.value}</span>
                <div className="w-12 h-6 rounded-sm" style={{ backgroundColor: `${item.color}20` }}>
                  <div 
                    className="h-full rounded-sm transition-all"
                    style={{ 
                      width: `${Math.min(100, Math.max(10, (parseInt(item.value) / 10) * 100))}%`,
                      backgroundColor: item.color 
                    }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Recent Activity Timeline */}
      {recentMetrics.length > 0 && (
        <div className="mt-6 pt-6 border-t" style={{ borderColor: "var(--border-base)" }}>
          <h5 className="text-sm font-bold t-primary mb-4">Recent Activity (Last 7 Days)</h5>
          <div className="space-y-2">
            {recentMetrics.slice(-5).reverse().map((metric, index) => (
              <div key={metric.id} className="flex items-center justify-between text-xs">
                <span className="t-muted">{formatDate(metric.date)}</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#3b82f6' }}></span>
                    {metric.views} views
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#22c55e' }}></span>
                    {metric.contacts} contacts
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#f59e0b' }}></span>
                    {metric.shares} shares
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}