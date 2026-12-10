"use client";
import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Phone, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useGetPhones, useCreatePhone, useUpdatePhone, useDeletePhone } from "@/lib/api";

const PhoneModal = ({ isOpen, onClose, onSubmit, isLoading, phone = null }) => {
  const [formData, setFormData] = useState({ phone_number: "", label: "Personal" });

  useEffect(() => {
    if (phone) {
      setFormData({ phone_number: phone.phone_number || "", label: phone.label || "Personal" });
    } else {
      setFormData({ phone_number: "", label: "Personal" });
    }
  }, [phone, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.phone_number.trim()) {
      toast.error("Phone number is required");
      return;
    }
    if (!formData.label.trim()) {
      toast.error("Label is required");
      return;
    }
    await onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-md w-full shadow-xl"
      >
        <h2 className="text-2xl font-bold mb-6 t-primary">
          {phone ? "Edit Phone" : "Add Phone Number"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2 t-primary">Phone Number *</label>
            <input
              type="tel"
              value={formData.phone_number}
              onChange={(e) => setFormData(prev => ({ ...prev, phone_number: e.target.value }))}
              placeholder="+1234567890"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 t-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 t-primary">Label *</label>
            <input
              type="text"
              value={formData.label}
              onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
              placeholder="e.g., Personal, Work, Mobile, Office"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 t-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 t-primary hover:bg-gray-50 dark:hover:bg-slate-800 transition disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700  transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              {phone ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default function PhonesTab() {
  const cardStyle = { backgroundColor: "var(--bg-card)", border: "1px solid var(--border-base)" };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPhone, setEditingPhone] = useState(null);

  const { phones, isLoading, mutate } = useGetPhones();
  const { createPhone, isCreating, createError } = useCreatePhone();
  const { updatePhone, isUpdating, updateError } = useUpdatePhone();
  const { deletePhone, isDeleting, deleteError } = useDeletePhone();

  const handleAddPhone = async (data) => {
    try {
      await createPhone(data);
      toast.success("Phone number added successfully");
      setIsModalOpen(false);
      mutate();
    } catch (error) {
      toast.error(createError?.message || "Failed to add phone number");
    }
  };

  const handleEditPhone = async (data) => {
    try {
      await updatePhone({ id: editingPhone.id, ...data });
      toast.success("Phone number updated successfully");
      setIsModalOpen(false);
      setEditingPhone(null);
      mutate();
    } catch (error) {
      toast.error(updateError?.message || "Failed to update phone number");
    }
  };

  const handleDeletePhone = async (phoneId) => {
    if (!confirm("Are you sure you want to delete this phone number?")) return;
    try {
      await deletePhone(phoneId);
      toast.success("Phone number deleted successfully");
      mutate();
    } catch (error) {
      toast.error(deleteError?.message || "Failed to delete phone number");
    }
  };

  const openAddModal = () => {
    setEditingPhone(null);
    setIsModalOpen(true);
  };

  const openEditModal = (phone) => {
    setEditingPhone(phone);
    setIsModalOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="rounded-[40px] p-4 sm:p-6 md:p-10"
      style={cardStyle}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-10">
        <h3 className="text-lg sm:text-xl md:text-2xl font-black tracking-tight uppercase t-primary flex items-center gap-2">
          <Phone className="w-6 h-6" /> Phone Numbers
        </h3>
        <button
          onClick={openAddModal}
          className="btn-primary px-4 sm:px-6 py-3 rounded-2xl flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start"
        >
          <Plus className="w-4 h-4" /> Add Phone
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-8 sm:py-10">
          <div className="spinner mx-auto mb-4" />
          <p className="t-secondary text-sm sm:text-base">Loading phone numbers...</p>
        </div>
      ) : phones?.length === 0 ? (
        <div
          className="text-center py-8 sm:py-12 t-secondary rounded-2xl text-sm sm:text-base"
          style={{ border: "1px solid var(--border-base)" }}
        >
          No phone numbers added yet.
        </div>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          {phones.map((phone, i) => (
            <div key={phone.id ?? i} className="relative">
              <div
                className="flex items-center gap-3 sm:gap-6 p-4 sm:p-6 rounded-[24px] group transition-all"
                style={{ backgroundColor: "var(--bg-hover)", border: "1px solid var(--border-subtle)" }}
              >
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center t-secondary group-hover:t-primary transition-colors"
                  style={{ backgroundColor: "var(--bg-active)" }}
                >
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold t-primary truncate text-sm sm:text-base">{phone.phone_number}</p>
                  <p className="text-xs sm:text-sm t-secondary">{phone.label || "Phone"}</p>
                </div>

                <div className="flex items-center gap-2 ml-auto flex-shrink-0">
                  {/* <button
                    onClick={() => openEditModal(phone)}
                    className="p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 transition"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4 text-blue-600 hover:text-white-600" />
                  </button> */}
                  <button
                    onClick={() => handleDeletePhone(phone.id)}
                    disabled={isDeleting}
                    className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900 transition disabled:opacity-50"
                    title="Delete"
                  >
                    {isDeleting ? (
                      <Loader2 className="w-4 h-4 text-red-600 animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4 text-red-600" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <PhoneModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingPhone(null);
        }}
        onSubmit={editingPhone ? handleEditPhone : handleAddPhone}
        isLoading={isCreating || isUpdating}
        phone={editingPhone}
      />
    </motion.div>
  );
}
