'use client';

import React, { useState, useEffect } from 'react';
import { X, Save, Loader2 } from 'lucide-react';
import { useGetActiveSocialPlatforms, useUpdateEcosystemNode } from '@/src/api/profile';
import { toast } from 'sonner';

export default function EditEcosystemNodeModal({ isOpen, onClose, onSuccess, node }) {
  const { activePlatforms, isLoading: platformsLoading } = useGetActiveSocialPlatforms();
  const { updateNode, isUpdating, updateError } = useUpdateEcosystemNode();

  const [formData, setFormData] = useState({
    social_media_id: '',
    url: '',
    is_active: true,
  });

  useEffect(() => {
    if (node) {
      setFormData({
        social_media_id: node.social_media_id || node.social_media?.id || '',
        url: node.url || '',
        is_active: node.is_active !== undefined ? node.is_active : true,
      });
    }
  }, [node]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.social_media_id) { toast.error('Please select a platform'); return; }
    if (!formData.url.trim()) { toast.error('Please enter a valid URL'); return; }
    try {
      await updateNode({
        id: node.id,
        social_media_id: Number(formData.social_media_id),
        url: formData.url.trim(),
        is_active: formData.is_active,
      });
      toast.success('Node updated', { description: 'Your ecosystem node has been updated successfully.' });
      onSuccess?.();
      onClose();
    } catch (err) {
      console.error('Update failed:', err);
      toast.error('Failed to update node', { description: 'Something went wrong. Please try again.' });
    }
  };

  if (!isOpen || !node) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(15,23,42,0.6)", backdropFilter: "blur(8px)" }}
    >
      <div
        className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
        style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-base)" }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between p-6 border-b"
          style={{ borderColor: "var(--border-base)" }}
        >
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight t-primary">Edit Connection</h2>
            <p className="text-xs t-muted mt-0.5">Update your social platform link</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl transition-colors"
            style={{ color: "var(--text-muted)", backgroundColor: "var(--bg-active)" }}
            onMouseEnter={e => { e.currentTarget.style.color = "var(--text-primary)"; e.currentTarget.style.backgroundColor = "var(--bg-hover)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.backgroundColor = "var(--bg-active)"; }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Platform */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-[0.15em] t-muted">
              Platform *
            </label>
            {platformsLoading ? (
              <div className="flex items-center gap-3 t-muted py-3">
                <Loader2 className="w-5 h-5 animate-spin theme-text" />
                <span className="text-sm">Loading platforms...</span>
              </div>
            ) : activePlatforms.length === 0 ? (
              <p className="text-sm py-3" style={{ color: "var(--color-error)" }}>No active platforms available</p>
            ) : (
              <select
                value={formData.social_media_id}
                onChange={(e) => setFormData({ ...formData, social_media_id: e.target.value })}
                className="w-full rounded-xl px-4 py-3 text-sm font-medium focus:outline-none transition-all appearance-none cursor-pointer"
                style={{
                  backgroundColor: "var(--bg-hover)",
                  border: "1px solid var(--border-base)",
                  color: "var(--text-primary)",
                }}
                onFocus={e => { e.target.style.borderColor = "var(--theme-primary-30)"; e.target.style.boxShadow = "0 0 0 3px var(--theme-primary-10)"; }}
                onBlur={e  => { e.target.style.borderColor = "var(--border-base)";      e.target.style.boxShadow = "none"; }}
                required
              >
                <option value="" style={{ color: "var(--text-muted)" }}>Select platform</option>
                {activePlatforms.map((p) => (
                  <option key={p.id} value={p.id} style={{ color: "var(--text-primary)", backgroundColor: "var(--bg-surface)" }}>
                    {p.name.charAt(0).toUpperCase() + p.name.slice(1)}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* URL */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-[0.15em] t-muted">
              Profile / Channel URL *
            </label>
            <input
              type="url"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder="https://twitter.com/yourusername"
              className="w-full rounded-xl px-4 py-3 text-sm font-medium focus:outline-none transition-all"
              style={{
                backgroundColor: "var(--bg-hover)",
                border: "1px solid var(--border-base)",
                color: "var(--text-primary)",
              }}
              onFocus={e => { e.target.style.borderColor = "var(--theme-primary-30)"; e.target.style.boxShadow = "0 0 0 3px var(--theme-primary-10)"; }}
              onBlur={e  => { e.target.style.borderColor = "var(--border-base)";      e.target.style.boxShadow = "none"; }}
              required
            />
          </div>

          {/* Active toggle */}
          <div
            className="flex items-center justify-between p-4 rounded-xl"
            style={{ backgroundColor: "var(--bg-active)", border: "1px solid var(--border-base)" }}
          >
            <div>
              <p className="text-sm font-bold t-primary">Active</p>
              <p className="text-xs t-muted">Show this link on your public profile</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_active}
                onChange={() => setFormData({ ...formData, is_active: !formData.is_active })}
                className="sr-only peer"
              />
              <div
                className="w-11 h-6 rounded-full transition-all"
                style={{ backgroundColor: formData.is_active ? "var(--theme-primary)" : "var(--border-strong)" }}
              />
              <div
                className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow transition-transform"
                style={{ transform: formData.is_active ? "translateX(20px)" : "translateX(0)" }}
              />
            </label>
          </div>

          {/* Error */}
          {updateError && (
            <p className="text-sm text-center py-2" style={{ color: "var(--color-error)" }}>
              {updateError.message || 'Failed to update connection'}
            </p>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl text-sm font-bold transition-all"
              style={{ backgroundColor: "var(--bg-active)", color: "var(--text-secondary)", border: "1px solid var(--border-base)" }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = "var(--bg-hover)"}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = "var(--bg-active)"}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUpdating || platformsLoading || !formData.social_media_id || !formData.url.trim()}
              className="flex-1 py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: "var(--theme-primary)", boxShadow: "0 4px 14px var(--theme-primary-20)" }}
              onMouseEnter={e => { if (!e.currentTarget.disabled) e.currentTarget.style.opacity = "0.88"; }}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              {isUpdating ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Updating...</>
              ) : (
                <><Save className="w-4 h-4" /> Save Changes</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}