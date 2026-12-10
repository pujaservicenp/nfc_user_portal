"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Plus, Trash2, AlertCircle, Loader } from "lucide-react";
import { toast } from "sonner";
import { useGetAvailability, useDeleteAvailability } from "@/lib/api";
import CreateAppointmentModal from "./CreateAppointmentModal";
import EditAppointmentModal from "./EditAppointmentModal";

export default function AppointmentPage() {
  const { availabilities, isLoading, mutate } = useGetAvailability();
  const { deleteAvailability, isDeleting } = useDeleteAvailability();

  const [slots, setSlots] = useState([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);

  useEffect(() => {
    if (availabilities && Array.isArray(availabilities)) {
      setSlots(availabilities);
    }
  }, [availabilities]);

  const handleOpenCreateModal = () => {
    setIsCreateModalOpen(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleOpenEditModal = (slot) => {
    setEditingSlot(slot);
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setEditingSlot(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this availability?")) return;

    try {
      await deleteAvailability(id);
      toast.success("Availability deleted successfully!");
      await mutate();
    } catch (error) {
      toast.error(error.message || "Failed to delete availability");
    }
  };

  if (isLoading && !slots.length) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-[40px] p-4 sm:p-6 md:p-10 flex items-center justify-center min-h-96"
        style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-base)" }}
      >
        <Loader className="w-8 h-8 animate-spin" style={{ color: "var(--theme-primary)" }} />
      </motion.div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-[40px] p-4 sm:p-6 md:p-10"
        style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-base)" }}
      >
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black tracking-tight mb-2" style={{ color: "var(--text-primary)" }}>
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8" style={{ color: "var(--theme-primary)" }} />
                  Appointment Availability
                </div>
              </h2>
              <p style={{ color: "var(--text-secondary)" }} className="text-sm">
                Manage your available time slots for appointments
              </p>
            </div>
            <button
              onClick={handleOpenCreateModal}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: "var(--theme-primary)" }}
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">Create Slot</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>

        {/* Availability List */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
            Your Availability ({slots.length})
          </h3>

          {slots.length === 0 ? (
            <div className="flex gap-3 p-4 rounded-lg" style={{ backgroundColor: "var(--bg-hover)", borderLeft: "3px solid var(--theme-primary)" }}>
              <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: "var(--theme-primary)" }} />
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                No availability slots yet. Create your first one using the button above!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {slots.map((slot) => (
                <motion.div
                  key={slot.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl border flex items-center justify-between"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-hover)" }}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                        style={{ backgroundColor: slot.status === "available" ? "var(--theme-primary)" : "#dc2626" }}
                      >
                        {slot.status === "available" ? "Available" : "Closed"}
                      </span>
                      <span style={{ color: "var(--text-secondary)" }} className="text-sm">
                        {new Date(slot.date).toLocaleDateString("en-US", {
                          weekday: "short",
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <p style={{ color: "var(--text-primary)" }} className="font-semibold">
                      {slot.start_time} - {slot.end_time}
                    </p>
                    {slot.google_meet_link && (
                      <a
                        href={slot.google_meet_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm mt-1 hover:underline"
                        style={{ color: "var(--theme-primary)" }}
                      >
                        Google Meet Link
                      </a>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenEditModal(slot)}
                      className="px-4 py-2 rounded-lg font-semibold transition-all"
                      style={{
                        backgroundColor: "var(--theme-primary)",
                        color: "white",
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(slot.id)}
                      disabled={isDeleting}
                      className="px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Info Message */}
        <div className="flex gap-3 p-3 rounded-lg mt-8" style={{ backgroundColor: "var(--bg-hover)", borderLeft: "3px solid var(--theme-primary)" }}>
          <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: "var(--theme-primary)" }} />
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Set your available time slots for appointments. Specify the date, time, and optional Google Meet link for each slot.
          </p>
        </div>
      </motion.div>

      {/* Modals */}
      <CreateAppointmentModal 
        isOpen={isCreateModalOpen} 
        onClose={handleCloseCreateModal}
        onSuccess={mutate}
      />
      <EditAppointmentModal 
        isOpen={isEditModalOpen} 
        onClose={handleCloseEditModal}
        slot={editingSlot}
        onSuccess={mutate}
      />
    </>
  );
}
