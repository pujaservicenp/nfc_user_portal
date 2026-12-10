export function ProfessionalNarrativeSection({ formValues, handleChange }) {
  return (
    <div className="rounded-3xl border p-5 lg:p-6 space-y-5" 
         style={{ borderColor: "var(--border-base)", backgroundColor: "var(--bg-base)" }}>
      <div className="pb-2 border-b" style={{ borderColor: "var(--border-base)" }}>
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] t-muted mb-1">Professional Story</h4>
        <p className="text-xs t-secondary">Tell your professional story in a few sentences</p>
      </div>
      
      <div className="space-y-3">
        <label className="text-[10px] font-bold t-muted uppercase tracking-[0.2em] block">
          Professional Narrative
        </label>
        <textarea
          rows={4}
          name="professional_narrative"
          value={formValues.professional_narrative}
          onChange={handleChange}
          placeholder="Write a brief professional narrative that highlights your expertise, experience, and what makes you unique in your field..."
          className="input-base resize-none w-full"
        />
        <p className="text-xs t-muted ml-1">
          {formValues.professional_narrative?.length || 0} characters
        </p>
      </div>
    </div>
  );
}
