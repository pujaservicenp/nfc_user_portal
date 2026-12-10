import { Loader2, CheckCircle2 } from "lucide-react";

export function FormActionsSection({ isSaving, isMutating, handleDiscard, handleSave, updateError }) {
  return (
    <>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-4 pt-6">
        <button
          type="button"
          onClick={handleDiscard}
          className="px-8 py-4 rounded-2xl text-sm font-bold uppercase tracking-wider t-muted hover:t-primary transition-all border border-transparent hover:border-current"
        >
          Reset Changes
        </button>
        
        <button 
          type="submit" 
          disabled={isSaving || isMutating} 
          className="btn-primary px-10 py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-3 min-w-[160px] transition-all hover:scale-105 active:scale-100"
        >
          {isSaving || isMutating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Saving Changes...
            </>
          ) : (
            <>
              <CheckCircle2 className="w-5 h-5" />
              Save Profile
            </>
          )}
        </button>
      </div>

      {/* Error Message */}
      {updateError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-center">
          <p className="text-sm font-semibold text-red-800 mb-1">Failed to save profile</p>
          <p className="text-xs text-red-600">{updateError.message || "Please try again or contact support"}</p>
        </div>
      )}
    </>
  );
}
