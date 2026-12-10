import { Plus, Loader2, Edit2, Trash2, Phone } from "lucide-react";
import AddPhoneModal from "@/app/components/AddPhoneModal";

export function PhoneManagementSection({
  phones,
  phonesLoading,
  isDeleting,
  isPhoneModalOpen,
  editingPhone,
  isCreating,
  isUpdating,
  openAddPhoneModal,
  openEditPhoneModal,
  handleDeletePhone,
  handleAddPhone,
  handleEditPhone,
  setIsPhoneModalOpen,
  setEditingPhone
}) {
  return (
    <>
      <div className="mt-8 lg:mt-12 rounded-3xl border p-5 lg:p-6 space-y-5"
        style={{ borderColor: "var(--border-base)", backgroundColor: "var(--bg-base)" }}>
        <div className="flex items-center justify-between">
          <div className="pb-2 border-b flex-1" style={{ borderColor: "var(--border-base)" }}>
            <div className="flex items-center gap-2 mb-1">
              <Phone className="w-4 h-4" />
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] t-muted">Phone Numbers</h4>
            </div> 
            <p className="text-xs t-secondary">Add and manage your phone numbers</p>
          </div>
          <button
            onClick={openAddPhoneModal}
            className="ml-4 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>

        {phonesLoading ? (
          <div className="text-center py-6"><div className="spinner mx-auto mb-2" /><p className="t-secondary text-sm">Loading phones...</p></div>
        ) : phones?.length === 0 ? (
          <div className="text-center py-6 t-secondary rounded-lg text-sm" style={{ backgroundColor: "var(--bg-hover)" }}>
            No phone numbers added yet.
          </div>
        ) : (
          <div className="space-y-3">
            {phones.map((phone, i) => (
              <div
                key={phone.id ?? i}
                className="flex items-center gap-4 p-4 rounded-lg transition-all"
                style={{ backgroundColor: "var(--bg-hover)", border: "1px solid var(--border-subtle)" }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center t-secondary" style={{ backgroundColor: "var(--bg-active)" }}>
                  <Phone className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold t-primary truncate text-sm">{phone.phone_number}</p>
                  <p className="text-xs t-secondary">{phone.label || "Phone"}</p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => openEditPhoneModal(phone)}
                    className="p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-100 transition"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4 text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDeletePhone(phone.id)}
                    disabled={isDeleting}
                    className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-100 transition disabled:opacity-50"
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
            ))}
          </div>
        )}
      </div>

      <AddPhoneModal
        isOpen={isPhoneModalOpen}
        onClose={() => {
          setIsPhoneModalOpen(false);
          setEditingPhone(null);
        }}
        onSubmit={editingPhone ? handleEditPhone : handleAddPhone}
        isLoading={isCreating || isUpdating}
        phone={editingPhone}
      />
    </>
  );
}
