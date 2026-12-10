"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader, Calendar, User, Mail } from "lucide-react";
import { toast } from "sonner";
import { useCreateBooking } from "@/lib/api";

const getSlotSortValue = (slot) => {
  const datePart = slot?.date ? new Date(slot.date) : null;
  const timePart = slot?.start_time ? new Date(`1970-01-01T${slot.start_time}`) : null;
  const timestamp = datePart && !Number.isNaN(datePart.getTime()) ? datePart.getTime() : 0;

  if (!timePart || Number.isNaN(timePart.getTime())) {
    return timestamp;
  }

  return timestamp + timePart.getHours() * 3600000 + timePart.getMinutes() * 60000 + timePart.getSeconds() * 1000;
};

export default function BookingModal({ isOpen, onClose, profileName, userId, availability = [] }) {
  const { createBooking, isBooking } = useCreateBooking();

  const [selectedDate, setSelectedDate] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availabilityDates = (availability || [])
    .filter((slot) => slot.status === "available")
    .sort((firstSlot, secondSlot) => getSlotSortValue(secondSlot) - getSlotSortValue(firstSlot));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedDate) {
      toast.error("Please select a date");
      return;
    }
    if (!clientName.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!clientEmail.trim()) {
      toast.error("Please enter your email");
      return;
    }

    setIsSubmitting(true);
    try {
      const selectedSlotId = Number.parseInt(selectedDate, 10);
      const selectedSlot = availabilityDates.find((slot) => Number(slot.id) === selectedSlotId);
      if (!selectedSlot) {
        toast.error("Invalid date selected");
        setIsSubmitting(false);
        return;
      }

      const bookingTargetId =
        userId ??
        selectedSlot?.user_id ??
        selectedSlot?.userId ??
        selectedSlot?.profile_id ??
        selectedSlot?.profileId;

      if (!bookingTargetId) {
        toast.error("Unable to identify booking profile");
        setIsSubmitting(false);
        return;
      }

      await createBooking({
        id: bookingTargetId,
        data: {
          availability_id: selectedSlot.id,
          client_name: clientName.trim(),
          client_email: clientEmail.trim(),
        },
      });

      toast.success("Appointment booked successfully!");
      setClientName("");
      setClientEmail("");
      setSelectedDate("");
      onClose();
    } catch (error) {
      toast.error(error.message || "Failed to book appointment");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            className="relative z-10 w-full max-w-md rounded-t-[32px] sm:rounded-[32px] bg-white p-6 sm:p-8 shadow-2xl"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>

            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2" style={{ color: "white" }}>
                <Calendar className="w-6 h-6" style={{ color: "var(--theme-primary)" }} />
                Book an Appointment
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Schedule a time with {profileName || "this professional"}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Date Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Select Date *
                </label>
                {availabilityDates.length === 0 ? (
                  <div className="p-4 bg-gray-50 rounded-lg text-center text-sm text-gray-600">
                    No available dates at this time
                  </div>
                ) : (
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 text-gray-900"
                    style={{ "--tw-ring-color": "var(--theme-primary)" }}
                  >
                    <option value="">-- Select a date --</option>
                    {availabilityDates.map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {new Date(slot.date).toLocaleDateString("en-US", {
                          weekday: "short",
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}{" "}
                        - {slot.start_time} to {slot.end_time}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Name Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Your Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 w-5 h-5 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 text-gray-900 placeholder:text-gray-500"
                    style={{ "--tw-ring-color": "var(--theme-primary)" }}
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Your Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-400 pointer-events-none" />
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 text-gray-900 placeholder:text-gray-500"
                    style={{ "--tw-ring-color": "var(--theme-primary)" }}
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-3 rounded-lg font-semibold border border-gray-300 text-gray-900 hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || availabilityDates.length === 0}
                  className="flex-1 px-4 py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Booking...
                    </>
                  ) : (
                    "Book Appointment"
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
