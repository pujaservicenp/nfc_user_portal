"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Eye, LayoutGrid, Moon, Palette, Sun } from "lucide-react";
import { toast } from "sonner";
import { useGetThemes } from "@/src/api/profile";
import { PROFILE_DESIGNS, PROFILE_DESIGN_BY_THEME_ID } from "./profile-designs";

const STORAGE_KEY = "growsnap_profile_design";
const CHANGE_EVENT = "growsnap-profile-design-change";
const DEFAULT_DESIGN = "coral-bloom";
const CATEGORIES = ["All", "Professional", "Modern", "Creative", "Minimal", "Premium"];
const STYLE_META = {
  "executive-dark": { category: "Professional", colors: ["#4b65a3", "#24345c", "#eef2f8"], light: true },
  "luxury-black-gold": { category: "Premium", colors: ["#4b65a3", "#24345c", "#eef2f8"], light: true },
  "digital-identity": { category: "Modern", colors: ["#4b65a3", "#24345c", "#eef2f8"], light: true },
  "futuristic-interface": { category: "Modern", colors: ["#4b65a3", "#24345c", "#eef2f8"], light: true },
  "abstract-geometry": { category: "Creative", colors: ["#4b65a3", "#24345c", "#eef2f8"], light: true },
  "portfolio-showcase": { category: "Creative", colors: ["#4b65a3", "#24345c", "#eef2f8"], light: true },
  "vibrant-gradient": { category: "Creative", colors: ["#4b65a3", "#24345c", "#eef2f8"], light: true },
  "scandinavian-minimal": { category: "Minimal", colors: ["#4b65a3", "#24345c", "#eef2f8"], light: true },
  "soft-pastel": { category: "Minimal", colors: ["#4b65a3", "#24345c", "#eef2f8"], light: true },
  "modern-monochrome": { category: "Minimal", colors: ["#4b65a3", "#24345c", "#eef2f8"], light: true },
  "elegant-beige": { category: "Minimal", colors: ["#4b65a3", "#24345c", "#eef2f8"], light: true },
  "glassmorphism": { category: "Modern", colors: ["#ead3ff", "#898be0", "#d6efff"], light: true },
  "neon-lime": { category: "Professional", colors: ["#00a9ff", "#113aa9", "#05142f"] },
  "cosmic-purple": { category: "Premium", colors: ["#d642e8", "#6548ee", "#110922"] },
  "coral-bloom": { category: "Creative", colors: ["#ff7289", "#ffad79", "#fff0ed"], light: true },
  "mountain-blue": { category: "Professional", colors: ["#87c9ef", "#315f96", "#0b1d38"] },
  "lavender-garden": { category: "Minimal", colors: ["#e4ceef", "#a69abc", "#7a8b86"] },
  "teal-pulse": { category: "Premium", colors: ["#0ce3ce", "#007e83", "#001c22"] },
};

