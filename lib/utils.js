import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const vCardEscape = (value) =>
  String(value || "")
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");

export async function generateVCard(profile) {
  if (typeof window === "undefined" || !profile) return;

  const fullName = profile.name || "";
  const organization = profile.organization || profile.company || "";
  const title = profile.executive_title || profile.title || "";
  const phone = profile.phone_number || profile.phone || "";
  const email = profile.email || "";
  const websiteNode = (profile.ecosystem_nodes || []).find((node) => node?.url);
  const websiteRaw = profile.website || websiteNode?.url || "";
  const website =
    websiteRaw && !/^https?:\/\//i.test(websiteRaw)
      ? `https://${websiteRaw}`
      : websiteRaw;
  const note = profile.professional_narrative || profile.bio || "";
  const address = profile.address || "";

  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${vCardEscape(fullName)}`,
    `N:${vCardEscape(fullName)};;;;`,
    organization ? `ORG:${vCardEscape(organization)}` : null,
    title ? `TITLE:${vCardEscape(title)}` : null,
    phone ? `TEL;TYPE=CELL:${vCardEscape(phone)}` : null,
    email ? `EMAIL:${vCardEscape(email)}` : null,
    website ? `URL:${vCardEscape(website)}` : null,
    address ? `ADR:;;${vCardEscape(address)};;;;` : null,
    note ? `NOTE:${vCardEscape(note)}` : null,
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\r\n");

  const fileName = `${String(fullName || "contact")
    .trim()
    .replace(/\s+/g, "_")}.vcf`;
  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });

  // Detect if running on mobile device
  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );

  // On mobile, navigate to a Blob URL (no `download` attribute) so the OS
  // opens its native "Add Contact" screen right away, the same way scanning
  // the profile's vCard QR code does. A Blob URL is more reliably recognized
  // as a vCard than a `data:` URI (iOS Safari in particular can block or
  // mishandle top-level navigation to `data:` URIs). Using the Web Share API
  // first, or setting `download`, forces a generic share sheet / file
  // download instead of that direct contact-save prompt.
  if (isMobile) {
    const url = window.URL.createObjectURL(blob);
    window.location.href = url;
    setTimeout(() => window.URL.revokeObjectURL(url), 10000);
    return;
  }

  // Fallback for desktop: blob download
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", fileName);
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();

  // Cleanup
  setTimeout(() => {
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }, 100);
}

/**
 * Generate VCF (vCard) format QR code value
 * This creates a QR code that, when scanned, allows users to save contact info
 * @param {Object} profile - Profile/contact information
 * @returns {string} VCF formatted string optimized for QR codes
 */
export function generateVCFQRValue(profile) {
  if (!profile) return null;

  const fullName = profile.name || "";
  const organization = profile.organization || profile.company || "";
  const title = profile.executive_title || profile.title || "";
  const phone = profile.phone_number || profile.phone || "";
  const email = profile.email || "";
  const website = profile.website_url || profile.website || "";
  const address = profile.address || "";

  // Simplified vCard for QR (v3.0 format)
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    fullName ? `FN:${vCardEscape(fullName)}` : null,
    fullName ? `N:${vCardEscape(fullName)};;;;` : null,
    organization ? `ORG:${vCardEscape(organization)}` : null,
    title ? `TITLE:${vCardEscape(title)}` : null,
    phone ? `TEL;TYPE=CELL:${vCardEscape(phone)}` : null,
    email ? `EMAIL:${vCardEscape(email)}` : null,
    website ? `URL:${vCardEscape(website)}` : null,
    address ? `ADR:;;${vCardEscape(address)};;;;` : null,
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\n");

  return vcard;
}

/**
 * Generate a compact VCF QR code value (optimized for smaller QR codes)
 * Useful when you need a simple contact QR without all details
 * @param {Object} profile - Profile/contact information
 * @returns {string} Compact VCF formatted string
 */
export function generateCompactVCFQR(profile) {
  if (!profile) return null;

  const name = profile.name || "";
  const email = profile.email || "";
  const org = profile.organization || "";

  // Handle multiple phone numbers
  const phoneNumbers = profile.phone_numbers || [];
  const phoneEntries = phoneNumbers.map((phone, index) => {
    // Use different types for multiple phones: CELL, WORK, HOME, VOICE
    const types = ["CELL", "WORK", "HOME", "VOICE"];
    const type = types[index] || "VOICE";
    return `TEL;TYPE=${type}:${vCardEscape(phone)}`;
  });

  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    name ? `FN:${vCardEscape(name)}` : null,
    name ? `N:${vCardEscape(name)};;;;` : null,
    org ? `ORG:${vCardEscape(org)}` : null,
    ...phoneEntries,
    email ? `EMAIL:${vCardEscape(email)}` : null,
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\n");

  return vcard;
}
