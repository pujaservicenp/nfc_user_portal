'use client';

import React, { useState, useEffect } from 'react';
import { X, Plus, Loader2, Phone } from 'lucide-react';

export default function AddPhoneModal({ isOpen, onClose, onSubmit, isLoading, phone = null }) {
  const [formData, setFormData] = useState({
    phone_number: '',
    channel: 'phone',
    label: 'Personal',
    is_primary: false, 
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (phone) {
      setFormData({
        phone_number: phone.phone_number || '',
        channel: phone.channel || 'phone',
        label: phone.label || 'Personal',
        is_primary: Boolean(phone.is_primary),
      });
    } else {
      setFormData({
        phone_number: '',
        channel: 'phone',
        label: 'Personal',
        is_primary: false,
      });
    }
    setError('');
  }, [phone, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.phone_number.trim()) {
      setError('Phone number is required');
      return;
    }
    if (!formData.label.trim()) {
      setError('Label is required');
      return;
    }
    try {
      await onSubmit(formData);
      setFormData({ phone_number: '', channel: 'phone', label: 'Personal', is_primary: false });
      setError('');
    } catch (err) {
      setError(err?.message || 'Failed to process phone number');
    }
  };

  if (!isOpen) return null;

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
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "var(--theme-primary-10)" }}
            >
              <Phone className="w-6 h-6 theme-text" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight t-primary">
                {phone ? 'Edit Phone' : 'Add Phone Number'}
              </h2>
              <p className="text-xs t-muted mt-0.5">
                {phone ? 'Update your phone details' : 'Add a new phone number to your profile'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl transition-colors flex-shrink-0"
            style={{ color: "var(--text-muted)", backgroundColor: "var(--bg-active)" }}
            onMouseEnter={e => {
              e.currentTarget.style.color = "var(--text-primary)";
              e.currentTarget.style.backgroundColor = "var(--bg-hover)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = "var(--text-muted)";
              e.currentTarget.style.backgroundColor = "var(--bg-active)";
            }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Phone Number Input */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-[0.15em] t-muted">
              Phone Number *
            </label>
            <input
              type="tel"
              value={formData.phone_number}
              onChange={(e) => {
                setFormData(prev => ({ ...prev, phone_number: e.target.value }));
                setError('');
              }}
              placeholder="+1 (234) 567-8900"
              className="w-full rounded-xl px-4 py-3 text-sm font-medium focus:outline-none transition-all"
              style={{
                backgroundColor: "var(--bg-hover)",
                border: "1px solid var(--border-base)",
                color: "var(--text-primary)",
              }}
              onFocus={e => {
                e.target.style.borderColor = "var(--theme-primary-30)";
                e.target.style.boxShadow = "0 0 0 3px var(--theme-primary-10)";
              }}
              onBlur={e => {
                e.target.style.borderColor = "var(--border-base)";
                e.target.style.boxShadow = "none";
              }}
              disabled={isLoading}
              required
            />
          </div>

          {/* Channel Input */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-[0.15em] t-muted">
              Channel *
            </label>
            <select
              value={formData.channel}
              onChange={(e) => {
                setFormData(prev => ({ ...prev, channel: e.target.value }));
                setError('');
              }}
              className="w-full rounded-xl px-4 py-3 text-sm font-medium focus:outline-none transition-all"
              style={{
                backgroundColor: "var(--bg-hover)",
                border: "1px solid var(--border-base)",
                color: "var(--text-primary)",
              }}
              onFocus={e => {
                e.target.style.borderColor = "var(--theme-primary-30)";
                e.target.style.boxShadow = "0 0 0 3px var(--theme-primary-10)";
              }}
              onBlur={e => {
                e.target.style.borderColor = "var(--border-base)";
                e.target.style.boxShadow = "none";
              }}
              disabled={isLoading}
              required
            >
              <option value="phone">Phone</option>
              <option value="viber">Viber</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Label Input */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-[0.15em] t-muted">
              Label *
            </label>
            <input
              type="text"
              value={formData.label}
              onChange={(e) => {
                setFormData(prev => ({ ...prev, label: e.target.value }));
                setError('');
              }}
              placeholder="e.g., Personal, Work, Viber, WhatsApp"
              className="w-full rounded-xl px-4 py-3 text-sm font-medium focus:outline-none transition-all"
              style={{
                backgroundColor: "var(--bg-hover)",
                border: "1px solid var(--border-base)",
                color: "var(--text-primary)",
              }}
              onFocus={e => {
                e.target.style.borderColor = "var(--theme-primary-30)";
                e.target.style.boxShadow = "0 0 0 3px var(--theme-primary-10)";
              }}
              onBlur={e => {
                e.target.style.borderColor = "var(--border-base)";
                e.target.style.boxShadow = "none";
              }}
              disabled={isLoading}
              required
            />
          </div>

          {/* Primary Toggle */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-[0.15em] t-muted">
              Primary Number
            </label>
            <button
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, is_primary: !prev.is_primary }))}
              disabled={isLoading}
              className="w-full rounded-xl px-4 py-3 text-sm font-semibold transition-all disabled:opacity-50"
              style={{
                backgroundColor: formData.is_primary ? "var(--theme-primary-10)" : "var(--bg-active)",
                border: formData.is_primary ? "1px solid var(--theme-primary-30)" : "1px solid var(--border-base)",
                color: formData.is_primary ? "var(--theme-primary)" : "var(--text-secondary)",
              }}
            >
              {formData.is_primary ? 'Primary: Yes' : 'Primary: No'}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div
              className="p-4 rounded-xl text-sm"
              style={{ backgroundColor: "var(--color-error-10)", color: "var(--color-error)" }}
            >
              {error}
            </div>
          )}

          {/* Info Message */}
          <div
            className="flex items-start gap-3 p-4 rounded-xl"
            style={{ backgroundColor: "var(--bg-active)", border: "1px solid var(--border-base)" }}
          >
            <Phone className="w-5 h-5 flex-shrink-0 mt-0.5 theme-text" />
            <div>
              <p className="text-xs font-semibold t-primary">Phone Format</p>
              <p className="text-xs t-secondary mt-1">
                Enter phone with country code (e.g., +1 for US, +44 for UK)
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 py-3 rounded-xl text-sm font-bold transition-all disabled:opacity-50"
              style={{ backgroundColor: "var(--bg-active)", color: "var(--text-secondary)", border: "1px solid var(--border-base)" }}
              onMouseEnter={e => !isLoading && (e.currentTarget.style.backgroundColor = "var(--bg-hover)")}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = "var(--bg-active)"}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || !formData.phone_number.trim() || !formData.channel.trim() || !formData.label.trim()}
              className="flex-1 py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: "var(--theme-primary)", boxShadow: "0 4px 14px var(--theme-primary-20)" }}
              onMouseEnter={e => {
                if (!e.currentTarget.disabled) e.currentTarget.style.opacity = "0.88";
              }}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {phone ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  {phone ? 'Update Phone' : 'Add Phone'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