const normalizeKey = (value) => String(value || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function findThemeForDesign(design, themes) {
  if (!design || !Array.isArray(themes)) return null;
  const candidates = [normalizeKey(design.id), normalizeKey(design.name)];
  return themes.find((theme) => [theme?.slug, theme?.key, theme?.code, theme?.profile_design_id].map(normalizeKey).some((key) => key && candidates.includes(key)))
    || themes.find((theme) => [theme?.name, theme?.title].map(normalizeKey).some((key) => key && candidates.includes(key))) || null;
}

function designFromSettings(settings, themes) {
  if (PROFILE_DESIGNS.some((design) => design.id === settings?.profile_design_id)) return settings.profile_design_id;
  const themeId = Number(settings?.themes_id ?? settings?.theme_id);
  if (!themeId) return null;
  const matched = PROFILE_DESIGNS.find((design) => Number(findThemeForDesign(design, themes)?.id) === themeId);
  return matched?.id || PROFILE_DESIGN_BY_THEME_ID[themeId]?.id || null;
}

function ThemeThumbnail({ design, selected, profileData, disabled, onSelect, showQr }) {
  const meta = STYLE_META[design.id] || STYLE_META["coral-bloom"];
  const slug = profileData?.username || profileData?.slug || profileData?.id;
  const url = slug ? `/${encodeURIComponent(slug)}?dashboardPreview=true&previewSource=dashboard&design=${encodeURIComponent(design.id)}&qr=${showQr ? "1" : "0"}` : null;
  return <div className="group min-w-0">
    <div className={`relative aspect-[0.60] overflow-hidden rounded-xl border-2 transition-all ${selected ? "border-[#1c5eff] shadow-[0_5px_18px_rgba(41,91,255,.3)]" : "border-transparent group-hover:border-[#9db6fb]"}`} style={{ backgroundColor: meta.colors[2] }}>
      <div className="pointer-events-none absolute inset-0 flex" aria-hidden="true"><FittedPreview url={url} title={`${design.name} thumbnail`} interactive={false} profileData={profileData}/></div>
      <button type="button" onClick={() => onSelect(design)} disabled={disabled} aria-pressed={selected} aria-label={`${design.name}${selected ? ", selected" : ""}`} className="absolute inset-0 z-10 rounded-lg disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white"><span className={`absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full border ${selected ? "border-white bg-blue-600 text-white" : "border-white/70 bg-black/20"}`}>{selected && <Check size={10}/>}</span></button>
    </div><span className="mt-1.5 flex items-center justify-center gap-1 truncate text-[10px] font-semibold text-[#28365b] sm:text-xs"><span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{backgroundColor: meta.colors[0]}}/><span className="truncate">{design.name}</span></span>
  </div>;
}

function FittedPreview({ url, title, interactive = true, profileData }) {
  const containerRef = useRef(null);
  const frameRef = useRef(null);
  const contentObserver = useRef(null);
  const [space, setSpace] = useState({ width: 0, height: 0 });
  const [contentHeight, setContentHeight] = useState(1000);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const resize = () => setSpace({ width: element.clientWidth, height: element.clientHeight });
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => { observer.disconnect(); contentObserver.current?.disconnect(); };
  }, []);

  useEffect(() => {
    contentObserver.current?.disconnect();
    setContentHeight(1000);
  }, [url]);

  useEffect(() => {
    if (!url || !profileData) return;
    const sendProfile = () => frameRef.current?.contentWindow?.postMessage(
      { type: "growsnap-preview-profile", profile: profileData }, window.location.origin
    );
    const onMessage = (event) => {
      if (event.origin === window.location.origin && event.source === frameRef.current?.contentWindow && event.data?.type === "growsnap-preview-ready") sendProfile();
    };
    window.addEventListener("message", onMessage);
    sendProfile();
    return () => window.removeEventListener("message", onMessage);
  }, [url, profileData]);

  const measureFrame = () => {
    contentObserver.current?.disconnect();
    try {
      const document = frameRef.current?.contentDocument;
      if (!document?.body) return;
      const style = document.createElement("style");
      style.textContent = "html, body { min-height: 0 !important; height: auto !important; } .min-h-screen, .min-h-\\[100dvh\\], .imported-card-page, .imported-card-frame { min-height: 0 !important; }";
      document.head.appendChild(style);
      const measure = () => setContentHeight(Math.max(400, Math.ceil(document.body.getBoundingClientRect().height)));
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(document.body);
      contentObserver.current = observer;
    } catch {
      // A preview that navigates away may no longer be same-origin.
    }
  };

  // Thumbnails fit the entire card. The live preview keeps a stable phone width
  // and lets the iframe scroll naturally only when its content exceeds the viewport.
  const widthScale = Math.min(space.width / 400 || 1, 1);
  const scale = interactive ? widthScale : Math.min(widthScale, space.height / contentHeight || 1);
  const frameHeight = interactive ? (space.height || 400) / scale : contentHeight;
  return <div ref={containerRef} className="relative min-h-0 w-full flex-1 overflow-hidden" aria-label="Fitted profile preview">
    {url ? <iframe ref={frameRef} key={url} src={url} title={title} onLoad={interactive ? undefined : measureFrame} scrolling={interactive ? "auto" : "no"} tabIndex={interactive ? undefined : -1} className="absolute left-1/2 top-1/2 border-0 bg-white shadow-[0_20px_55px_rgba(20,38,91,.35)]" style={{ width: 400, height: frameHeight, transform: `translate(-50%, -50%) scale(${scale})`, transformOrigin: "center", borderRadius: 25 }} loading="lazy"/> : <div className="grid h-full place-items-center px-5 text-center text-sm text-slate-500"><div><LayoutGrid className="mx-auto mb-2"/>Profile preview appears when your profile loads.</div></div>}
  </div>;
}

