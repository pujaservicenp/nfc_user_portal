"use client";
import { useState, useEffect } from "react";
import {
  useGetProfileData, useUpdateProfile,
  useGetUserSettings, useUpdateUserSettings, useChangePassword,
  useGetEcosystemNodes, useDeleteEcosystemNode, useGetProfileLogs, useGetProfileMetrics,
} from "@/src/api/profile";
import { toast } from "sonner";

import Sidebar from "@/app/dashboard/components/Sidebar";
import DashboardHeader from "@/app/dashboard/components/DashboardHeader";
import OverviewTab from "@/app/dashboard/components/overview/page";
import ProfileTab from "@/app/dashboard/components/profileTab/page";
import ProfileDesignTab from "@/app/dashboard/components/ProfileDesignTab";
import LinksTab from "@/app/dashboard/components/LinksTab";
import AppointmentPage from "@/app/dashboard/components/appointment/page";
import BookingsTab from "@/app/dashboard/components/BookingsTab";
import BillingTab from "@/app/dashboard/components/BillingTab";
import SettingsTab from "@/app/dashboard/components/SettingsTab";
import AddEcosystemNodeModal from "@/app/components/AddEcosystemNodeModal";
import EditEcosystemNodeModal from "@/app/components/EditEcosystemNodeModal";
import DeleteConfirmModal from "@/app/components/DeleteConfirmModal";
import ThemeInitializer from "@/app/dashboard/components/ThemeInitializer";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isMounted, setIsMounted] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingNode, setEditingNode] = useState(null);
  const [openNodeDropdown, setOpenNodeDropdown] = useState(null);
  const [nodeToDelete, setNodeToDelete] = useState(null);

  // Load saved tab from localStorage on mount
  useEffect(() => {
    const savedTab = localStorage.getItem("dashboardActiveTab");
    if (savedTab) {
      setActiveTab(savedTab);
    }
    setIsMounted(true);
  }, []);

  // Persist activeTab to localStorage whenever it changes
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("dashboardActiveTab", activeTab);
    }
  }, [activeTab, isMounted]);

  const { profileData, mutate: mutateProfile } = useGetProfileData();
  const { updateProfile, isMutating, error: updateError } = useUpdateProfile();
  const { settings, isLoading: settingsLoading, mutate: mutateSettings } = useGetUserSettings();
  const { updateSettings, isUpdating } = useUpdateUserSettings();
  const { changePassword, isChanging } = useChangePassword();
  const { nodes, isLoading: nodesLoading, mutate: mutateNodes } = useGetEcosystemNodes();
  const { deleteNode, isDeleting: isDeletingNode } = useDeleteEcosystemNode();
  const { logs, isLoading: logsLoading, error: logsError } = useGetProfileLogs(profileData?.id);
  const { metrics, isLoading: metricsLoading, error: metricsError } = useGetProfileMetrics(profileData?.id);

  const confirmDeleteNode = async () => {
    if (!nodeToDelete) return;
    try {
      await deleteNode(nodeToDelete);
      toast.success("Node deleted");
      setNodeToDelete(null);
    } catch {
      toast.error("Failed to delete node");
    }
  };

  const handleDeleteNode = (nodeId) => {
    setNodeToDelete(nodeId);
    setOpenNodeDropdown(null);
  };

  const handleEditNode = (node) => {
    setEditingNode(node);
    setIsEditModalOpen(true);
    setOpenNodeDropdown(null);
  };

  return (
    <div
      className="min-h-screen font-sans p-0 sm:p-6 lg:p-0"
      style={{ backgroundColor: "var(--bg-base)", color: "var(--text-primary)" }}
    >
      <ThemeInitializer />
      <div className="w-full flex overflow-hidden rounded-none sm:rounded-[28px] border border-transparent lg:border lg:h-screen" style={{ borderColor: "var(--border-base)", backgroundColor: "#eef1f8" }}>
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="min-w-0 flex-1 overflow-y-auto relative lg:h-full">
          <DashboardHeader
            activeTab={activeTab}
            profileData={profileData}
            showDropdown={showDropdown}
            setShowDropdown={setShowDropdown}
          />
          <div className="p-4 sm:p-6 md:p-8 pb-[calc(7rem+env(safe-area-inset-bottom))] sm:pb-8 max-w-7xl mx-auto">
            {activeTab === "overview" && <OverviewTab profileData={profileData} metrics={metrics} metricsLoading={metricsLoading} metricsError={metricsError} logs={logs} logsLoading={logsLoading} logsError={logsError} analyticsData={metrics} analyticsLoading={metricsLoading} analyticsError={metricsError} />}
            {activeTab === "profile" && <ProfileTab profileData={profileData} mutateProfile={mutateProfile} updateProfile={updateProfile} isMutating={isMutating} updateError={updateError} />}
            {activeTab === "profileDesign" && (
              <ProfileDesignTab
                settings={settings}
                settingsLoading={settingsLoading}
                updateSettings={updateSettings}
                isUpdating={isUpdating}
                profileData={profileData}
                nodes={nodesLoading ? undefined : nodes}
              />
            )}
            {activeTab === "links" && <LinksTab nodes={nodes} nodesLoading={nodesLoading} isDeletingNode={isDeletingNode} openNodeDropdown={openNodeDropdown} setOpenNodeDropdown={setOpenNodeDropdown} handleEditNode={handleEditNode} handleDeleteNode={handleDeleteNode} setIsAddModalOpen={setIsAddModalOpen} />}
            {activeTab === "Appointments" && <AppointmentPage />}
            {activeTab === "bookings" && <BookingsTab />}
            {activeTab === "billing" && <BillingTab settings={settings} settingsLoading={settingsLoading} />}
            {activeTab === "settings" && <SettingsTab changePassword={changePassword} isChanging={isChanging} />}
          </div>
        </main>
      </div>

      <AddEcosystemNodeModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onSuccess={mutateNodes} />
      <EditEcosystemNodeModal isOpen={isEditModalOpen} onClose={() => { setIsEditModalOpen(false); setEditingNode(null); }} onSuccess={mutateNodes} node={editingNode} />
      <DeleteConfirmModal
        isOpen={!!nodeToDelete}
        onClose={() => setNodeToDelete(null)}
        onConfirm={confirmDeleteNode}
        isDeleting={isDeletingNode}
        title="Delete Social Link"
        message="Are you sure you want to delete this social link? This action cannot be undone."
      />
    </div>
  );
}
