"use client";

import { motion } from "framer-motion";
import { CalendarDays, Clock3, Loader2, Mail, UserRound, Video } from "lucide-react";
import { useGetBookings } from "@/src/api/availability";
import { useUpdateBookingStatus } from "@/src/api/availability";
import { useState } from "react";

const toDisplayDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const toDisplayTime = (value) => {
  if (!value) return "-";
  const asDate = new Date(`1970-01-01T${value}`);
  if (Number.isNaN(asDate.getTime())) return String(value);
  return asDate.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function BookingsTab() {
  const { bookings, isLoading, error, mutate } = useGetBookings();
  const { updateBookingStatus, isUpdating, error: updateError } = useUpdateBookingStatus();
  const [localBookings, setLocalBookings] = useState({});
  const [statusMessage, setStatusMessage] = useState({});

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      setLocalBookings(prev => ({ ...prev, [bookingId]: true }));
      await updateBookingStatus({ id: bookingId, status: newStatus });
      setStatusMessage(prev => ({ 
        ...prev, 
        [bookingId]: { type: 'success', text: `Status updated to ${newStatus}` } 
      }));
      setTimeout(() => {
        setStatusMessage(prev => ({ ...prev, [bookingId]: null }));
        setLocalBookings(prev => ({ ...prev, [bookingId]: false }));
      }, 2000);
      mutate();
    } catch (err) {
      setStatusMessage(prev => ({ 
        ...prev, 
        [bookingId]: { type: 'error', text: err.message || 'Failed to update status' } 
      }));
      setLocalBookings(prev => ({ ...prev, [bookingId]: false }));
    }
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-[40px] p-10 flex items-center justify-center min-h-72"
        style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-base)" }}
      >
        <Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--theme-primary)" }} />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="rounded-[40px] p-4 sm:p-6 md:p-10"
      style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-base)" }}
    >
      <div className="mb-8">
        <h2 className="text-2xl font-black tracking-tight mb-2" style={{ color: "var(--text-primary)" }}>
          <span className="inline-flex items-center gap-3">
            <CalendarDays className="w-8 h-8" style={{ color: "var(--theme-primary)" }} />
            Bookings
          </span>
        </h2>
        <p style={{ color: "var(--text-secondary)" }} className="text-sm">
          View all booked appointments and client details
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-2xl border p-4" style={{ borderColor: "#fca5a5", backgroundColor: "#fef2f2", color: "#991b1b" }}>
          Failed to fetch bookings. Please check your API token/permissions and try again.
        </div>
      )}

      {Array.isArray(bookings) && bookings.length > 0 ? (
        <div className="space-y-4">
          {bookings.map((booking, index) => {
            const availability = booking?.availability || {};
            const slotDate = booking?.date || availability?.date;
            const slotStart = booking?.start_time || availability?.start_time;
            const slotEnd = booking?.end_time || availability?.end_time;
            const status = booking?.status || availability?.status || "booked";
            const bookingId = booking?.id;

            return (
              <div
                key={booking?.id || `booking-${index}`}
                className="rounded-2xl border p-4 sm:p-5"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-hover)" }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                    style={{ backgroundColor: "var(--theme-primary-10)", color: "var(--theme-primary)" }}
                  >
                    {status}
                  </div>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    Booking #{booking?.id || "-"}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                      Client
                    </p>
                    <p className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                      <UserRound className="w-4 h-4" />
                      {booking?.client_name || booking?.name || "-"}
                    </p>
                    <p className="text-sm flex items-center gap-2 break-all" style={{ color: "var(--text-secondary)" }}>
                      <Mail className="w-4 h-4" />
                      {booking?.client_email || booking?.email || "-"}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                      Slot
                    </p>
                    <p className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                      <CalendarDays className="w-4 h-4" />
                      {toDisplayDate(slotDate)}
                    </p>
                    <p className="text-sm flex items-center gap-2" style={{ color: "var(--text-secondary)" }}>
                      <Clock3 className="w-4 h-4" />
                      {`${toDisplayTime(slotStart)} - ${toDisplayTime(slotEnd)}`}
                    </p>
                  </div>
                </div>

                {availability?.google_meet_link && (
                  <a
                    href={availability.google_meet_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold"
                    style={{ color: "var(--theme-primary)" }}
                  >
                    <Video className="w-4 h-4" />
                    Join meeting link
                  </a>
                )}

                {statusMessage[bookingId] && (
                  <div 
                    className="mt-4 rounded-lg px-3 py-2 text-sm font-medium text-center"
                    style={{
                      backgroundColor: statusMessage[bookingId].type === 'success' ? '#dcfce7' : '#fee2e2',
                      color: statusMessage[bookingId].type === 'success' ? '#166534' : '#991b1b',
                    }}
                  >
                    {statusMessage[bookingId].text}
                  </div>
                )}

                <div className="mt-4 flex items-center gap-3">
                  <label className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                    Status:
                  </label>
                  <select
                    value={status}
                    onChange={(e) => handleStatusUpdate(bookingId, e.target.value)}
                    disabled={localBookings[bookingId] || isUpdating}
                    className="px-4 py-2 rounded-lg border font-semibold transition-all disabled:opacity-50"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-base)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancel">Cancel</option>
                  </select>
                  {localBookings[bookingId] && (
                    <Loader2 className="w-4 h-4 animate-spin" style={{ color: "var(--theme-primary)" }} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border p-6 text-sm"
          style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-hover)", color: "var(--text-secondary)" }}
        >
          No bookings found yet.
        </div>
      )}
    </motion.div>
  );
}
