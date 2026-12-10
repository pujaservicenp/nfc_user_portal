import { Loader2, CheckCircle2 } from "lucide-react";

export function ProfileURLSection({ newUsername, setNewUsername, profileData, isChanging, usernameChanged, handleUsernameChange }) {
  return (
    <div className="rounded-3xl border p-5 lg:p-6 space-y-5" 
         style={{ borderColor: "var(--border-base)", backgroundColor: "var(--bg-base)" }}>
      <div className="pb-2 border-b" style={{ borderColor: "var(--border-base)" }}>
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] t-muted mb-1">Profile URL</h4>
        <p className="text-xs t-secondary">Customize your unique profile link</p>
      </div>
      
      <form onSubmit={handleUsernameChange} className="space-y-4">
        <div className="space-y-3">
          <label className="text-[10px] font-bold t-muted uppercase tracking-[0.2em] block">
            Username
          </label>
          
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm t-secondary font-medium">
                /profile/
              </div>
              <input
                type="text"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder="your-username"
                className="input-base w-full pl-20"
                disabled={isChanging}
              />
            </div>
            
            <button
              type="submit"
              disabled={isChanging || !newUsername || newUsername === (profileData?.slug || profileData?.username)}
              className="px-6 py-3 rounded-xl font-bold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed btn-primary flex items-center gap-2 whitespace-nowrap"
            >
              {isChanging ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : usernameChanged ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Saved
                </>
              ) : (
                "Update"
              )}
            </button>
          </div>
          
          <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
            <p className="text-xs t-secondary">
              <span className="font-semibold">Preview:</span> Your profile will be accessible at{" "}
              <span className="font-mono text-blue-600 bg-blue-100 px-2 py-1 rounded">
                /profile/{newUsername || 'your-username'}
              </span>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
