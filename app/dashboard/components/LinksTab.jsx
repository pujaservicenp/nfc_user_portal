"use client";
import { useEffect } from "react";
import { Plus, Settings, Edit, Linkedin, Twitter, Instagram, Youtube, MessageCircle, Facebook, ExternalLink, Globe } from "lucide-react";
import { motion } from "framer-motion";
import "@fortawesome/fontawesome-free/css/all.min.css";

const ICON_MAP = { linkedin: Linkedin, twitter: Twitter, x: Twitter, instagram: Instagram, youtube: Youtube, facebook: Facebook, whatsapp: MessageCircle, tiktok: MessageCircle, website: Globe };

const PlatformIcon = ({ icon, className }) => {
  if (!icon) return <ExternalLink className={className} />;
  if (icon.startsWith("fa-") || icon.startsWith("fab ") || icon.startsWith("fas ") || icon.startsWith("far ")) return <i className={`${icon} text-lg`} />;
  const Icon = ICON_MAP[icon.toLowerCase()] || ExternalLink;
  return <Icon className={className} />;
};

const getNodeHref = (url = "") => {
  const trimmedUrl = url.trim();
  if (!trimmedUrl) return null;
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmedUrl)) return trimmedUrl;
  return `https://${trimmedUrl}`;
};

export default function LinksTab({ nodes, nodesLoading, isDeletingNode, openNodeDropdown, setOpenNodeDropdown, handleEditNode, handleDeleteNode, setIsAddModalOpen }) {
  const cardStyle = { backgroundColor: "var(--bg-card)", border: "1px solid var(--border-base)" };

  useEffect(() => {
    if (!openNodeDropdown) return;

    const handleOutsideClick = (event) => {
      const target = event.target;
      if (target instanceof Element && target.closest("[data-node-dropdown-container='true']")) {
        return;
      }
      setOpenNodeDropdown(null);
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpenNodeDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openNodeDropdown, setOpenNodeDropdown]);

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-[40px] p-4 sm:p-6 md:p-10" style={cardStyle}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-10">
        <h3 className="text-lg sm:text-xl md:text-2xl font-black tracking-tight uppercase t-primary">Social Medias</h3>
        <button onClick={() => setIsAddModalOpen(true)} className="btn-primary px-4 sm:px-6 py-3 rounded-2xl flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start">
          <Plus className="w-4 h-4" /> Add Node
        </button>
      </div>

      {nodesLoading ? (
        <div className="text-center py-8 sm:py-10"><div className="spinner mx-auto mb-4" /><p className="t-secondary text-sm sm:text-base">Loading social media links...</p></div>
      ) : nodes?.length === 0 ? (
        <div className="text-center py-8 sm:py-12 t-secondary rounded-2xl text-sm sm:text-base" style={{ border: "1px solid var(--border-base)" }}>No social media links added yet.</div>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          {nodes.map((node, i) => {
            const nodeHref = getNodeHref(node.url);

            return (
            <div key={node.id ?? i} className="relative">
              <div
                className="flex items-center gap-3 sm:gap-6 p-4 sm:p-6 rounded-[24px] group transition-all"
                style={{ backgroundColor: "var(--bg-hover)", border: "1px solid var(--border-subtle)" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-base)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border-subtle)"}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center t-secondary group-hover:t-primary transition-colors" style={{ backgroundColor: "var(--bg-active)" }}>
                  <PlatformIcon icon={node.social_media?.icon || node.social_media?.name || ""} className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="flex-1 min-w-0 mr-2">
                  <p className="text-xs sm:text-sm font-bold t-primary truncate capitalize">{node.social_media?.name || "Unnamed Node"}</p>
                  {nodeHref ? (
                    <a
                      href={nodeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] sm:text-xs t-secondary mt-1 hover:underline flex items-center gap-2"
                      title={nodeHref}
                    >
                      <span className="truncate block max-w-full">{node.url}</span>
                      <ExternalLink className="w-3 h-3 sm:w-3 sm:h-3 flex-shrink-0" />
                    </a>
                  ) : (
                    <p className="text-[10px] sm:text-xs t-secondary mt-1 truncate">—</p>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 sm:gap-4 flex-shrink-0">
                  <span
                    className="text-[8px] sm:text-[10px] font-black uppercase tracking-tighter px-2 sm:px-3 py-1 sm:py-1.5 rounded-full"
                    style={node.is_active
                      ? { backgroundColor: "rgba(16,185,129,0.12)", color: "var(--color-success)", border: "1px solid rgba(16,185,129,0.22)" }
                      : { backgroundColor: "var(--bg-active)", color: "var(--text-muted)", border: "1px solid var(--border-base)" }
                    }
                  >
                    {node.is_active ? "Active" : "Inactive"}
                  </span>
                  <div className="relative" data-node-dropdown-container="true">
                    <button 
                      onClick={() => setOpenNodeDropdown(openNodeDropdown === node.id ? null : node.id)} 
                      className="p-2 sm:p-2 t-muted hover:t-primary transition-colors rounded-lg hover:bg-opacity-10"
                      style={{ minHeight: '44px', minWidth: '44px' }}
                    >
                      <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                    {openNodeDropdown === node.id && (
                      <div className="absolute right-0 mt-2 w-36 sm:w-40 border rounded-xl shadow-2xl z-50 overflow-hidden" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-base)" }}>
                        <button 
                          onClick={() => handleEditNode(node)} 
                          className="w-full px-3 sm:px-4 py-3 text-xs sm:text-sm font-medium text-left flex items-center gap-2 transition-colors t-secondary hover:t-primary min-h-[44px]" 
                          onMouseEnter={e => e.currentTarget.style.backgroundColor = "var(--bg-hover)"} 
                          onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
                        >
                          <Edit className="w-3 h-3 sm:w-4 sm:h-4" /> Edit
                        </button>
                        <div style={{ height: "1px", backgroundColor: "var(--border-base)" }} />
                        <button 
                          onClick={() => handleDeleteNode(node.id)} 
                          disabled={isDeletingNode} 
                          className="w-full px-3 sm:px-4 py-3 text-xs sm:text-sm font-medium text-left disabled:opacity-50 transition-colors min-h-[44px]" 
                          style={{ color: "var(--color-error)" }} 
                          onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(248,113,113,0.08)"} 
                          onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
                        >
                          {isDeletingNode ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )})}
        </div>
      )}
    </motion.div>
  );
}