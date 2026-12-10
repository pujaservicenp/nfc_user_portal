export function DigitalIdentitySection({ formValues, handleChange }) {
  return (
    <div className="rounded-3xl border p-5 lg:p-6 space-y-5" 
         style={{ borderColor: "var(--border-base)", backgroundColor: "var(--bg-base)" }}>
      <div className="pb-2 border-b" style={{ borderColor: "var(--border-base)" }}>
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] t-muted mb-1">Digital Identity</h4>
        <p className="text-xs t-secondary">Add your website and location details</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold t-muted uppercase tracking-[0.2em] block">
            Website URL
          </label>
          <input
            type="url"
            name="website_url"
            value={formValues.website_url}
            onChange={handleChange}
            placeholder="e.g., https://example.com"
            className="input-base w-full"
          />
        </div>
        
        <div className="space-y-2 md:col-span-2">
          <label className="text-[10px] font-bold t-muted uppercase tracking-[0.2em] block">
            Location URL
          </label>
          <input
            type="url"
            name="location_url"
            value={formValues.location_url ?? ""}
            onChange={handleChange}
            placeholder="e.g., https://maps.app.goo.gl/..."
            className="input-base w-full"
          />
        </div>
      </div>
    </div>
  );
}
