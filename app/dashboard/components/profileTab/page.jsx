"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { axiosInstance } from "@/src/api/axios";
import { toast } from "sonner";
import { useChangeUsername, useGetPhones, useCreatePhone, useUpdatePhone, useDeletePhone } from "@/src/api/profile";

import { resolveImage, resolveOrganizationLogo, resolveCoverImage } from "./utils";
import { PrimaryIdentitySection } from "./PrimaryIdentitySection";
import { ProfileURLSection } from "./ProfileURLSection";
import { ImageUploadSection } from "./ImageUploadSection";
import { ContactInformationSection } from "./ContactInformationSection";
import { DigitalIdentitySection } from "./DigitalIdentitySection";
import { ProfessionalNarrativeSection } from "./ProfessionalNarrativeSection";
import { FormActionsSection } from "./FormActionsSection";
import { PhoneManagementSection } from "./PhoneManagementSection";

export default function ProfileTab({ profileData, mutateProfile, updateProfile, isMutating, updateError }) {
  const [isSaving, setIsSaving] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [companyLogoFile, setCompanyLogoFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [removeCover, setRemoveCover] = useState(false);
  const [showCover, setShowCover] = useState(true);
  const coverInputRef = useRef(null);
  useEffect(() => () => { if (coverPreview?.startsWith("blob:")) URL.revokeObjectURL(coverPreview); }, [coverPreview]);
  const [companyLogoPreview, setCompanyLogoPreview] = useState(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingCompanyLogo, setUploadingCompanyLogo] = useState(false);
  const fileInputRef = useRef(null);
  const companyLogoInputRef = useRef(null);

  const [newUsername, setNewUsername] = useState("");
  const [usernameChanged, setUsernameChanged] = useState(false);
  const { changeUsername, isChanging, changeError } = useChangeUsername();

  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [editingPhone, setEditingPhone] = useState(null);
  const { phones, isLoading: phonesLoading, mutate: mutatePhones } = useGetPhones();
  const { createPhone, isCreating, createError } = useCreatePhone();
  const { updatePhone, isUpdating, updateError: updatePhoneError } = useUpdatePhone();
  const { deletePhone, isDeleting, deleteError } = useDeletePhone();

  const [formValues, setFormValues] = useState({
    name: "", executive_title: "", organization: "",
    organization_slogan: "",
    email: "", phone_number: "", address: "", professional_narrative: "",
    whatsapp_number: "", website_url: "", location_url: null,
  });

  useEffect(() => {
    if (profileData) {
      setFormValues({
        name: profileData.name || "", executive_title: profileData.executive_title || "",
        organization: profileData.organization || "", email: profileData.email || "",
        organization_slogan: profileData.organization_slogan || "",
        phone_number: profileData.phone_number || "", address: profileData.address || "",
        professional_narrative: profileData.professional_narrative || "",
        whatsapp_number: profileData.whatsapp_number || "", 
        website_url: profileData.website_url || "", 
        location_url: profileData.location_url ?? null,
      });
      setAvatarPreview(resolveImage(profileData));
      setCompanyLogoPreview(resolveOrganizationLogo(profileData));
      setCoverPreview(resolveCoverImage(profileData));
      setShowCover(profileData.show_cover_photo !== false);
      setNewUsername(profileData.slug || profileData.username || "");
    }
  }, [profileData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "location_url") {
      setFormValues(prev => ({
        ...prev,
        location_url: value.trim() ? value : null,
      }));
      return;
    }

    setFormValues(prev => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { toast.error("Please select an image file"); return; }
    if (file.size > 5 * 1024 * 1024)    { toast.error("Image size should be less than 5MB"); return; }
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleCompanyLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { toast.error("Please select an image file"); return; }
    if (file.size > 5 * 1024 * 1024)    { toast.error("Image size should be less than 5MB"); return; }
    setCompanyLogoFile(file);
    setCompanyLogoPreview(URL.createObjectURL(file));
  };

  const handleCoverChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/gif", "image/webp"].includes(file.type)) { toast.error("Choose a JPG, PNG, GIF, or WebP image"); return; }
    if (file.size > 5 * 1024 * 1024) { toast.error("Image size should be less than 5MB"); return; }
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
    setRemoveCover(false);
  };

  const handleRemoveCover = () => {
    setCoverFile(null);
    setCoverPreview(null);
    setRemoveCover(true);
  };

  const toBase64 = (file) => new Promise((res, rej) => {
    const r = new FileReader(); r.readAsDataURL(file);
    r.onload = () => res(r.result); r.onerror = rej;
  });

  const uploadAvatar = async () => {
    if (!avatarFile) return null;
    setUploadingAvatar(true);
    try {
      const b64 = await toBase64(avatarFile);
      const res = await axiosInstance.put("/profile-view", { profile_image: b64 });
      toast.success("Profile image uploaded");
      const img = resolveImage(res.data?.data);
      setAvatarPreview(img);
      setAvatarFile(null);
      mutateProfile();
      return img;
    } catch (err) {
      toast.error(`Failed to upload image: ${err.message}`);
      return null;
    } finally {
      setUploadingAvatar(false);
    }
  };

  const uploadCompanyLogo = async () => {
    if (!companyLogoFile) return null;
    setUploadingCompanyLogo(true);
    try {
      const b64 = await toBase64(companyLogoFile);
      const uploadPayloads = [
        { organization_logo: b64, company_logo: b64 },
        { organization_logo: b64 },
        { company_logo: b64 },
        { organizationLogo: b64 },
        { companyLogo: b64 },
      ];

      for (const payload of uploadPayloads) {
        await axiosInstance.put("/profile-view", payload);

        const fresh = await axiosInstance.get("/profile-view");
        const freshProfile = fresh.data?.data || fresh.data;
        const persistedLogo = resolveOrganizationLogo(freshProfile);

        if (persistedLogo) {
          setCompanyLogoPreview(persistedLogo);
          setCompanyLogoFile(null);
          toast.success("Company logo uploaded");
          mutateProfile();
          return persistedLogo;
        }
      }

      throw new Error("Upload API responded, but logo was not persisted by the backend.");
    } catch (err) {
      toast.error(`Failed to upload company logo: ${err.message}`);
      return null;
    } finally {
      setUploadingCompanyLogo(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const coverPayload = coverFile ? await toBase64(coverFile) : removeCover ? null : undefined;
      if (typeof coverPayload === "string" && coverPayload.length > 5242880) throw new Error("Cover photo is too large. Choose a smaller image.");
      await updateProfile({
        ...(coverPayload !== undefined ? { cover_image: coverPayload } : {}),
        show_cover_photo: showCover,
        name: formValues.name,
        email: formValues.email,
        executive_title: formValues.executive_title,
        organization: formValues.organization,
        organization_slogan: formValues.organization_slogan,
        phone_number: formValues.phone_number,
        address: formValues.address,
        professional_narrative: formValues.professional_narrative,
        whatsapp_number: formValues.whatsapp_number,
        website_url: formValues.website_url,
        location_url: formValues.location_url,
      });

      if (avatarFile) {
        const img = await uploadAvatar();
        if (!img) return;
      }

      if (companyLogoFile) {
        const logo = await uploadCompanyLogo();
        if (!logo) return;
      }

      setCoverFile(null);
      setRemoveCover(false);
      toast.success("Profile updated", { description: "Your changes have been saved successfully." });
      mutateProfile();
    } catch (error) {
      toast.error(error?.message || "Failed to save profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscard = () => {
    setFormValues({
      name: profileData?.name || "",
      executive_title: profileData?.executive_title || "",
      organization: profileData?.organization || "",
      organization_slogan: profileData?.organization_slogan || "",
      email: profileData?.email || "",
      phone_number: profileData?.phone_number || "",
      address: profileData?.address || "",
      professional_narrative: profileData?.professional_narrative || "",
      whatsapp_number: profileData?.whatsapp_number || "",
      website_url: profileData?.website_url || "",
      location_url: profileData?.location_url ?? null,
    });
    setAvatarPreview(resolveImage(profileData));
    setAvatarFile(null);
    setCompanyLogoPreview(resolveOrganizationLogo(profileData));
    setCompanyLogoFile(null);
    setCoverPreview(resolveCoverImage(profileData));
    setCoverFile(null);
    setRemoveCover(false);
    setShowCover(profileData?.show_cover_photo !== false);
  };

  const handleUsernameChange = async (e) => {
    e.preventDefault();
    if (!newUsername || !newUsername.trim()) {
      toast.error("Username cannot be empty");
      return;
    }
    
    try {
      await changeUsername({ username: newUsername.trim() });
      toast.success("Username changed successfully!", { description: "Your profile URL has been updated." });
      setUsernameChanged(true);
      setTimeout(() => setUsernameChanged(false), 3000);
      mutateProfile();
    } catch (err) {
      toast.error(changeError?.message || "Failed to change username");
    }
  };

  const handleAddPhone = async (data) => {
    try {
      await createPhone(data);
      toast.success("Phone number added successfully");
      setIsPhoneModalOpen(false);
      mutatePhones();
    } catch (error) {
      toast.error(createError?.message || "Failed to add phone number");
    }
  };

  const handleEditPhone = async (data) => {
    try {
      await updatePhone({ id: editingPhone.id, ...data });
      toast.success("Phone number updated successfully");
      setIsPhoneModalOpen(false);
      setEditingPhone(null);
      mutatePhones();
    } catch (error) {
      toast.error(updatePhoneError?.message || "Failed to update phone number");
    }
  };

  const handleDeletePhone = async (phoneId) => {
    if (!confirm("Are you sure you want to delete this phone number?")) return;
    try {
      await deletePhone(phoneId);
      toast.success("Phone number deleted successfully");
      mutatePhones();
    } catch (error) {
      toast.error(deleteError?.message || "Failed to delete phone number");
    }
  };

  const openAddPhoneModal = () => {
    setEditingPhone(null);
    setIsPhoneModalOpen(true);
  };

  const openEditPhoneModal = (phone) => {
    setEditingPhone(phone);
    setIsPhoneModalOpen(true);
  };

  const cardStyle = { backgroundColor: "var(--bg-card)", border: "1px solid var(--border-base)" };

  return (
    <>
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="relative overflow-hidden rounded-[32px] lg:rounded-[40px] p-6 lg:p-10 mb-20"
      style={cardStyle}
    >
      <div className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_40%),radial-gradient(circle_at_top_right,rgba(99,102,241,0.14),transparent_42%)] pointer-events-none" />

      {/* Header Section */}
      <div className="relative mb-8 lg:mb-12">
        <div className="inline-flex items-center rounded-full border px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] t-muted mb-4" 
             style={{ borderColor: "var(--border-base)", backgroundColor: "var(--bg-base)" }}>
          Identity Configuration
        </div>
        <div className="max-w-3xl">
          <h3 className="text-2xl lg:text-3xl font-black tracking-tight mb-4 t-primary">
            Build a profile that feels complete.
          </h3>
          <p className="text-sm lg:text-[15px] leading-relaxed t-secondary font-medium">
            Update your public identity, upload a profile photo, and add an optional company logo to give the profile a more branded feel.
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_1fr] lg:gap-12 mb-10">
        
        {/* Left Column - Forms */}
        <div className="space-y-6">
          <PrimaryIdentitySection formValues={formValues} handleChange={handleChange} />
          <ProfileURLSection 
            newUsername={newUsername} 
            setNewUsername={setNewUsername} 
            profileData={profileData} 
            isChanging={isChanging} 
            usernameChanged={usernameChanged} 
            handleUsernameChange={handleUsernameChange} 
          />
        </div>

        {/* Right Column - Images */}
        <ImageUploadSection 
          avatarPreview={avatarPreview}
          coverPreview={coverPreview}
          coverInputRef={coverInputRef}
          showCover={showCover}
          setShowCover={setShowCover}
          handleCoverChange={handleCoverChange}
          handleRemoveCover={handleRemoveCover}
          companyLogoPreview={companyLogoPreview}
          fileInputRef={fileInputRef}
          companyLogoInputRef={companyLogoInputRef}
          uploadingAvatar={uploadingAvatar}
          uploadingCompanyLogo={uploadingCompanyLogo}
          handleAvatarChange={handleAvatarChange}
          handleCompanyLogoChange={handleCompanyLogoChange}
        />
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSave} className="space-y-8">
        <ContactInformationSection formValues={formValues} handleChange={handleChange} />
        <DigitalIdentitySection formValues={formValues} handleChange={handleChange} />
        <ProfessionalNarrativeSection formValues={formValues} handleChange={handleChange} />
        <FormActionsSection 
          isSaving={isSaving} 
          isMutating={isMutating} 
          handleDiscard={handleDiscard} 
          handleSave={handleSave} 
          updateError={updateError} 
        />
      </form>

      {/* Phone Management */}
    </motion.div>
      <PhoneManagementSection 
        phones={phones}
        phonesLoading={phonesLoading}
        isDeleting={isDeleting}
        isPhoneModalOpen={isPhoneModalOpen}
        editingPhone={editingPhone}
        isCreating={isCreating}
        isUpdating={isUpdating}
        openAddPhoneModal={openAddPhoneModal}
        openEditPhoneModal={openEditPhoneModal}
        handleDeletePhone={handleDeletePhone}
        handleAddPhone={handleAddPhone}
        handleEditPhone={handleEditPhone}
        setIsPhoneModalOpen={setIsPhoneModalOpen}
        setEditingPhone={setEditingPhone}
      />
    </>
  );
}
