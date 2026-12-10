export function ContactInformationSection({ formValues, handleChange }) {
  const fields = [
    { label: " Email *", name: "email", type: "email", required: true },
    { label: "Phone Number", name: "phone_number", type: "text", required: false },
    { label: "Address", name: "address", type: "text", required: false },
  ];

  return (
    <div className="rounded-3xl border p-5 lg:p-6 space-y-5" 
         style={{ borderColor: "var(--border-base)", backgroundColor: "var(--bg-base)" }}>
      <div className="pb-2 border-b" style={{ borderColor: "var(--border-base)" }}>
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] t-muted mb-1">Contact Information</h4>
        <p className="text-xs t-secondary">How people can reach you</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fields.map(({ label, name, type, required }) => (
          <div key={name} className="space-y-2">
            <label className="text-[10px] font-bold t-muted uppercase tracking-[0.2em] block">
              {label.replace(" *", "")} {required && <span className="text-red-500">*</span>}
            </label>
            <input
              required={required}
              type={type}
              name={name}
              value={formValues[name]}
              onChange={handleChange}
              placeholder={
                name === 'email' ? 'your.email@company.com' :
                name === 'phone_number' ? '+1 (555) 123-4567' :
                name === 'address' ? 'City, Country' : ''
              }
              className="input-base w-full"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
