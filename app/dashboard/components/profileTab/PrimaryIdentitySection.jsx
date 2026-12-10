export function PrimaryIdentitySection({ formValues, handleChange }) {
  return (
    <div className="rounded-3xl border p-5 lg:p-6 space-y-5" 
         style={{ borderColor: "var(--border-base)", backgroundColor: "var(--bg-base)" }}>
      <div className="pb-2 border-b" style={{ borderColor: "var(--border-base)" }}>
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] t-muted mb-1">Primary Identity</h4>
        <p className="text-xs t-secondary">Essential information displayed on your profile</p>
      </div>
      
      <div className="grid grid-cols-1 gap-5">
        <div className="space-y-2">
          <label className="text-[10px] font-bold t-muted uppercase tracking-[0.2em] block">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input 
            required 
            type="text" 
            name="name" 
            value={formValues.name} 
            onChange={handleChange} 
            placeholder="Enter your full name"
            className="input-base w-full" 
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="text-[10px] font-bold t-muted uppercase tracking-[0.2em] block">
              Executive Title
            </label>
            <input 
              type="text" 
              name="executive_title" 
              value={formValues.executive_title} 
              onChange={handleChange}
              placeholder="e.g. Senior Developer"
              className="input-base w-full" 
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-bold t-muted uppercase tracking-[0.2em] block">
              Organization <span className="text-red-500">*</span>
            </label>
            <input 
              required 
              type="text" 
              name="organization" 
              value={formValues.organization} 
              onChange={handleChange}
              placeholder="e.g. TechCorp Inc."
              className="input-base w-full" 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold t-muted uppercase tracking-[0.2em] block">
            Organization Slogan
          </label>
          <input
            type="text"
            name="organization_slogan"
            value={formValues.organization_slogan || ""}
            onChange={handleChange}
            placeholder="e.g. Building trust through innovation"
            className="input-base w-full"
          />
        </div>
      </div>
    </div>
  );
}