export default function ProfileDesignTab({ settings, settingsLoading, updateSettings, isUpdating, profileData, nodes }) {
  const previewProfile = useMemo(() => profileData && ({
    ...profileData,
    ecosystem_nodes: nodes ?? profileData.ecosystem_nodes,
  }), [profileData, nodes]);
  const { themes, isLoading: themesLoading, isError: themesError } = useGetThemes();
  const [selectedDesign, setSelectedDesign] = useState(settings?.profile_design_id || DEFAULT_DESIGN);
  const [category, setCategory] = useState("All");
  const [previewBackdrop, setPreviewBackdrop] = useState("light");
  const [saving, setSaving] = useState(false);
  const [showQr, setShowQr] = useState(settings?.show_qr_on_card !== false);
  useEffect(() => setShowQr(settings?.show_qr_on_card !== false), [settings?.show_qr_on_card]);
  const selectionInFlight = useRef(false);
  const settingsDesignId = settings?.profile_design_id;
  const settingsThemeId = settings?.themes_id ?? settings?.theme_id;
  const selected = PROFILE_DESIGNS.find((design) => design.id === selectedDesign) || PROFILE_DESIGNS.find((design) => design.id === DEFAULT_DESIGN);
  const slug = profileData?.username || profileData?.slug || profileData?.id;
  const previewUrl = slug ? `/${encodeURIComponent(slug)}?dashboardPreview=true&previewSource=dashboard&design=${encodeURIComponent(selectedDesign)}&qr=${showQr ? "1" : "0"}` : null;
  const filtered = useMemo(() => PROFILE_DESIGNS.filter((design) => category === "All" || STYLE_META[design.id]?.category === category), [category]);

  useEffect(() => {
    if (typeof window === "undefined" || selectionInFlight.current) return;
    const fromSettings = designFromSettings({ profile_design_id: settingsDesignId, themes_id: settingsThemeId }, themes);
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const next = fromSettings || (PROFILE_DESIGNS.some((design) => design.id === stored) ? stored : DEFAULT_DESIGN);
    setSelectedDesign(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, [settingsDesignId, settingsThemeId, themes]);

  const selectDesign = async (design) => {
    if (selectionInFlight.current || design.id === selectedDesign) return;
    const theme = findThemeForDesign(design, themes);
    if (!theme?.id) { toast.error("This theme is not available from the server yet."); return; }
    const previous = selectedDesign;
    selectionInFlight.current = true; setSaving(true); setSelectedDesign(design.id);
    window.localStorage.setItem(STORAGE_KEY, design.id);
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { designId: design.id } }));
    try {
      await updateSettings({ themes_id: Number(theme.id), aesthetic_configuration: null, aesthetic_configuration_id: null });
      toast.success("Design updated", { description: `${design.name} has been saved.` });
    } catch (error) {
      setSelectedDesign(previous); window.localStorage.setItem(STORAGE_KEY, previous);
      window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { designId: previous } }));
      toast.error(error?.message || "Failed to save selected design");
    } finally { selectionInFlight.current = false; setSaving(false); }
  };

  const toggleQr = async () => {
    const previous = showQr; setShowQr(!previous); setSaving(true);
    try { await updateSettings({ show_qr_on_card: !previous }); }
    catch (error) { setShowQr(previous); toast.error(error?.message || "Failed to update QR visibility"); }
    finally { setSaving(false); }
  };

  return <section className="overflow-hidden rounded-[28px] border border-[#e1e7fa] bg-[#f7f9ff] text-[#162149] shadow-[0_18px_65px_rgba(38,65,144,.09)] lg:h-[calc(100dvh-10rem)] lg:min-h-[420px]">
    <div className="grid lg:h-full lg:grid-cols-2">
      <div className="flex min-h-0 min-w-0 flex-col p-4 sm:p-6"><div className="flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-white"><Palette size={18}/></span><div><h2 className="text-lg font-extrabold tracking-tight text-[#15204c]">Choose Your Theme</h2><p className="mt-0.5 text-xs text-[#7583a3]">Pick a theme that matches your style and personality.</p></div></div>
        <button type="button" onClick={toggleQr} disabled={saving || isUpdating || settingsLoading} aria-pressed={showQr} className="mt-4 self-start rounded-full border border-blue-300 bg-white px-3 py-1.5 text-xs font-semibold disabled:opacity-50">QR on Card: {showQr ? "On" : "Off"}</button>
        <div className="mt-5 flex gap-1.5 overflow-x-auto pb-2" aria-label="Theme categories">{CATEGORIES.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${category === item ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm" : "bg-[#e8edf9] text-[#52618a] hover:bg-[#dce5fa]"}`}>{item}</button>)}</div>
        {themesLoading && <p className="mt-2 text-xs text-[#7583a3]">Loading available themes…</p>}{themesError && <p role="alert" className="mt-2 text-xs text-red-700">Could not load themes. Please try again.</p>}{saving && <p role="status" className="mt-2 text-xs text-blue-700">Saving your theme…</p>}
        {settingsLoading ? <div className="grid min-h-48 place-items-center text-sm text-[#7583a3]">Loading your settings…</div> : <div className="mt-3 grid max-h-[55vh] grid-cols-2 content-start gap-x-2 gap-y-4 overflow-y-auto pr-1 sm:grid-cols-3 sm:gap-x-3 lg:max-h-none lg:min-h-0 lg:flex-1" role="group" aria-label="Choose a theme" tabIndex={0}>{filtered.map((design) => <ThemeThumbnail key={design.id} design={design} selected={selectedDesign === design.id} profileData={previewProfile} showQr={showQr} disabled={isUpdating || saving || themesLoading || themesError} onSelect={selectDesign}/>)}</div>}
      </div>
      <div className={`relative flex h-[min(75dvh,760px)] min-h-[360px] min-w-0 flex-col overflow-hidden p-4 sm:p-6 lg:h-full ${previewBackdrop === "light" ? "bg-[#dfe9ff]" : "bg-[#111a35]"}`}><div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(124,164,255,.45),transparent_52%),radial-gradient(ellipse_at_bottom_left,rgba(143,116,255,.35),transparent_48%)]"/><div className="relative flex shrink-0 items-center justify-between gap-3"><div className={`flex items-center gap-2 text-xs font-bold ${previewBackdrop === "light" ? "text-[#182652]" : "text-white"}`}><Eye size={16}/>Live Preview</div><div className="flex rounded-full bg-white/40 p-0.5" aria-label="Preview background"><button type="button" onClick={() => setPreviewBackdrop("light")} aria-pressed={previewBackdrop === "light"} className={`flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold ${previewBackdrop === "light" ? "bg-white text-blue-700 shadow-sm" : "text-slate-700"}`}><Sun size={12}/>Light</button><button type="button" onClick={() => setPreviewBackdrop("dark")} aria-pressed={previewBackdrop === "dark"} className={`flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold ${previewBackdrop === "dark" ? "bg-[#1e2c50] text-white shadow-sm" : "text-slate-700"}`}><Moon size={12}/>Dark</button></div></div>
        <FittedPreview url={previewUrl} title={`${selected?.name || "Profile"} live preview`} profileData={previewProfile}/><p className={`relative shrink-0 text-center text-xs ${previewBackdrop === "light" ? "text-[#54648c]" : "text-slate-300"}`}>{selected?.name} · Preview background only</p>
      </div>
    </div>
  </section>;
}
