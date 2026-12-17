import { API_BASE } from "@/src/config/api";

const IMAGE_BASE = "https://growsnapapi.walkershive.com.np/";

export const resolveImage = (d) => {
  const raw = d?.profile_image || d?.featured_image || null;
  if (!raw) return null;
  if (raw.startsWith("http")) return raw;
  return `${IMAGE_BASE}${raw}`;
};

export const resolveOrganizationLogo = (d) => {
  const raw = d?.organization_logo || d?.company_logo || null;
  if (!raw) return null;
  if (raw.startsWith("http")) return raw;
  return `${IMAGE_BASE}${raw}`;
};

export const resolveCoverImage = (profile) => {
  const raw = profile?.cover_image;
  if (typeof raw !== "string" || !raw.trim()) return null;
  try {
    const url = new URL(raw, `${new URL(API_BASE).origin}/`);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch { return null; }
};
