"use client";

import React from "react";
import { X, Loader } from "lucide-react";
import { toast } from "sonner";
import { useUpdateAvailability } from "@/lib/api";

export default function EditAppointmentModal({ isOpen, onClose, slot, onSuccess }) {
  const { updateAvailability, isUpdating } = useUpdateAvailability();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [formData, setFormData] = React.useState({
    date: "",
    google_meet_link: "",
    start_time: "",
    end_time: "",
    status: "available",
  });

  React.useEffect(() => {
    if (slot && isOpen) {
      setFormData({
        date: slot.date || "",
        google_meet_link: slot.google_meet_link || "",
        start_time: slot.start_time || "",
        end_time: slot.end_time || "",
        status: slot.status || "available",
      });
    }
  }, [slot, isOpen]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.date.trim()) {
      toast.error("Please select a date");
      return false;
    }
    if (!formData.start_time.trim()) {
      toast.error("Please set a start time");
      return false;
    }
    if (!formData.end_time.trim()) {
      toast.error("Please set an end time");
      return false;
    }
    if (formData.start_time >= formData.end_time) {
      toast.error("End time must be after start time");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await updateAvailability({ id: slot.id, data: formData });
      toast.success("Availability updated successfully!");
      onClose();
      onSuccess?.();
    } catch (error) {
      toast.error(error.message || "Failed to update availability");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !slot) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className="rounded-[24px] w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-base)" }}
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
            Edit Availability
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:opacity-70 transition-opacity"
            style={{ color: "var(--text-secondary)" }}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Date */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange("date", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-base)",
                  "--tw-ring-color": "var(--theme-primary)",
                }}
              />
            </div>

            {/* Start Time */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                Start Time *
              </label>
              <input
                type="time"
                value={formData.start_time}
                onChange={(e) => handleInputChange("start_time", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-base)",
                  "--tw-ring-color": "var(--theme-primary)",
                }}
              />
            </div>

            {/* End Time */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                End Time *
              </label>
              <input
                type="time"
                value={formData.end_time}
                onChange={(e) => handleInputChange("end_time", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-base)",
                  "--tw-ring-color": "var(--theme-primary)",
                }}
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => handleInputChange("status", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-base)",
                  "--tw-ring-color": "var(--theme-primary)",
                }}
              >
                <option value="available">Available</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>

          {/* Google Meet Link */}
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
              Google Meet Link (Optional)
            </label>
            <input
              type="url"
              value={formData.google_meet_link}
              onChange={(e) => handleInputChange("google_meet_link", e.target.value)}
              placeholder="https://meet.google.com/..."
              className="w-full px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-base)",
                "--tw-ring-color": "var(--theme-primary)",
              }}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 rounded-lg font-bold border transition-all"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
                backgroundColor: "var(--bg-base)",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || isUpdating}
              className="flex-1 px-6 py-3 rounded-lg font-bold text-white transition-all hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
              style={{ backgroundColor: "var(--theme-primary)" }}
            >
              {isSubmitting || isUpdating ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Availability"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
