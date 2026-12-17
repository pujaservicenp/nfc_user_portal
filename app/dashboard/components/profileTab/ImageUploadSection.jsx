import { Plus, Loader2 } from "lucide-react";
import { DefaultAvatar } from "./DefaultAvatar";
import { MOCK_USER } from "@/lib/constants";

export function ImageUploadSection({ coverPreview, coverInputRef, showCover, setShowCover, handleCoverChange, handleRemoveCover, avatarPreview, companyLogoPreview, fileInputRef, companyLogoInputRef, uploadingAvatar, uploadingCompanyLogo, handleAvatarChange, handleCompanyLogoChange }) {
  return (
    <div className="space-y-6">
      
      {/* Profile Photo */}
      <div className="space-y-3">
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] t-muted mb-1">Profile Photo</h4>
          <p className="text-xs t-secondary">Upload a professional headshot</p>
        </div>
        
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="group relative w-full overflow-hidden rounded-[28px] border-2 bg-gradient-to-b from-white to-slate-50 shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition-all hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)]"
          style={{ borderColor: "var(--border-base)" }}
        >
          <div className="aspect-[4/3] overflow-hidden relative">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Profile Photo"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.target.style.display = 'none';
                  if (e.target.nextSibling) {
                    e.target.nextSibling.style.display = 'flex';
                  }
                }}
              />
            ) : (
              <DefaultAvatar 
                className="h-full w-full transition-transform duration-500 group-hover:scale-105 flex"
              />
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 group-hover:opacity-100 md:opacity-0 transition-opacity" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 md:opacity-0 transition-opacity">
            <div className="flex flex-col items-center gap-2 text-white">
              {uploadingAvatar ? (
                <Loader2 className="w-8 h-8 animate-spin" />
              ) : (
                <Plus className="w-8 h-8" />
              )}
              <span className="text-sm font-bold">
                {uploadingAvatar ? "Uploading..." : avatarPreview ? "Change Photo" : "Upload Photo"}
              </span>
            </div>
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
        </button>
      </div>

      {/* Cover Photo */}
      <div className="space-y-3">
        <div><h4 className="text-[10px] font-black uppercase tracking-[0.2em] t-muted mb-1">Cover Photo</h4><p className="text-xs t-secondary">Appears behind your photo in Ocean Glow, Glassmorphism, Executive Dark and Portfolio Showcase.</p></div>
        <button type="button" onClick={() => coverInputRef.current?.click()} className="relative flex aspect-[2/1] w-full items-center justify-center overflow-hidden rounded-[22px] border-2 border-dashed bg-slate-50 text-sm font-semibold t-secondary" style={{ borderColor: "var(--border-base)" }}>
          {coverPreview ? <img src={coverPreview} alt="Cover photo preview" className="h-full w-full object-cover" /> : <span className="flex items-center gap-2"><Plus className="h-5 w-5" />Add Cover Photo</span>}
        </button>
        <input ref={coverInputRef} type="file" accept="image/jpeg,image/png,image/gif,image/webp" onChange={handleCoverChange} className="hidden" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm t-secondary"><input type="checkbox" checked={showCover} onChange={event => setShowCover(event.target.checked)} />Show cover photo</label>
          {coverPreview && <button type="button" onClick={handleRemoveCover} className="text-xs font-semibold text-red-700">Remove photo</button>}
        </div>
        <p className="text-xs t-muted">Changes take effect when you save your profile.</p>
      </div>

      {/* Company Logo */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] t-muted mb-1">Company Logo</h4>
            <p className="text-xs t-secondary">Optional branding asset</p>
          </div>
          <button
            type="button"
            onClick={() => companyLogoInputRef.current?.click()}
            className="text-[10px] font-black uppercase tracking-widest btn-primary px-3 py-2 rounded-full"
          >
            Browse
          </button>
        </div>

        <button
          type="button"
          onClick={() => companyLogoInputRef.current?.click()}
          className="group relative flex h-32 w-full items-center justify-center overflow-hidden rounded-[22px] border-2 border-dashed bg-slate-50/50 transition-all hover:bg-slate-100/70 hover:border-solid"
          style={{ borderColor: "var(--border-base)" }}
        >
          {companyLogoPreview ? (
            <>
              <img
                src={companyLogoPreview}
                alt="Company logo"
                className="h-full w-full object-contain p-6 bg-white rounded-[18px]"
                onError={(e) => { e.target.src = MOCK_USER.avatar; }}
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-[18px]">
                <span className="text-sm font-bold text-white drop-shadow-lg">Click to change</span>
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md">
                {uploadingCompanyLogo ? (
                  <Loader2 className="w-6 h-6 t-muted animate-spin" />
                ) : (
                  <Plus className="w-6 h-6 t-muted" />
                )}
              </div>
              <p className="text-sm font-semibold t-secondary mb-1">Add Company Logo</p>
              <p className="text-xs t-muted">PNG, JPG up to 5MB</p>
            </div>
          )}
        </button>
        <input ref={companyLogoInputRef} type="file" accept="image/*" onChange={handleCompanyLogoChange} className="hidden" />
      </div>
    </div>
  );
}
