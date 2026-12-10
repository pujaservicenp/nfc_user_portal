"use client";
import { useState } from "react";
import { Eye, EyeOff, AlertCircle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function SettingsTab({ changePassword, isChanging }) {
  const [passwordForm, setPasswordForm] = useState({ current_password: "", new_password: "", new_password_confirmation: "" });
  const [showFields, setShowFields] = useState({ current: false, new: false, confirm: false });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [validations, setValidations] = useState({ length: false, uppercase: false, lowercase: false, number: false, special: false, match: false });

  const validateStrength = (password) => {
    const v = { length: password.length >= 8, uppercase: /[A-Z]/.test(password), lowercase: /[a-z]/.test(password), number: /\d/.test(password), special: /[@$!%*?&]/.test(password), match: password && passwordForm.new_password_confirmation ? password === passwordForm.new_password_confirmation : false };
    setValidations(v); return v;
  };

  const validateForm = () => {
    const e = {};
    if (!passwordForm.current_password.trim()) e.current_password = "Current password is required";
    if (!passwordForm.new_password) { e.new_password = "New password is required"; }
    else { const p = passwordForm.new_password; if (p.length < 8) e.new_password = "Min 8 characters"; else if (!/[A-Z]/.test(p)) e.new_password = "Needs uppercase"; else if (!/[a-z]/.test(p)) e.new_password = "Needs lowercase"; else if (!/\d/.test(p)) e.new_password = "Needs a number"; else if (!/[@$!%*?&]/.test(p)) e.new_password = "Needs special character (@$!%*?&)"; }
    if (!passwordForm.new_password_confirmation) e.new_password_confirmation = "Please confirm your password";
    else if (passwordForm.new_password !== passwordForm.new_password_confirmation) e.new_password_confirmation = "Passwords do not match";
    setErrors(e); return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm(p => ({ ...p, [name]: value }));
    if (apiError) setApiError(null);
    if (errors[name]) setErrors(p => ({ ...p, [name]: "" }));
    if (name === "new_password") validateStrength(value);
    if (name === "new_password_confirmation") setValidations(p => ({ ...p, match: value && passwordForm.new_password ? value === passwordForm.new_password : false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setApiError(null);
    if (!validateForm()) { toast.error("Please fix the errors above"); return; }
    try {
      await changePassword(passwordForm);
      toast.success("Password changed successfully");
      setPasswordForm({ current_password: "", new_password: "", new_password_confirmation: "" });
      setErrors({}); setValidations({ length: false, uppercase: false, lowercase: false, number: false, special: false, match: false });
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || (err.response?.data?.errors && Object.values(err.response.data.errors).flat().join(" | ")) || err.message || "Failed to update password";
      setApiError({ message: msg }); toast.error(msg);
    }
  };

  const cardStyle = { backgroundColor: "var(--bg-card)", border: "1px solid var(--border-base)" };
  const innerCardStyle = { backgroundColor: "var(--bg-hover)", border: "1px solid var(--border-base)" };

  const fields = [
    { label: "Current Password",     name: "current_password",          key: "current" },
    { label: "New Password",          name: "new_password",              key: "new" },
    { label: "Confirm New Password",  name: "new_password_confirmation", key: "confirm" },
  ];

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-[32px] lg:rounded-[40px] p-6 lg:p-10" style={cardStyle}>
      <div className="mb-8 lg:mb-12">
        <h3 className="text-xl lg:text-2xl font-black tracking-tight uppercase mb-2 t-primary">Security</h3>
        <p className="text-sm t-secondary">Change your account password</p>
      </div>

      {apiError && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 rounded-2xl p-4 lg:p-5 flex gap-3" style={{ backgroundColor: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.25)" }}>
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "var(--color-error)" }} />
          <div>
            <p className="text-sm font-semibold mb-1" style={{ color: "var(--color-error)" }}>Error</p>
            <p className="text-sm" style={{ color: "rgba(248,113,113,0.8)" }}>{apiError.message}</p>
          </div>
        </motion.div>
      )}

      <div className="rounded-[24px] lg:rounded-[32px] p-6 lg:p-8" style={innerCardStyle}>
        <h4 className="text-base lg:text-lg font-bold mb-4 lg:mb-6 uppercase tracking-wide t-primary">Change Password</h4>
        <form onSubmit={handleSubmit} className="space-y-4 lg:space-y-6">
          {fields.map(({ label, name, key }) => (
            <div key={name} className="space-y-3">
              <label className="text-[10px] font-bold t-muted uppercase tracking-[0.2em] ml-2">{label}</label>
              <div className="relative">
                <input required type={showFields[key] ? "text" : "password"} name={name} value={passwordForm[name]} onChange={handleChange}
                  className={`input-base pr-12 lg:pr-14 ${errors[name] ? "input-error" : ""}`} />
                <button type="button" onClick={() => setShowFields(p => ({ ...p, [key]: !p[key] }))} className="absolute right-3 lg:right-4 top-1/2 -translate-y-1/2 t-muted hover:t-primary transition-colors">
                  {showFields[key] ? <EyeOff className="w-4 h-4 lg:w-5 lg:h-5" /> : <Eye className="w-4 h-4 lg:w-5 lg:h-5" />}
                </button>
              </div>
              {errors[name] && <p className="text-xs flex items-center gap-1 ml-2" style={{ color: "var(--color-error)" }}><AlertCircle className="w-3 h-3" />{errors[name]}</p>}
            </div>
          ))}

          {passwordForm.new_password && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-4 lg:p-5" style={{ backgroundColor: "var(--bg-active)", border: "1px solid var(--border-base)" }}>
              <p className="text-xs font-bold t-secondary uppercase tracking-wider mb-3">Password Requirements</p>
              <div className="space-y-2">
                {[{ key: "length", label: "At least 8 characters" }, { key: "uppercase", label: "Uppercase letter (A-Z)" }, { key: "lowercase", label: "Lowercase letter (a-z)" }, { key: "number", label: "Number (0-9)" }, { key: "special", label: "Special character (@$!%*?&)" }].map(({ key, label }) => (
                  <div key={key} className="flex items-center gap-2 text-xs" style={{ color: validations[key] ? "var(--color-success)" : "var(--text-muted)" }}>
                    {validations[key] ? <CheckCircle className="w-4 h-4 flex-shrink-0" /> : <AlertCircle className="w-4 h-4 flex-shrink-0" />}
                    {label}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {passwordForm.new_password && passwordForm.new_password_confirmation && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs p-3 rounded-lg flex items-center gap-2"
              style={{ backgroundColor: validations.match ? "rgba(16,185,129,0.08)" : "rgba(248,113,113,0.08)", color: validations.match ? "var(--color-success)" : "var(--color-error)" }}>
              {validations.match ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              {validations.match ? "Passwords match" : "Passwords do not match"}
            </motion.div>
          )}

          <div className="flex justify-end pt-3 lg:pt-4">
            <button type="submit" disabled={isChanging || Object.keys(errors).some(k => errors[k])} className="btn-primary px-6 lg:px-10 py-3 lg:py-4 rounded-2xl">
              {isChanging ? <><div className="spinner" style={{ width: "1rem", height: "1rem", borderWidth: "2px" }} /> Updating...</> : "Update Password"}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}